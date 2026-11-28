"""Regression checks for validation CSV schemas, raw/filtered connectivity,
and preserving best.pt when resuming into a new output directory.

Run: PYTHONPATH="$PWD/src:$PWD" python -m unittest discover -s tests -v
"""
import csv
import io
import tempfile
import unittest
from pathlib import Path

import numpy as np
import torch

from scripts.threshold_sweep_val import FIELDS as THRESHOLD_FIELDS
from scripts.threshold_sweep_val import METRICS as THRESHOLD_METRICS
from scripts.compare_sliding_windows_val import FIELDS as SLIDING_FIELDS
from scripts.compare_sliding_windows_val import METRICS as SLIDING_METRICS
from vessel_seg.metrics import compute_metrics
from vessel_seg.evaluate import score_prediction
from vessel_seg.train import preserve_best_checkpoint


class ValidationRegressionTests(unittest.TestCase):
    @staticmethod
    def make_mask():
        mask = np.zeros((12, 12, 12), dtype=bool)
        mask[1:4, 1:4, 1:4] = True
        return mask

    def test_both_csv_writers_accept_all_metric_fields(self):
        truth = self.make_mask()
        scores = compute_metrics(truth, truth, np.ones(3))
        for key in ("n_components", "largest_component_fraction"):
            self.assertIn(key, scores)
            self.assertIn(key, THRESHOLD_FIELDS)
            self.assertIn(key, SLIDING_FIELDS)
            self.assertIn(key, THRESHOLD_METRICS)
            self.assertIn(key, SLIDING_METRICS)

        cases = [
            (THRESHOLD_FIELDS, {"case_id": "example", "mode": "combined",
                                "threshold": "0.50", "precision": 1.0,
                                "predicted_to_true_volume": 1.0, **scores}),
            (SLIDING_FIELDS, {"case_id": "example", "mode": "combined",
                              "threshold": "0.50", "overlap": "0.50",
                              "blend": "gaussian", "precision": 1.0,
                              "predicted_to_true_volume": 1.0,
                              "inference_seconds": 1.0,
                              "valid_prediction_voxels": 27,
                              "reference_voxels": 27, **scores}),
        ]
        for schema, row in cases:
            with self.subTest(schema=schema):
                output = io.StringIO()
                writer = csv.DictWriter(output, fieldnames=schema)
                writer.writeheader()
                writer.writerow(row)  # Previously raised ValueError.
                self.assertEqual(len(output.getvalue().splitlines()), 2)

    def test_raw_fragmentation_survives_component_filtering(self):
        truth = self.make_mask()
        raw = truth.copy()
        raw[9, 9, 9] = True  # One isolated false-positive component.
        filtered, scores = score_prediction(raw, truth, np.ones(3), keep_largest=1)
        self.assertEqual(scores["raw_n_components"], 2)
        self.assertAlmostEqual(scores["raw_largest_component_fraction"], 27 / 28)
        self.assertEqual(scores["filtered_n_components"], 1)
        self.assertEqual(scores["filtered_largest_component_fraction"], 1.0)
        self.assertEqual(int(filtered.sum()), 27)
        self.assertEqual(scores["dice"], 1.0)
        _, scores_unfiltered = score_prediction(raw, truth, np.ones(3), keep_largest=0)
        self.assertEqual(scores_unfiltered["raw_n_components"], 2)
        self.assertEqual(scores_unfiltered["filtered_n_components"], 2)

    def test_resume_preserves_previous_best_without_improvement(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            old, new = base / "old", base / "new"
            old.mkdir()
            new.mkdir()
            prior = {"mode": "combined", "epoch": 2, "val_dice": 0.81,
                     "model_state_dict": {"tiny": torch.tensor([1.])}}
            torch.save(prior, old / "best.pt")
            torch.save({"mode": "combined", "epoch": 3, "best_dice": 0.81},
                       old / "last.pt")
            saved = preserve_best_checkpoint(old / "last.pt", new,
                                             "combined", 0.81, 3)
            self.assertTrue(saved.is_file())
            self.assertEqual(torch.load(saved, map_location="cpu", weights_only=True)["epoch"], 2)

    def test_resume_rejects_missing_or_unrelated_best(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            old, new = base / "old", base / "new"
            old.mkdir()
            new.mkdir()
            with self.assertRaises(FileNotFoundError):
                preserve_best_checkpoint(old / "last.pt", new, "combined", 0.81, 3)
            torch.save({"mode": "combined", "val_dice": 0.81, "epoch": 2},
                       old / "best.pt")
            torch.save({"mode": "baseline", "val_dice": 0.7, "epoch": 1},
                       new / "best.pt")
            with self.assertRaises(FileExistsError):
                preserve_best_checkpoint(old / "last.pt", new, "combined", 0.81, 3)


if __name__ == "__main__":
    unittest.main()
