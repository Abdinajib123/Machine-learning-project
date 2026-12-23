"""Regenerate dataset analysis JSON for the dashboard from backend/data/credit_risk_dataset.csv."""

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from app.dataset_analysis import write_analysis_json

FRONTEND_JSON = ROOT.parent / "frontend" / "src" / "data" / "dataset-analysis.json"
BACKEND_JSON = ROOT / "data" / "dataset-analysis.json"


def main() -> None:
    payload = write_analysis_json(FRONTEND_JSON)
    write_analysis_json(BACKEND_JSON)
    summary = payload["summary"]
    print(
        f"Wrote dataset analysis: "
        f"{summary['originalRecords']} original → "
        f"{summary['cleanedRecords']} cleaned rows"
    )
    print(f"  {FRONTEND_JSON}")
    print(f"  {BACKEND_JSON}")


if __name__ == "__main__":
    main()