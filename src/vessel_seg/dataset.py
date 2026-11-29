"""Sample aligned CTA patches using uniform or centerline-guided sampling."""

import hashlib
import tempfile
from pathlib import Path

import numpy as np
import skimage
import torch
from skimage.morphology import skeletonize
from torch.utils.data import Dataset

from .data import Volume


def cached_centerline(mask, cache_dir):
    """Compute a reference centerline once and reuse its voxel indices."""
    digest = hashlib.sha256()
    digest.update(
        f"lee-v1:{skimage.__version__}:{mask.shape}".encode()
    )
    digest.update(np.packbits(mask, axis=None).tobytes())

    cache_dir = Path(cache_dir)
    cache_dir.mkdir(parents=True, exist_ok=True)
    cache_path = cache_dir / f"{digest.hexdigest()}.npy"

    if cache_path.is_file():
        return np.load(cache_path, allow_pickle=False)

    print(
        "  Computing reference centerline; later epochs reuse the cache.",
        flush=True,
    )

    centerline = skeletonize(mask.astype(bool), method="lee")
    indices = np.flatnonzero(centerline)

    if indices.size == 0:
        raise ValueError(
            "Reference centerline is empty. Inspect the mask "
            "or run with --sampling uniform."
        )

    temporary_path = None

    try:
        with tempfile.NamedTemporaryFile(
            dir=cache_dir,
            suffix=".npy",
            delete=False,
        ) as temporary:
            temporary_path = Path(temporary.name)
            np.save(temporary, indices, allow_pickle=False)

        temporary_path.replace(cache_path)

    finally:
        if temporary_path is not None:
            temporary_path.unlink(missing_ok=True)

    return indices


class VesselPatchDataset(Dataset):
    """Return matching image and mask patches.

    With eight patches:
      uniform:    four vessel + four background
      centerline: two centerline + two vessel + four background
    """

    def __init__(
        self,
        volume: Volume,
        patch_size=96,
        num_patches=8,
        sampling="uniform",
        cache_dir="data/cache/centerlines",
    ):
        self.image = np.asarray(volume.image, dtype=np.float32)
        self.mask = np.asarray(volume.mask != 0, dtype=np.uint8)

        if self.image.ndim != 3 or self.image.shape != self.mask.shape:
            raise ValueError("Image and mask must be aligned 3D arrays")

        if patch_size <= 0:
            raise ValueError("patch_size must be positive")

        if num_patches < 2 or num_patches % 2:
            raise ValueError("num_patches must be even and at least 2")

        if sampling not in ("uniform", "centerline"):
            raise ValueError(
                "sampling must be 'uniform' or 'centerline'"
            )

        if sampling == "centerline" and num_patches % 4:
            raise ValueError(
                "Centerline sampling requires num_patches "
                "to be divisible by 4"
            )

        self.patch_size = patch_size
        self.num_patches = num_patches
        self.num_vessel_patches = num_patches // 2

        self.num_centerline_patches = (
            num_patches // 4 if sampling == "centerline" else 0
        )

        self.vessel_indices = np.flatnonzero(self.mask)

        if self.vessel_indices.size == 0:
            raise ValueError("No vessel voxels found")

        if not np.any(self.mask == 0):
            raise ValueError("No background voxels found")

        self.centerline_indices = None

        if self.num_centerline_patches:
            self.centerline_indices = cached_centerline(
                self.mask,
                cache_dir,
            )

    def __len__(self):
        return self.num_patches

    def _sample_center(self, index):
        if not 0 <= index < len(self):
            raise IndexError(index)

        # First quarter: centerline-centered in the modified experiment.
        if index < self.num_centerline_patches:
            flat_index = np.random.choice(self.centerline_indices)
            return np.unravel_index(flat_index, self.mask.shape)

        # Remaining foreground patches: random vessel-centered.
        if index < self.num_vessel_patches:
            flat_index = np.random.choice(self.vessel_indices)
            return np.unravel_index(flat_index, self.mask.shape)

        # Second half: background-centered.
        while True:
            center = tuple(
                np.random.randint(size)
                for size in self.mask.shape
            )

            if self.mask[center] == 0:
                return center

    def __getitem__(self, index):
        center = self._sample_center(index)

        slices = []
        padding = []

        for axis in range(3):
            start = int(center[axis]) - self.patch_size // 2
            end = start + self.patch_size

            slices.append(
                slice(
                    max(0, start),
                    min(end, self.image.shape[axis]),
                )
            )

            padding.append(
                (
                    max(0, -start),
                    max(0, end - self.image.shape[axis]),
                )
            )

        image_patch = np.pad(
            self.image[tuple(slices)],
            padding,
            mode="constant",
            constant_values=0,
        )

        mask_patch = np.pad(
            self.mask[tuple(slices)],
            padding,
            mode="constant",
            constant_values=0,
        )

        image_tensor = torch.from_numpy(
            image_patch.copy()
        ).unsqueeze(0)

        mask_tensor = torch.from_numpy(
            mask_patch.astype(np.float32)
        ).unsqueeze(0)

        return image_tensor, mask_tensor