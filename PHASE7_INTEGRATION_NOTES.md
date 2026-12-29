# VARKLearn Phase 7 — Research model integration

## What changed
- Installed the Phase 4 multi-label SVM model at `backend/app/model/vark_best_multilabel_pipeline.joblib`.
- Replaced the previous single-label prediction placeholder with a nine-feature (`vle1` ... `vle9`) multi-label prediction endpoint.
- Added strict input validation and authenticated student-only access through the existing `assessment.own` permission.
- Saved each model output against the signed-in student's existing `vark_predictions` record and wrote an audit event.
- Added a behaviour-based prediction form and output table to the existing student VARK assessment page without replacing the existing questionnaire.
- Kept model output separate from the self-reported questionnaire result.
- Added runtime dependencies for joblib, pandas and scikit-learn.

## Important research/data handling notes
- The nine weekly interaction counts are currently entered manually. Existing `learning_activities` entries are not automatically converted because the source dataset's `vle1`–`vle9` definitions are aggregate weekly online interactions and the current website activity log does not establish an equivalent counting method.
- The model returns four binary outputs. It does not produce calibrated probabilities; the UI does not show confidence percentages.
- The existing database `probabilities` JSON column is reused to store `{"outputs": ..., "selected": [...]}` for compatibility. These are binary outputs, not probabilities.
- No database schema change is required for this integration.
- Model performance is experimental and limited. Do not present predictions as diagnoses, fixed identities, or validated recommendations.

## Install/update
From the project root in PowerShell:

```powershell
py -3.12 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r backend/requirements.txt
npm install
```

If the environment already exists, activate it and run `pip install -r backend/requirements.txt` to add the ML dependencies.

## Run
Terminal 1:

```powershell
cd backend
python create_owner.py
python run.py
```

Terminal 2, from the project root:

```powershell
npm run dev
```

Open `http://localhost:5173`, sign in with a Student account, open **VARK assessment & results**, enter the nine weekly interaction counts, and generate the experimental prediction.

## Verification status
- Python syntax compilation passed for the modified Flask route.
- The bundled model was loaded separately and returned the expected four binary outputs for nine input features.
- Full Flask + MySQL endpoint integration and Vite production build were not executed in this environment because Flask dependencies and frontend `node_modules` are not installed here. Run the steps above on the development machine to complete the live integration test.
