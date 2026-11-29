# Connectivity-Aware 3D Vessel Segmentation

**Aortic Vessel Explorer** is a research dashboard for inspecting segmentation of the aorta and its annotated branches in 3D CT angiography (CTA). This Cornell Tech CS 5787 project compares a MONAI 3D U-Net trained with three loss objectives, with particular interest in preserving connected vessel structures.

The interface uses **React and Three.js**, served through a **Streamlit custom component**. Python loads NIfTI volumes, prepares overlays and vessel geometry, and calculates segmentation metrics.

## Models

| Variant | Training objective |
| --- | --- |
| Baseline | Dice + cross-entropy |
| Connectivity-aware | Dice + weighted soft-clDice |
| Combined | Dice + cross-entropy + soft-clDice |

soft-clDice introduces a differentiable centerline-based objective to complement voxel overlap. Model quality is assessed using Dice, clDice, recall, and HD95 rather than appearance alone.

## Quick start

Use Python 3.11 or 3.12 and Node.js with npm to build the React interface. Run the commands below from the repository root.

```bash
git clone https://github.com/g-maanasi/connectivity-aware-3d-vessel-segmentation.git
cd connectivity-aware-3d-vessel-segmentation

python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt

npm --prefix app/research_dashboard install
npm --prefix app/research_dashboard run build

python -m streamlit run app/streamlit_app.py
```

On Windows, activate the environment with `.venv\Scripts\activate` instead. Open the local URL printed by Streamlit, normally `http://localhost:8501`.

After the first setup, start the app with:

```bash
source .venv/bin/activate
python -m streamlit run app/streamlit_app.py
```

Rebuild after changing `Dashboard.jsx`:

```bash
npm --prefix app/research_dashboard run build
```

The build creates `app/research_dashboard/dist/dashboard.js`. If a current compiled bundle is already present, Node.js is not needed to run the app. Python dependencies belong in `requirements.txt`; React dependencies belong in `app/research_dashboard/package.json`. The dashboard requires Streamlit 1.51 or later.

## Dashboard

The app opens on **About**. Select **Viewer** to inspect a case, **Experiments** for a case-level metrics view, or **Tutorial** for the walkthrough.

- **3D vessel view:** rotate, pan, zoom out, reset the camera, toggle visibility, and enter fullscreen. Switch between a surface mesh and a vessel-mask volume rendering.
- **Slice comparison:** compare Baseline with Combined or Connectivity-aware on the same axial, coronal, or sagittal slice.
- **Overlay controls:** adjust prediction opacity and display the ground-truth outline when available.
- **Results:** calculate full-volume Dice, clDice, recall, and HD95 when reference and prediction masks are available. Uncalculated results appear as dashes.
- **Appearance:** Auto follows the computer's light/dark preference, including changes while the app is open. Light and Dark provide manual overrides.
- **Uploads:** load a NIfTI CTA scan and optional exported masks into a temporary local case.

The displayed anatomy comes from the selected case. Uploading a scan does **not** run model inference; generate prediction masks separately. The volume-rendering mode displays the vessel mask, rather than a full CT intensity volume.

## Prepare viewer cases

The app discovers folders containing `scan.nii.gz` under `app/demo_cases/` and `runs/demo/`, including nested case folders. For example, place these files in `app/demo_cases/Case_001/`:

| Filename | Contents | Required? |
| --- | --- | --- |
| `scan.nii.gz` | 3D CTA image | Yes |
| `baseline.nii.gz` | Baseline prediction mask | No |
| `connectivity.nii.gz` | Connectivity-aware prediction mask | No |
| `combined.nii.gz` | Combined-objective prediction mask | No |
| `ground_truth.nii.gz` | Reference segmentation mask | No |

Use these names for uploads as well; the upload dialog also accepts uncompressed `.nii` files. Each file must contain a 3D volume. Masks must match the scan's voxel grid, including shape and affine after canonical orientation. Binary masks are expected; the app thresholds mask values at 0.5.

Missing or incompatible masks produce availability messages. A valid mask with no foreground on the current slice is reported separately. Without a reference mask, reference outlines and metric calculation are unavailable. If no cases are found, add a case or upload files; the React dashboard does not generate a synthetic case automatically.

Rendering may downsample masks for responsiveness. Metrics use the original full-resolution arrays and voxel spacing. The viewer adjusts image contrast for display; this is separate from training preprocessing.

## Project files

| Path | Purpose |
| --- | --- |
| `app/streamlit_app.py` | Python entry point, case loading, uploads, overlays, geometry, and metrics |
| `app/research_dashboard/__init__.py` | Streamlit component registration and mounting |
| `app/research_dashboard/src/Dashboard.jsx` | React dashboard and Three.js renderer |
| `app/research_dashboard/dashboard.css` | Dashboard styles |
| `app/research_dashboard/package.json` | Frontend dependencies and build command |
| `app/research_dashboard/dist/dashboard.js` | Compiled frontend bundle |
| `app/demo_cases/` | Local viewer case folders |
| `src/vessel_seg/` | Model, preprocessing, losses, training, evaluation, and metrics |
| `configs/splits.json` | Saved scan-level train/validation/test split |
| `requirements.txt` | Python dependencies |
| `runs/` | Locally generated checkpoints, histories, evaluation outputs, and demo exports |

Keep `Dashboard.jsx` inside `app/research_dashboard/src/`. Keep `dashboard.css` directly inside `app/research_dashboard/`. This dashboard entry point imports `research_dashboard`; it does not require the earlier `viewer_shell` or `react_viewer` wrappers.

## Dataset and preprocessing

The project uses the [Aortic Vessel Tree (AVT) CTA dataset](https://figshare.com/articles/dataset/Aortic_Vessel_Tree_AVT_CTA_Datasets_and_Segmentations/14806362), with a fixed split of **39 training, 8 validation, and 9 test scans**.

Place the `Dongyang`, `KiTS`, and `Rider` folders directly inside `data/raw/`. Keep scan and segmentation pairs together, for example:

- `data/raw/Dongyang/D1/D1.nrrd`
- `data/raw/Dongyang/D1/D1.seg.nrrd`

The training pipeline uses 1 mm target spacing, linear interpolation for CT images, nearest-neighbor interpolation for masks, intensity clipping to [−200, 600] HU followed by scaling, and 96 × 96 × 96 patches. The default is eight patches per case, with vessel-centered and background sampling.

Use matched preprocessing, scan splits, and training settings for comparisons. In particular, keep any HU offset consistent between training and evaluation.

## Train

Install `requirements.txt` in the active environment. For CUDA execution, use a PyTorch installation compatible with your GPU and CUDA environment.

Make the source package available to module commands:

```bash
export PYTHONPATH="$PWD/src${PYTHONPATH:+:$PYTHONPATH}"
```

For PowerShell:

```powershell
$env:PYTHONPATH = "$PWD/src"
```

Check the model and loss implementations:

```bash
python -m vessel_seg.model
python -m vessel_seg.scripts.check_loss
```

Run a small training check:

```bash
python -m vessel_seg.train --mode baseline --epochs 1 --max-train-cases 1 --max-val-cases 1
```

The full dataset must still be present for validation of the saved split. Limited runs write to `runs/smoke/<mode>/` by default.

For full runs, these commands use the output root expected by the current evaluator:

```bash
python -m vessel_seg.train --mode baseline --output-dir runs/hu_corrected --device cuda
python -m vessel_seg.train --mode connectivity --output-dir runs/hu_corrected --device cuda
python -m vessel_seg.train --mode combined --output-dir runs/hu_corrected --device cuda
```

Defaults include 15 epochs, batch size 1, eight patches per case, and a learning rate of `1e-4`. Each run writes `history.csv` and `best.pt`, selected by validation patch Dice, under `runs/hu_corrected/full/<mode>/` when using the commands above. Without `--output-dir`, the trainer uses `runs/` as its output root.

Select `--device cpu`, `--device mps`, or `--device auto` as appropriate. Inspect all options before reproducing an experiment:

```bash
python -m vessel_seg.train --help
```

## Evaluate full scans

The current evaluator loads checkpoints from `runs/hu_corrected/full/<mode>/best.pt`. Ensure the selected modes have checkpoints there and use preprocessing settings consistent with training.

Check one validation case first:

```bash
python -m vessel_seg.evaluate --split val --max-cases 1 --modes baseline connectivity combined --device cuda
```

Then evaluate the nine held-out test cases:

```bash
python -m vessel_seg.evaluate --split test --modes baseline connectivity combined --device cuda
```

Specifying `--modes` explicitly includes Combined; the evaluator's default is Baseline and Connectivity-aware. Use `--device cpu` for CPU execution. If an HU offset was used during training, pass the matching `--hu-offset` during evaluation.

Outputs are written under `runs/evaluation/<split>/`, or `<split>_smoke/` when `--max-cases` is supplied. They include per-case metrics, bootstrap summaries, paired comparisons, and a comparison image. Prepare NIfTI prediction exports separately for the viewer; evaluation tables and images are not viewer case files.

| Metric | Interpretation | Preferred direction |
| --- | --- | --- |
| Dice | Voxel overlap with the reference | Higher |
| clDice | Centerline-based agreement | Higher |
| Recall | Fraction of reference foreground recovered | Higher |
| HD95 | 95th-percentile Hausdorff distance, in millimeters | Lower |

## Milestone results

The following are the previously reported **best validation patch Dice** values across 15-epoch runs. They are not held-out full-volume test results.

| Training objective | Preprocessing | Best validation patch Dice |
| --- | --- | ---: |
| Dice + cross-entropy | Original | 0.7600 |
| Dice + soft-clDice | Original | 0.4547 |
| Dice + cross-entropy | Corrected HU | 0.7355 |
| Dice + cross-entropy + soft-clDice | Corrected HU | 0.8411 |

Among the corrected-HU runs, Combined improved validation patch Dice by 0.1056 over Baseline. These patch-level results alone do not establish improved full-volume connectivity. The milestone's held-out full-volume comparison was pending; update this section when verified results are available. Qualitative review should inspect missed thin branches and false connections alongside the metrics.

## Troubleshooting

**The dashboard is blank or shows a build message.** Run `npm --prefix app/research_dashboard install` followed by `npm --prefix app/research_dashboard run build`. Confirm that the build succeeds and produces `dist/dashboard.js`, restart Streamlit, and hard-refresh the browser. If the page remains blank, inspect the browser Console and Streamlit terminal for the first error.

**esbuild cannot resolve `src/Dashboard.jsx`.** Confirm that the file is at `app/research_dashboard/src/Dashboard.jsx`, then run the npm commands from the repository root using `--prefix` as shown above.

**Python cannot import `vessel_seg`.** For training and evaluation, activate the environment and set `PYTHONPATH` to the repository's `src` folder. The dashboard entry point configures its own source paths. Keep the existing `src/vessel_seg` package in the repository.

**Python cannot import `research_dashboard`.** Check that `app/research_dashboard/__init__.py` exists and start the app with `python -m streamlit run app/streamlit_app.py` from the repository root.

**An error mentions `.items()` or `.values()` on a tuple.** Keep a single dictionary definition of `MODELS` in the dashboard Python file. Do not combine the old tuple-based viewer configuration with the new dashboard.

**No scans appear.** Confirm that a discovered case folder contains `scan.nii.gz`. Raw NRRD dataset files are used by the training pipeline; the dashboard expects NIfTI exports.

**Masks do not load or metrics remain unavailable.** Check filenames, 3D shape, voxel spacing, affine alignment, and reference availability. Select Calculate metrics to populate results.

## Team ownership

- **Maanasi Ganapathy (mg2563):** CTA preprocessing and loss implementation, initial baseline training, contributions to the U-Net and viewer, and the React + Streamlit dashboard integration.
- **Imren More (im436):** patch-based training and full-volume evaluation, patch sampling, checkpoint evaluation, metric aggregation, and retraining the connectivity-aware U-Net.
- **Kanta Garg (kg632):** the original viewer's synthetic demo workflow, GitHub Codespaces viewer configuration, and the Streamlit MVP.

## Intended use

This is an academic research prototype for visualization and model comparison. It is not validated for clinical diagnosis or treatment decisions.
