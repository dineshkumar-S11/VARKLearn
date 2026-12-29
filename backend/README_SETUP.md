# VARKLearn backend setup (Windows)

## 1. MySQL
1. Open MySQL Workbench and connect to your local MySQL server.
2. Open `backend/schema.sql`, replace `CHANGE_THIS_STRONG_PASSWORD` with a strong password, and execute it.
3. Copy `backend/.env.example` to `backend/.env`.
4. Put the same MySQL password in `DATABASE_URL`. Change `SECRET_KEY` to a long random value.

Example:
`mysql+pymysql://varklearn_user:YOUR_PASSWORD@localhost:3306/varklearn_db?charset=utf8mb4`

## 2. Install and initialize backend
Open a terminal in the project root (the folder containing `src` and `backend`):

```powershell
py -3.12 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r backend/requirements.txt
python -m pip install cryptography
cd backend
python create_owner.py
python run.py
```

The first command creates the initial Platform Owner interactively. It refuses to create a second one. Keep those credentials private.

## 3. Run frontend
Open a second terminal in the project root:

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite dev server proxies `/api` to Flask at `http://127.0.0.1:5000`.

## Notes
- Public registration always creates a Student. A browser cannot choose an administrative role.
- Platform Owner creates Organization Administrator and staff roles from the admin API. Other users cannot promote themselves.
- Use HTTPS, a strong `SECRET_KEY`, secure cookies, a production WSGI server, and restricted database credentials when hosting publicly.
- The included dashboards and APIs are a foundation. Real ML prediction, Google OAuth, password-reset email, payment processing, and production deployment are not included.


## Login type and profile update

The login page now includes Student and Administrator account-type choices. The selected type is sent as `account_type` to `/api/auth/login`; Flask verifies it against the account's actual database role. The selector does not grant permissions.

The `/profile` page is available to signed-in roles with the `profile.own` permission. It currently supports viewing account details and updating the user's display name. Email and assigned role are read-only.

If the database was initialized before this update, run `python create_owner.py` again from the backend folder. It refreshes the role/permission grants first, then detects the existing Platform Owner and exits without creating a duplicate account.


## Research VARK prediction (Phase 7 integration)

The Flask API loads `backend/app/model/vark_best_multilabel_pipeline.joblib`. The artifact is the Phase 4 multi-label SVM pipeline and expects exactly `vle1` through `vle9`. Install the updated backend requirements before starting Flask.

Signed-in students can open **VARK assessment & results** and submit nine weekly interaction counts. The API validates the fields, runs the four-output multi-label model, and saves the selected labels to that student's `vark_predictions` record. Prediction history is scoped to the signed-in user. The legacy `probabilities` JSON column stores the binary outputs under `outputs`; these are not probabilities and must not be displayed as confidence scores.

The weekly counts are currently entered manually. Existing `learning_activities` records are not automatically equivalent to the source dataset's `vle1`–`vle9` totals, so the integration does not silently convert them. The model remains experimental and its Phase 5 evaluation showed limited performance.
