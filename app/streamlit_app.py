"""Aortic Vessel Explorer: a React dashboard served by Streamlit."""

from __future__ import annotations

import base64
import gzip
import sys
import tempfile
from io import BytesIO
from pathlib import Path
import shutil
import urllib.request
import zipfile

# Configure paths before importing project modules.
REPO_ROOT = Path(__file__).resolve().parents[1]

for directory in (REPO_ROOT / "src", REPO_ROOT / "app"):
    if str(directory) not in sys.path:
        sys.path.insert(0, str(directory))

import nibabel as nib
import numpy as np
import streamlit as st
from PIL import Image
from scipy.ndimage import binary_erosion, gaussian_filter, label
from skimage.measure import marching_cubes

from research_dashboard import mount_dashboard

KEY = "aortic_dashboard"

# Keep this as a dictionary: the dashboard looks up models by their IDs.
MODELS = {
    "baseline": (
        "Baseline U-Net",
        "baseline.nii.gz",
        (185, 83, 83),
    ),
    "combined": (
        "Combined U-Net",
        "combined.nii.gz",
        (44, 160, 140),
    ),
    "connectivity": (
        "Connectivity-aware U-Net",
        "connectivity.nii.gz",
        (148, 115, 214),
    ),
    "truth": (
        "Ground truth",
        "ground_truth.nii.gz",
        (235, 182, 55),
    ),
}

PLANES = {
    "Axial": 2,
    "Coronal": 1,
    "Sagittal": 0,
}

METRICS = ("dice", "cldice", "recall", "hd95_mm")

DEFAULT_UI = dict(
    page="About",
    theme="Light",
    themePreference="Auto",
    case="",
    model="combined",
    mesh="combined",
    plane="Axial",
    index=None,
)

@st.cache_data(max_entries=10, show_spinner=False)
def load_volume(path, modified):
    image = nib.as_closest_canonical(nib.load(path))
    if len(image.shape) != 3:
        raise ValueError(f"{Path(path).name} must contain a 3D volume.")
    return image.get_fdata(dtype=np.float32), image.affine


def load_mask(path, scan_shape, scan_affine):
    if not path.is_file():
        return None, "Prediction file unavailable"
    try:
        mask, affine = load_volume(str(path), path.stat().st_mtime_ns)
    except (OSError, ValueError, nib.filebasedimages.ImageFileError) as error:
        return None, str(error)
    if mask.shape != scan_shape or not np.allclose(
        affine, scan_affine, atol=1e-3, rtol=0
    ):
        return None, "Mask and scan have different voxel grids"
    return mask > 0.5, None

DEMO_ARCHIVE_URL = "https://github.com/g-maanasi/connectivity-aware-3d-vessel-segmentation/releases/download/demo-data-v3/demo_cases_v3.zip"

@st.cache_resource(show_spinner="Downloading demo scans…")
def ensure_demo_cases(url):
    """Download once and reuse the extracted cases across app reruns."""
    demo_root = REPO_ROOT / "runs" / "demo"
    destination = demo_root / "published_v3"

    if destination.is_dir():
        if any(destination.rglob("scan.nii.gz")):
            return destination
        raise RuntimeError(
            f"Incomplete demo folder: {destination}"
        )

    demo_root.mkdir(parents=True, exist_ok=True)

    # Download and extract outside the final folder. Failed downloads
    # won't leave partially available cases.
    with tempfile.TemporaryDirectory(
        prefix="demo_download_",
        dir=demo_root,
    ) as temporary:
        temporary = Path(temporary)
        archive_path = temporary / "cases.zip"
        extracted = temporary / "extracted"
        extracted.mkdir()

        request = urllib.request.Request(
            url,
            headers={"User-Agent": "AorticVesselExplorer"},
        )

        with urllib.request.urlopen(request, timeout=120) as response:
            with archive_path.open("wb") as output:
                shutil.copyfileobj(response, output)

        with zipfile.ZipFile(archive_path) as archive:
            # Validate paths before extracting the archive.
            root = extracted.resolve()

            for member in archive.infolist():
                target = (extracted / member.filename).resolve()
                if not target.is_relative_to(root):
                    raise ValueError("Invalid path in demo archive")

            archive.extractall(extracted)

        if not any(extracted.rglob("scan.nii.gz")):
            raise ValueError("Demo archive contains no scan.nii.gz files")

        extracted.rename(destination)

    return destination

def cases_available():
    cases = {}

    roots = [
        REPO_ROOT / "app" / "demo_cases" / "merged_cases",
        ensure_demo_cases(DEMO_ARCHIVE_URL),
    ]

    for root in roots:
        if not root.is_dir():
            continue

        for scan in sorted(root.rglob("scan.nii.gz")):
            relative = scan.parent.relative_to(root).as_posix()
            key = f"{root.name}/{relative}"
            cases[key] = scan.parent

    uploaded = st.session_state.get("uploaded_case")
    if uploaded:
        cases["Uploaded case"] = Path(uploaded)

    return cases


def image_url(array):
    with BytesIO() as buffer:
        Image.fromarray(np.asarray(array, dtype=np.uint8)).save(buffer, format="PNG")
        return "data:image/png;base64," + base64.b64encode(buffer.getvalue()).decode()


def mask_url(mask, color):
    rgba = np.zeros((*mask.shape, 4), dtype=np.uint8)
    rgba[mask] = (*color, 255)
    return image_url(rgba)


@st.cache_data(max_entries=4, show_spinner=False)
def largest_component_mask(path, modified):
    """Keep the largest connected region of a 3D vessel mask."""
    mask, _ = load_volume(path, modified)
    mask = mask > 0.5

    labels, count = label(
        mask, structure=np.ones((3, 3, 3), dtype=bool)
    )

    if count == 0:
        return np.zeros_like(mask, dtype=bool), 0

    sizes = np.bincount(labels.ravel())
    sizes[0] = 0

    return labels == np.argmax(sizes), int(count)

def heatmap_urls(baseline, predicted, truth, lcc=None):
    """Create glowing segmentation heatmaps for one CT slice."""

    def glow_overlay(regions):
        rgba = np.zeros((*truth.shape, 4), dtype=np.uint8)

        for mask, color in regions:
            if not mask.any():
                continue

            # Detect region boundaries
            edge = mask & ~binary_erosion(mask)

            # Add a soft glow around boundaries
            glow = gaussian_filter(edge.astype(np.float32), sigma=3)
            glow = np.clip(glow / 0.18, 0, 1)

            # Subtle halo, without hiding other marked regions
            alpha = (glow * 65).astype(np.uint8)
            halo = (~mask) & (alpha > rgba[..., 3])
            rgba[halo, :3] = color
            rgba[halo, 3] = alpha[halo]

            # Transparent interior
            rgba[mask, :3] = color
            rgba[mask, 3] = 85

            # Brighter outline
            rgba[edge, 3] = 230

        return image_url(rgba)

    # 1. Prediction error map
    errors = glow_overlay([
        (predicted & truth, (45, 212, 191)),    # Turquoise
        (predicted & ~truth, (251, 113, 133)),  # Coral
        (~predicted & truth, (96, 165, 250)),   # Blue
    ])

    heatmaps = {"errors": errors}

    # 2. Improvement map
    if baseline is not None:
        improved = (baseline != truth) & (predicted == truth)
        worsened = (baseline == truth) & (predicted != truth)

        heatmaps["improvement"] = glow_overlay([
            (improved, (45, 212, 191)),
            (worsened, (251, 113, 133)),
        ])

    # 3. Smooth error-density heatmap
    incorrect = (predicted != truth).astype(np.float32)
    density = gaussian_filter(incorrect, sigma=6)

    intensity = np.clip(density / 0.25, 0, 1)

    rgba = np.zeros((*truth.shape, 4), dtype=np.uint8)

    # Yellow -> orange -> red as errors become denser
    rgba[..., 0] = 255
    rgba[..., 1] = (230 - 190 * intensity).astype(np.uint8)
    rgba[..., 2] = (50 - 40 * intensity).astype(np.uint8)
    rgba[..., 3] = (intensity * 190).astype(np.uint8)

    heatmaps["density"] = image_url(rgba)
    # LCC visualization
    if lcc is not None:
        removed = predicted & ~lcc

        heatmaps["lcc"] = glow_overlay([
            (lcc, (45, 212, 191)),                 # Retained
            (removed & truth, (251, 113, 133)),    # Correct removed
            (removed & ~truth, (251, 191, 36)),    # False positive removed
        ])

    return heatmaps


@st.cache_data(max_entries=8, show_spinner=False)
def intensity_window(path, modified):
    scan, _ = load_volume(path, modified)
    finite = scan[np.isfinite(scan)]
    if not finite.size:
        return 0.0, 1.0
    low, high = np.percentile(finite, [1, 99.5])
    return float(low), float(max(high, low + 1e-6))


@st.cache_data(max_entries=8, show_spinner=False)
def surface_asset(path, modified):
    values, affine = load_volume(path, modified)
    mask = values > 0.5
    if not mask.any():
        return None
    # Display-only approximation. Case metrics always use the original masks.
    step = max(1, int(np.ceil(max(mask.shape) / 160)))
    small = mask[::step, ::step, ::step]
    if not small.any():
        return None
    spacing = np.linalg.norm(affine[:3, :3], axis=0) * step
    vertices, faces, _, _ = marching_cubes(
        np.pad(small.astype(np.float32), 1), 0.5, spacing=spacing
    )
    vertices -= spacing
    # The volume uses x-fastest order for WebGL's Data3DTexture.
    volume = np.ascontiguousarray(np.transpose(small, (2, 1, 0)), dtype=np.uint8) * 255
    return dict(
        vertices=vertices.astype(np.float32).ravel().tolist(),
        faces=faces.ravel().tolist(),
        volume=base64.b64encode(volume.tobytes()).decode(),
        shape=list(small.shape),
        size=(np.asarray(small.shape) * spacing).tolist(),
        key=f"{path}:{modified}",
    )


@st.cache_data(max_entries=24, show_spinner=False)
def score_case(pred_path, pred_modified, truth_path, truth_modified):
    from vessel_seg.metrics import compute_metrics

    pred, affine = load_volume(pred_path, pred_modified)
    truth, _ = load_volume(truth_path, truth_modified)
    scores = compute_metrics(
        pred > 0.5, truth > 0.5, np.linalg.norm(affine[:3, :3], axis=0)
    )
    return {
        key: float(scores[key]) if np.isfinite(scores[key]) else None for key in METRICS
    }


def read_ui():
    component = st.session_state.get(KEY, {})
    ui = {**DEFAULT_UI, **(component.get("ui") or {})}
    forced = st.session_state.pop("forced_ui", None)
    if forced:
        ui.update(forced)
        if KEY in st.session_state:
            st.session_state[KEY]["ui"] = ui
    if ui["page"] not in ("About", "Viewer", "Experiments", "Tutorial"):
        ui["page"] = "About"
    if ui["plane"] not in PLANES:
        ui["plane"] = "Axial"
    return ui


def request_action():
    component = st.session_state.get(KEY, {})
    if component.get("action"):
        st.session_state["pending_action"] = component["action"]


@st.dialog("Upload CT volume and masks", width="large")
def upload_dialog():
    st.write(
        "Choose scan.nii or scan.nii.gz and any matching ground_truth, baseline, combined, or connectivity masks."
    )
    files = st.file_uploader(
        "NIfTI files", type=["nii", "gz"], accept_multiple_files=True
    )
    if st.button("Load case", type="primary"):
        named = {}
        for file in files:
            for name in ["scan.nii.gz", *[value[1] for value in MODELS.values()]]:
                if file.name.lower().startswith(name.split(".")[0]):
                    named[name] = file
                    break
        if "scan.nii.gz" not in named:
            st.error("Include scan.nii or scan.nii.gz.")
            return
        folder = Path(tempfile.mkdtemp(prefix="aortic_upload_"))
        for name, file in named.items():
            content = file.getvalue()
            if file.name.lower().endswith(".nii"):
                content = gzip.compress(content)
            (folder / name).write_bytes(content)
        try:
            load_volume(
                str(folder / "scan.nii.gz"), (folder / "scan.nii.gz").stat().st_mtime_ns
            )
        except (OSError, ValueError, nib.filebasedimages.ImageFileError) as error:
            st.error(str(error))
            return
        st.session_state["uploaded_case"] = str(folder)
        st.session_state["forced_ui"] = dict(
            case="Uploaded case", page="Viewer", index=None
        )
        st.rerun()


def prepare_case(ui, cases, calculate):
    if not cases:
        return dict(
            message="Upload a CTA scan or add a case under app/demo_cases/ or runs/demo/."
        )
    if ui["case"] not in cases:
        ui["case"] = next(iter(cases))
        ui["index"] = None
    folder = cases[ui["case"]]
    scan_path = folder / "scan.nii.gz"
    scan_modified = scan_path.stat().st_mtime_ns
    scan, affine = load_volume(str(scan_path), scan_modified)
    masks, issues = {}, {}
    for model, (_, filename, _) in MODELS.items():
        masks[model], issues[model] = load_mask(folder / filename, scan.shape, affine)
    if ui["model"] not in ("combined", "connectivity"):
        ui["model"] = "combined"
    axis = PLANES[ui["plane"]]
    count = scan.shape[axis]
    index = (
        count // 2 if ui["index"] is None else max(0, min(int(ui["index"]), count - 1))
    )
    ui["index"] = index
    ct = np.take(scan, index, axis=axis)
    low, high = intensity_window(str(scan_path), scan_modified)
    gray = np.rot90(
        np.clip(
            (np.nan_to_num(ct, nan=low, posinf=high, neginf=low) - low) / (high - low),
            0,
            1,
        )
    )
    truth = masks["truth"]
    truth_slice = (
        np.rot90(np.take(truth, index, axis=axis)) if truth is not None else None
    )

    # Generate heatmaps for the selected slice
    heatmaps = {}
    lcc_stats = None
    mask_views = {}

    selected = masks[ui["model"]]
    baseline = masks["baseline"]

    # Create segmentation mask views
    if selected is not None:
        selected_slice = np.rot90(
            np.take(selected, index, axis=axis)
        )
        mask_views["raw"] = mask_url(
            selected_slice, (45, 212, 191)
        )

    if truth_slice is not None:
        mask_views["truth"] = mask_url(
            truth_slice, (251, 191, 36)
        )


    if truth_slice is not None and selected is not None:
        selected_slice = np.rot90(np.take(selected, index, axis=axis))
        lcc_slice = None

        model_path = folder / MODELS[ui["model"]][1]
            
        lcc_volume, component_count = largest_component_mask(
            str(model_path),
            model_path.stat().st_mtime_ns,
        )

        # Find the predicted vessel voxels removed by LCC
        removed = selected & ~lcc_volume

        # Calculate statistics for the whole 3D scan
        lcc_stats = {
            "components": component_count,
            "falsePositivesRemoved": int(
                np.count_nonzero(removed & ~truth)
            ),
            "correctVoxelsRemoved": int(
                np.count_nonzero(removed & truth)
            ),
        }


        lcc_slice = np.rot90(
                np.take(lcc_volume, index, axis=axis)
            )
        mask_views["lcc"] = mask_url(
            lcc_slice, (96, 165, 250)
)

        baseline_slice = (
            np.rot90(np.take(baseline, index, axis=axis))
            if baseline is not None else None
        )

        heatmaps = heatmap_urls(
            baseline_slice,
            selected_slice,
            truth_slice,
            lcc_slice
        )

    reference = (
        mask_url(
            truth_slice & ~binary_erosion(truth_slice, border_value=0), (240, 185, 48)
        )
        if truth_slice is not None
        else None
    )
    panels = []
    for model in ("baseline", ui["model"]):
        mask = masks[model]
        layer = np.rot90(np.take(mask, index, axis=axis)) if mask is not None else None
        note = (
            issues[model]
            if layer is None
            else ("No predicted vessel on this slice" if not layer.any() else None)
        )
        panels.append(
            dict(
                name=MODELS[model][0],
                overlay=(
                    mask_url(layer, MODELS[model][2]) if layer is not None else None
                ),
                note=note,
            )
        )
    available = [
        dict(id=model, label=MODELS[model][0])
        for model, mask in masks.items()
        if mask is not None
    ]
    if ui["mesh"] not in [item["id"] for item in available]:
        ui["mesh"] = available[0]["id"] if available else "combined"
    asset = None
    if masks.get(ui["mesh"]) is not None:
        path = folder / MODELS[ui["mesh"]][1]
        asset = surface_asset(str(path), path.stat().st_mtime_ns)
    signature = tuple(
        (p.name, p.stat().st_mtime_ns, p.stat().st_size)
        for p in sorted(folder.glob("*.nii.gz"))
    )
    score_key = ("case_scores", str(folder), signature)
    if calculate and truth is not None:
        scores = {}
        path_truth = folder / MODELS["truth"][1]
        for model in ("baseline", "combined", "connectivity"):
            if masks[model] is not None:
                path = folder / MODELS[model][1]
                scores[model] = score_case(
                    str(path),
                    path.stat().st_mtime_ns,
                    str(path_truth),
                    path_truth.stat().st_mtime_ns,
                )
        st.session_state[score_key] = scores
    scores = st.session_state.get(score_key, {})
    results = [
        dict(model=MODELS[model][0], **scores.get(model, {}))
        for model in ("baseline", ui["model"])
    ]
    return dict(
        scan=image_url((gray * 255).astype(np.uint8)),
        reference=reference,
        panels=panels,
        heatmaps=heatmaps,
        lccStats=lcc_stats,
        maskViews=mask_views,
        mesh=asset,
        meshOptions=available,
        results=results,
        canScore=truth is not None,
        sliceCount=count,
        meshLabel=MODELS[ui["mesh"]][0],
        spacing=np.linalg.norm(affine[:3, :3], axis=0).tolist(),
        message=None,
    )

def case_label(key):
    parts = key.replace("\\", "/").split("/")
    cohort = next(
        (
            part
            for part in parts
            if part.lower() in {"dongyang", "kits", "rider"}
        ),
        None,
    )
    return f"{cohort} · {parts[-1]}" if cohort else parts[-1]

def main():
    st.set_page_config(
        page_title="Aortic Vessel Explorer",
        layout="wide",
        initial_sidebar_state="collapsed",
    )
    ui = read_ui()
    dark = ui["theme"] == "Dark"
    st.html(f"""<style>
    .stApp {{background:{'#101c23' if dark else '#f8faf9'};}}
    [data-testid="stHeader"] {{background:transparent;}}
    [data-testid="stMainBlockContainer"] {{max-width:1600px;padding:4.25rem 1.5rem 1.5rem;}}
    [data-testid="stSidebar"] {{display:none;}}
    </style>""")
    try:
        ensure_demo_cases(DEMO_ARCHIVE_URL)
    except Exception as error:
        st.error(f"Could not download demo cases: {error}")
        st.stop()

    cases = cases_available()
    action = st.session_state.pop("pending_action", None)
    data = dict(
        ui=ui,
        cases=[
            dict(id=key, label=case_label(key))
            for key in cases
        ],
        message=None,
    )
    if ui["page"] in ("Viewer", "Experiments"):
        try:
            data.update(prepare_case(ui, cases, action == "metrics"))
        except (OSError, ValueError, nib.filebasedimages.ImageFileError) as error:
            data["message"] = str(error)
    mount_dashboard(data, KEY, request_action)
    if action == "upload":
        upload_dialog()


if __name__ == "__main__":
    main()
