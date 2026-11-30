# Dice - Overlap between predicted vessels and ground truth
# clDice - How well vessel centerlines are perserved, are they connected correctly?
# Recall - Proption of true vessel voxels detected, how many actual vessels did the model find?
# HD95 - 95th percentile boundary distance between predicted and ground truth vessel voxels, how accurate are the vessel boundaries?

import argparse
import csv
import json
import nibabel as nib
from pathlib import Path
from scipy.ndimage import label
import nibabel as nib

import matplotlib.pyplot as plt
import numpy as np
import torch
from monai.inferers import sliding_window_inference

from .data import discover_cases, load_case
from .metrics import METRICS, bootstrap_ci, compute_metrics
from .model import build_model
from .train import get_device


def write_csv(path, rows):
    """Write rows with matching keys to a CSV file."""
    with path.open("w", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)


def load_model(path, mode, device):
    """Restore a U-Net and its training voxel spacing."""
    checkpoint = torch.load(path, map_location="cpu", weights_only=True)
    if checkpoint["mode"] != mode:
        raise ValueError(f"Wrong checkpoint mode in {path}")
    if checkpoint.get("patch_size", 96) != 96:
        raise ValueError("Expected training patches of size 96")
    model = build_model().to(device)
    model.load_state_dict(checkpoint["model_state_dict"])
    return model.eval(), float(checkpoint["spacing_mm"])


def predict(model, image, device):
    """Predict with 50% overlap and Gaussian window blending."""
    scan = torch.from_numpy(
        np.ascontiguousarray(image[None, None], dtype=np.float32)
    )

    with torch.inference_mode():
        logits = sliding_window_inference(
            inputs=scan,
            roi_size=(96, 96, 96),
            sw_batch_size=1,
            predictor=model,
            overlap=0.5,
            mode="gaussian",
            sw_device=device,
            device=torch.device("cpu"),
        )

        return logits.argmax(dim=1)[0].numpy().astype(bool)


def largest_component(pred):
    """Find the largest connected vessel region."""
    labels, count = label(pred, structure=np.ones((3, 3, 3), dtype=bool))

    if count == 0:
        return pred.copy(), 0, 0.0

    sizes = np.bincount(labels.ravel())
    sizes[0] = 0

    largest = np.argmax(sizes)
    fraction = sizes[largest] / np.count_nonzero(pred)

    return labels == largest, count, float(fraction)


def save_comparison(path, image, truth, predictions):
    """Save a CT slice, ground truth, and both model predictions side by side."""
    slice_index = int(np.argmax(truth.sum(axis=(1, 2))))
    panels = [("CT", None), ("Ground truth", truth)]
    panels += [(mode.capitalize(), mask) for mode, mask in predictions.items()]
    fig, axes = plt.subplots(1, len(panels), figsize=(4 * len(panels), 4))
    for ax, (name, mask) in zip(axes, panels):
        ax.imshow(image[slice_index], cmap="gray", vmin=0, vmax=1)
        if mask is not None:
            overlay = np.ma.masked_where(~mask[slice_index], mask[slice_index])
            ax.imshow(overlay, cmap="autumn", alpha=0.45, vmin=0, vmax=1)
        ax.set_title(name)
        ax.axis("off")
    fig.tight_layout()
    fig.savefig(path, dpi=130)
    plt.close(fig)


def evaluate(args):
    """Run full-volume inference and summarize metrics per scan."""
    device = get_device(args.device)
    cases = {case.case_id: case for case in discover_cases(Path("data/raw"))}
    with Path("configs/splits.json").open() as file:
        splits = json.load(file)
    all_ids = splits["train"] + splits["val"] + splits["test"]
    if len(all_ids) != len(set(all_ids)) or set(all_ids) != set(cases):
        raise ValueError("Saved train/val/test splits do not match the AVT dataset")
    case_ids = splits[args.split][: args.max_cases or None]
    if not case_ids:
        raise ValueError("No scans selected for evaluation")

    # Do not mix a short validation check with the final results.
    output = args.output_dir or (
        Path("runs/evaluation") / (args.split + ("_smoke" if args.max_cases else ""))
    )
    output.mkdir(parents=True, exist_ok=True)

    models = {}
    spacings = []
    for mode in args.modes:
        checkpoint_path = args.checkpoint_root / mode / "best.pt"
        model, spacing = load_model(checkpoint_path, mode, device)
        models[mode] = model
        spacings.append(spacing)
    if len(set(spacings)) != 1:
        raise ValueError("Models were trained with different voxel spacing")

    rows = []
    lcc_rows = []

    for i, case_id in enumerate(case_ids, 1):
        print(f"[{i}/{len(case_ids)}] {case_id}", flush=True)
        volume = load_case(
            cases[case_id], spacing_mm=spacings[0], hu_offset=args.hu_offset
        )
        truth = volume.mask.astype(bool)
        export_folder = None

        if args.export_dir is not None:
            export_folder = args.export_dir / args.split / case_id

            save_nifti(
                export_folder / "scan.nii.gz",
                volume.image,
                volume.affine,
            )

            save_nifti(
                export_folder / "ground_truth.nii.gz",
                truth,
                volume.affine,
                mask=True,
            )


        # Save CT scan and ground truth for the dashboard
        if args.export_dir is not None:
            case_folder = args.export_dir / case_id
            case_folder.mkdir(parents=True, exist_ok=True)

            nib.save(
                nib.Nifti1Image(volume.image.astype(np.float32), volume.affine),
                case_folder / "scan.nii.gz",
            )

            nib.save(
                nib.Nifti1Image(truth.astype(np.uint8), volume.affine),
                case_folder / "ground_truth.nii.gz",
            )

        
        _, gt_components, gt_fraction = largest_component(truth)

        print(f"Ground truth components: {gt_components}")
        print(f"Ground truth largest fraction: {gt_fraction:.4f}")
        spacing = np.linalg.norm(volume.affine[:3, :3], axis=0)
        previews = {}

        for mode, model in models.items():
            pred = predict(model, volume.image, device)

        # Save the prediction mask
        if args.export_dir is not None:
            nib.save(
                nib.Nifti1Image(pred.astype(np.uint8), volume.affine),
                case_folder / f"{mode}.nii.gz",
            )


            

            # Analyze vessel connectivity
            lcc_pred, component_count, largest_fraction = largest_component(pred)

            if export_folder is not None:
                # Standard filename: the frontend loads this raw prediction.
                save_nifti(
                    export_folder / f"{mode}.nii.gz",
                    pred,
                    volume.affine,
                    mask=True,
                )

                # Separate export for inspection; preserve the raw prediction.
                save_nifti(
                    export_folder / f"{mode}_lcc.nii.gz",
                    lcc_pred,
                    volume.affine,
                    mask=True,
                )

            # Check what LCC removes
            removed = pred & ~lcc_pred

            removed_correct = np.count_nonzero(removed & truth)
            removed_wrong = np.count_nonzero(removed & ~truth)

            print(f"  Correct vessel voxels removed: {removed_correct}")
            print(f"  False-positive voxels removed: {removed_wrong}")

            scores = compute_metrics(pred, truth, spacing)

            # Calculate the proportion of predicted vessels that are correct
            true_positive = np.count_nonzero(pred & truth)

            precision = true_positive / max(np.count_nonzero(pred), 1)

            print(f"  {mode} precision: {precision:.4f}")
            print(
                "  Predicted / actual vessel volume:",
                round(np.count_nonzero(pred) / max(np.count_nonzero(truth), 1), 2),
            )

            rows.append(
                {
                    "case_id": case_id,
                    "mode": mode,
                    **scores,
                    "precision": precision,
                    "volume_ratio": np.count_nonzero(pred)
                    / max(np.count_nonzero(truth), 1),
                    "components": component_count,
                    "largest_fraction": largest_fraction,
                }
            )
            # Evaluate the prediction after keeping only the largest component
            lcc_scores = compute_metrics(lcc_pred, truth, spacing)

            lcc_tp = np.count_nonzero(lcc_pred & truth)
            lcc_size = np.count_nonzero(lcc_pred)

            lcc_rows.append(
                {
                    "case_id": case_id,
                    "mode": mode,
                    **lcc_scores,
                    "precision": lcc_tp / max(lcc_size, 1),
                    "volume_ratio": lcc_size / max(np.count_nonzero(truth), 1),
                }
            )
            print(
                f"  {mode}: " + ", ".join(f"{k}={v:.4f}" for k, v in scores.items()),
                flush=True,
            )
            if i == 1:
                previews[mode] = pred

        # One same-case comparison figure for the report.
        if i == 1:
            save_comparison(output / "comparison.png", volume.image, truth, previews)

    write_csv(output / "per_case_metrics.csv", rows)
    write_csv(output / "per_case_metrics_lcc.csv", lcc_rows)
    summary = []
    for mode in args.modes:
        selected = [r for r in rows if r["mode"] == mode]
        for metric in (
            *METRICS,
            "precision",
            "volume_ratio",
            "components",
            "largest_fraction",
        ):
            mean, low, high, n = bootstrap_ci([r[metric] for r in selected])
            summary.append(
                {
                    "mode": mode,
                    "metric": metric,
                    "mean": mean,
                    "ci_low": low,
                    "ci_high": high,
                    "valid_cases": n,
                }
            )
    write_csv(output / "summary.csv", summary)

    # Summarize results after LCC
    lcc_summary = []

    for mode in args.modes:
        selected = [r for r in lcc_rows if r["mode"] == mode]

        for metric in (*METRICS, "precision", "volume_ratio"):
            mean, low, high, n = bootstrap_ci([r[metric] for r in selected])

            lcc_summary.append(
                {
                    "mode": mode,
                    "metric": metric,
                    "mean": mean,
                    "ci_low": low,
                    "ci_high": high,
                    "valid_cases": n,
                }
            )

    write_csv(output / "summary_lcc.csv", lcc_summary)

    print("\nEvaluation summary:")
    for row in summary:
        print(f"{row['mode']} {row['metric']}: {row['mean']:.4f}")

    if set(args.modes) == {"baseline", "combined"}:
        by_mode = {
            mode: {r["case_id"]: r for r in rows if r["mode"] == mode}
            for mode in args.modes
        }
        paired = []
        for metric in METRICS:
            differences = [
                by_mode["combined"][c][metric] - by_mode["baseline"][c][metric]
                for c in case_ids
            ]
            mean, low, high, n = bootstrap_ci(differences)
            paired.append(
                {
                    "metric": metric,
                    "combined_minus_baseline": mean,
                    "ci_low": low,
                    "ci_high": high,
                    "valid_pairs": n,
                }
            )
        write_csv(output / "paired_difference.csv", paired)

    print(f"Saved CSV metrics and comparison.png to {output}")
    print("HD95 is undefined (NaN) when only one mask is empty; check valid_cases.")

def save_nifti(path, array, affine, *, mask=False):
    """Save an image or mask using the evaluation volume's voxel grid."""
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)

    dtype = np.uint8 if mask else np.float32
    image = nib.Nifti1Image(
        np.asarray(array, dtype=dtype),
        affine,
    )
    image.header.set_xyzt_units("mm")
    nib.save(image, str(path))

def main():
    parser = argparse.ArgumentParser(description="Evaluate AVT 3D vessel segmentation")

    parser.add_argument("--split", choices=["val", "test"], default="val")
    parser.add_argument(
        "--modes",
        nargs="+",
        choices=["baseline", "connectivity", "combined"],
        default=["baseline", "connectivity"],
    )
    parser.add_argument(
        "--max-cases",
        type=int,
        default=0,
        help="First N validation scans for a quick check; 0 = all",
    )
    parser.add_argument(
        "--device", choices=["auto", "cpu", "cuda", "mps"], default="auto"
    )
    parser.add_argument(
        "--hu-offset",
        type=float,
        default=None,
        help="Use the same intensity offset as training",
    )

    # Choose which trained model checkpoints to evaluate
    parser.add_argument(
        "--checkpoint-root",
        type=Path,
        default=Path("runs/hu_corrected/full"),
        help="Folder containing model checkpoints",
    )

    # Choose where evaluation results are saved
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=None,
        help="Folder to save evaluation results",
    )
    parser.add_argument(
        "--export-dir",
        type=Path,
        default=None,
        help="Directory for frontend NIfTI case exports.",
    )


    parser.add_argument(
        "--export-dir",
        type=Path,
        default=None,
        help="Folder to save NIfTI scans and prediction masks for the dashboard",
    )



    args = parser.parse_args()

    if args.max_cases < 0:
        parser.error("--max-cases must be nonnegative")

    evaluate(args)


if __name__ == "__main__":
    main()
