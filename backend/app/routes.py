from datetime import datetime, date, timedelta
from functools import wraps
from flask import Blueprint, request, jsonify, session, current_app
from sqlalchemy import func
from app import db, bcrypt
from app.models import (User, Role, Permission, LoginHistory, LearningActivity,
                        VarkAssessment, VarkPrediction, ModelMetric, AuditLog)

api = Blueprint("api", __name__)

ROLE_DEFINITIONS = {
    "platform_owner": ("Platform Owner", "Initial owner with platform-wide authority"),
    "organization_admin": ("Organization Administrator", "College-wide administration"),
    "department_manager": ("Department Manager", "Department operations"),
    "data_analyst": ("Data Analyst", "Learning analytics and model reports"),
    "academic_coordinator": ("Academic Coordinator", "Students and assessment operations"),
    "support_operator": ("Support Operator", "Limited support operations"),
    "student": ("Student", "Personal learning space"),
}
PERMISSION_DEFINITIONS = {
    "dashboard.view": "View role-appropriate dashboard",
    "students.view": "View student records",
    "students.manage": "Create and update student records",
    "students.deactivate": "Deactivate student accounts",
    "staff.view": "View staff accounts",
    "staff.manage": "Create and update staff accounts",
    "roles.view": "View roles and permissions",
    "roles.assign": "Assign permitted roles",
    "organization.settings": "Manage organization settings",
    "billing.view": "View billing information",
    "billing.manage": "Manage billing and payment settings",
    "analytics.view": "View learning analytics",
    "reports.export": "Export reports",
    "assessments.manage": "Manage assessment operations",
    "model_metrics.view": "View machine-learning evaluation metrics",
    "audit.view": "View security audit logs",
    "activity.own": "Record and view own learning activity",
    "assessment.own": "Submit and view own VARK assessment",
    "profile.own": "View and update own profile",
}
ROLE_GRANTS = {
    "platform_owner": list(PERMISSION_DEFINITIONS),
    "organization_admin": [p for p in PERMISSION_DEFINITIONS if p not in {"billing.manage"}],
    "department_manager": ["dashboard.view","students.view","students.manage","analytics.view","reports.export","assessments.manage","model_metrics.view","profile.own"],
    "data_analyst": ["dashboard.view","students.view","analytics.view","reports.export","model_metrics.view","profile.own"],
    "academic_coordinator": ["dashboard.view","students.view","students.manage","assessments.manage","analytics.view","profile.own"],
    "support_operator": ["dashboard.view","students.view","staff.view","profile.own"],
    "student": ["dashboard.view","activity.own","assessment.own","profile.own"],
}

def seed_roles():
    for code, (display, description) in ROLE_DEFINITIONS.items():
        role = Role.query.filter_by(name=code).first()
        if not role:
            role = Role(name=code, display_name=display, description=description)
            db.session.add(role)
        role.permissions = []
        for permission_code in ROLE_GRANTS[code]:
            permission = Permission.query.filter_by(code=permission_code).first()
            if not permission:
                permission = Permission(code=permission_code, description=PERMISSION_DEFINITIONS[permission_code])
                db.session.add(permission)
                db.session.flush()
            role.permissions.append(permission)
    db.session.commit()

def current_user():
    user_id = session.get("user_id")
    return db.session.get(User, user_id) if user_id else None

def login_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        user = current_user()
        if not user or not user.is_active:
            session.clear()
            return jsonify({"error": "Authentication required"}), 401
        return fn(*args, **kwargs)
    return wrapper

def permission_required(code):
    def decorator(fn):
        @wraps(fn)
        @login_required
        def wrapper(*args, **kwargs):
            user = current_user()
            if not user.has_permission(code):
                return jsonify({"error": "You do not have permission to perform this action"}), 403
            return fn(*args, **kwargs)
        return wrapper
    return decorator

def log_action(actor, action, target=None, metadata=None):
    db.session.add(AuditLog(actor_user_id=actor.id if actor else None, action=action,
                            target_user_id=target.id if target else None, metadata_json=metadata))

@api.post("/auth/register")
def register():
    data = request.get_json(silent=True) or {}
    full_name = (data.get("full_name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    if not full_name or len(full_name) > 120 or not email or len(email) > 255:
        return jsonify({"error": "Enter a valid name and email address"}), 400
    if len(password) < 8:
        return jsonify({"error": "Password must contain at least 8 characters"}), 400
    if User.query.filter(func.lower(User.email) == email).first():
        return jsonify({"error": "An account with this email already exists"}), 409
    student_role = Role.query.filter_by(name="student").first()
    if not student_role:
        seed_roles()
        student_role = Role.query.filter_by(name="student").first()
    user = User(full_name=full_name, email=email,
                password_hash=bcrypt.generate_password_hash(password).decode("utf-8"),
                role_id=student_role.id)
    db.session.add(user)
    db.session.flush()
    log_action(user, "student_registered", user)
    db.session.commit()
    return jsonify({"message": "Account created. Please log in.", "user": user.public_dict()}), 201

@api.post("/auth/login")
def login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    account_type = data.get("account_type", "student")
    if account_type not in {"student", "admin"}:
        return jsonify({"error": "Choose Student or Administrator"}), 400
    user = User.query.filter(func.lower(User.email) == email).first()
    if not user or not user.is_active or not bcrypt.check_password_hash(user.password_hash, password):
        return jsonify({"error": "Invalid email or password"}), 401
    actual_type = "student" if user.role.name == "student" else "admin"
    if account_type != actual_type:
        return jsonify({"error": "This account does not match the selected login type. Please choose the correct option."}), 403
    session.clear()
    session.permanent = True
    session["user_id"] = user.id
    user.last_login_at = datetime.utcnow()
    db.session.add(LoginHistory(user_id=user.id, ip_address=request.headers.get("X-Forwarded-For", request.remote_addr)))
    log_action(user, "login", user)
    db.session.commit()
    return jsonify({"message": "Login successful", "user": user.public_dict()})

@api.post("/auth/logout")
@login_required
def logout():
    user = current_user()
    log_action(user, "logout", user)
    db.session.commit()
    session.clear()
    return jsonify({"message": "Logged out"})

@api.get("/auth/me")
@login_required
def me():
    return jsonify({"user": current_user().public_dict()})

@api.get("/student/dashboard")
@permission_required("dashboard.view")
def student_dashboard():
    user = current_user()
    if user.role.name != "student":
        return jsonify({"error": "Student account required"}), 403
    activities = LearningActivity.query.filter_by(user_id=user.id).order_by(LearningActivity.occurred_at.desc()).limit(20).all()
    total_seconds = db.session.query(func.coalesce(func.sum(LearningActivity.duration_seconds), 0)).filter_by(user_id=user.id).scalar()
    active_days = db.session.query(func.count(func.distinct(func.date(LearningActivity.occurred_at)))).filter_by(user_id=user.id).scalar()
    return jsonify({
        "user": user.public_dict(), "activity_count": LearningActivity.query.filter_by(user_id=user.id).count(),
        "total_learning_seconds": int(total_seconds or 0), "active_days": int(active_days or 0),
        "activities": [{"id": a.id, "type": a.activity_type, "title": a.title,
                        "duration_seconds": a.duration_seconds, "occurred_at": a.occurred_at.isoformat()} for a in activities]
    })

@api.route("/student/activity", methods=["GET", "POST"])
@permission_required("activity.own")
def student_activity():
    user = current_user()
    if request.method == "GET":
        rows = LearningActivity.query.filter_by(user_id=user.id).order_by(LearningActivity.occurred_at.desc()).limit(100).all()
        return jsonify({"activities": [{"id": x.id, "type": x.activity_type, "title": x.title,
            "duration_seconds": x.duration_seconds, "occurred_at": x.occurred_at.isoformat()} for x in rows]})
    data = request.get_json(silent=True) or {}
    activity_type = (data.get("activity_type") or "").strip().lower()
    title = (data.get("title") or "").strip()
    try:
        duration = max(0, min(int(data.get("duration_seconds", 0)), 86400))
    except (TypeError, ValueError):
        return jsonify({"error": "duration_seconds must be a number"}), 400
    if activity_type not in {"video", "reading", "quiz", "interaction", "other"} or not title:
        return jsonify({"error": "Provide a valid activity_type and title"}), 400
    row = LearningActivity(user_id=user.id, activity_type=activity_type, title=title[:180],
                           duration_seconds=duration, details=data.get("details"))
    db.session.add(row)
    log_action(user, "learning_activity_created", metadata={"activity_type": activity_type})
    db.session.commit()
    return jsonify({"message": "Activity saved", "activity_id": row.id}), 201

@api.route("/student/assessment", methods=["GET", "POST"])
@permission_required("assessment.own")
def student_assessment():
    user = current_user()
    if request.method == "GET":
        rows = VarkAssessment.query.filter_by(user_id=user.id).order_by(VarkAssessment.completed_at.desc()).all()
        return jsonify({"assessments": [{"id": x.id, "self_reported_preference": x.self_reported_preference,
            "completed_at": x.completed_at.isoformat()} for x in rows]})
    data = request.get_json(silent=True) or {}
    preference = data.get("self_reported_preference")
    if preference not in {"Visual", "Aural", "Read/Write", "Kinesthetic", "Multimodal", None}:
        return jsonify({"error": "Invalid self-reported preference"}), 400
    row = VarkAssessment(user_id=user.id, answers=data.get("answers") or {},
                         self_reported_preference=preference)
    db.session.add(row)
    db.session.commit()
    return jsonify({"message": "Assessment saved", "assessment_id": row.id}), 201

@api.get("/admin/dashboard")
@permission_required("dashboard.view")
def admin_dashboard():
    user = current_user()
    if user.role.name == "student":
        return jsonify({"error": "Administrator access required"}), 403
    today = date.today()
    total_students = User.query.join(Role).filter(Role.name == "student").count()
    active_today = db.session.query(func.count(func.distinct(LoginHistory.user_id))).join(User).join(Role).filter(
        Role.name == "student", func.date(LoginHistory.logged_in_at) == today).scalar()
    activity_today = LearningActivity.query.filter(func.date(LearningActivity.occurred_at) == today).count()
    role_counts = db.session.query(Role.display_name, func.count(User.id)).join(User, User.role_id == Role.id).group_by(Role.id).all()
    return jsonify({"user": user.public_dict(), "total_students": total_students,
                    "students_logged_in_today": int(active_today or 0), "activities_today": activity_today,
                    "role_counts": [{"role": name, "count": count} for name, count in role_counts]})

@api.get("/admin/students")
@permission_required("students.view")
def admin_students():
    students = User.query.join(Role).filter(Role.name == "student").order_by(User.created_at.desc()).all()
    return jsonify({"students": [{"id": u.id, "full_name": u.full_name, "email": u.email,
        "is_active": u.is_active, "created_at": u.created_at.isoformat()} for u in students]})

@api.get("/admin/analytics")
@permission_required("analytics.view")
def admin_analytics():
    rows = db.session.query(LearningActivity.activity_type, func.count(LearningActivity.id),
        func.coalesce(func.sum(LearningActivity.duration_seconds), 0)).group_by(LearningActivity.activity_type).all()
    return jsonify({"activity_breakdown": [{"type": kind, "count": count, "duration_seconds": int(seconds)} for kind, count, seconds in rows]})

@api.get("/admin/model-metrics")
@permission_required("model_metrics.view")
def model_metrics():
    rows = ModelMetric.query.order_by(ModelMetric.evaluated_at.desc()).limit(50).all()
    return jsonify({"metrics": [{"model_name": m.model_name, "model_version": m.model_version,
        "accuracy": m.accuracy, "precision": m.precision, "recall": m.recall, "f1_score": m.f1_score,
        "evaluated_at": m.evaluated_at.isoformat()} for m in rows]})

@api.get("/admin/roles")
@permission_required("roles.view")
def roles_list():
    return jsonify({"roles": [{"name": r.name, "display_name": r.display_name, "description": r.description,
        "permissions": [p.code for p in r.permissions]} for r in Role.query.order_by(Role.id).all()]})

@api.get("/admin/users")
@permission_required("staff.view")
def admin_users():
    users = User.query.join(Role).filter(Role.name != "student").order_by(User.created_at.desc()).all()
    return jsonify({"users": [{"id": u.id, "full_name": u.full_name, "email": u.email,
        "role": u.role.name, "role_name": u.role.display_name, "is_active": u.is_active} for u in users]})

@api.post("/admin/users")
@permission_required("staff.manage")
def create_staff_user():
    actor = current_user()
    data = request.get_json(silent=True) or {}
    name, email, password, role_name = (data.get("full_name") or "").strip(), (data.get("email") or "").strip().lower(), data.get("password") or "", data.get("role")
    allowed_roles = {"department_manager", "data_analyst", "academic_coordinator", "support_operator"}
    if actor.role.name == "platform_owner":
        allowed_roles |= {"organization_admin"}
    if role_name not in allowed_roles:
        return jsonify({"error": "You cannot create an account with that role"}), 403
    if not name or not email or len(password) < 12:
        return jsonify({"error": "Name, email and a password of at least 12 characters are required"}), 400
    if User.query.filter(func.lower(User.email) == email).first():
        return jsonify({"error": "Email already exists"}), 409
    role = Role.query.filter_by(name=role_name).first()
    user = User(full_name=name, email=email, password_hash=bcrypt.generate_password_hash(password).decode("utf-8"), role_id=role.id, must_change_password=True)
    db.session.add(user); db.session.flush()
    log_action(actor, "staff_account_created", user, {"role": role_name})
    db.session.commit()
    return jsonify({"message": "Account created. Share the temporary password securely.", "user": user.public_dict()}), 201

@api.patch("/admin/users/<int:user_id>/status")
@permission_required("students.deactivate")
def update_user_status(user_id):
    actor = current_user()
    target = db.session.get(User, user_id)
    if not target or target.role.name == "platform_owner" or target.role.name == "organization_admin":
        return jsonify({"error": "This account cannot be changed through this endpoint"}), 404
    data = request.get_json(silent=True) or {}
    target.is_active = bool(data.get("is_active"))
    log_action(actor, "user_status_changed", target, {"is_active": target.is_active})
    db.session.commit()
    return jsonify({"message": "Account status updated"})


@api.patch("/admin/users/<int:user_id>/role")
@permission_required("roles.assign")
def change_user_role(user_id):
    actor = current_user()
    if actor.role.name != "platform_owner":
        return jsonify({"error": "Only the Platform Owner can change administrative roles"}), 403
    target = db.session.get(User, user_id)
    data = request.get_json(silent=True) or {}
    role_name = data.get("role")
    allowed = {"organization_admin", "department_manager", "data_analyst", "academic_coordinator", "support_operator", "student"}
    if not target or target.role.name == "platform_owner" or role_name not in allowed:
        return jsonify({"error": "Invalid target account or role"}), 400
    role = Role.query.filter_by(name=role_name).first()
    target.role_id = role.id
    log_action(actor, "user_role_changed", target, {"new_role": role_name})
    db.session.commit()
    return jsonify({"message": "Role updated", "user": target.public_dict()})

@api.get("/admin/audit-logs")
@permission_required("audit.view")
def audit_logs():
    rows = AuditLog.query.order_by(AuditLog.created_at.desc()).limit(100).all()
    return jsonify({"logs": [{"id": x.id, "actor_user_id": x.actor_user_id, "action": x.action,
        "target_user_id": x.target_user_id, "created_at": x.created_at.isoformat()} for x in rows]})

@api.route("/profile", methods=["GET", "PATCH"])
@permission_required("profile.own")
def profile():
    user = current_user()
    if request.method == "GET":
        return jsonify({"user": user.public_dict(), "created_at": user.created_at.isoformat(),
                        "last_login_at": user.last_login_at.isoformat() if user.last_login_at else None,
                        "is_active": user.is_active})
    data = request.get_json(silent=True) or {}
    name = (data.get("full_name") or "").strip()
    if not name or len(name) > 120:
        return jsonify({"error": "Enter a name between 1 and 120 characters"}), 400
    user.full_name = name
    log_action(user, "profile_updated", user)
    db.session.commit()
    return jsonify({"message": "Profile updated", "user": user.public_dict()})


# ---- Extended student and college administration APIs ----
@api.get("/student/activity-calendar")
@permission_required("activity.own")
def student_activity_calendar():
    user = current_user()
    since = datetime.utcnow() - timedelta(days=365)
    rows = LearningActivity.query.filter(
        LearningActivity.user_id == user.id, LearningActivity.occurred_at >= since
    ).all()
    days = {}
    for row in rows:
        key = row.occurred_at.date().isoformat()
        days[key] = days.get(key, 0) + 1
    active_dates = sorted(days)
    streak = 0
    cursor = date.today()
    active_set = set(active_dates)
    while cursor.isoformat() in active_set:
        streak += 1
        cursor -= timedelta(days=1)
    if streak == 0 and (date.today() - timedelta(days=1)).isoformat() in active_set:
        cursor = date.today() - timedelta(days=1)
        while cursor.isoformat() in active_set:
            streak += 1
            cursor -= timedelta(days=1)
    return jsonify({"days": [{"date": k, "count": v} for k, v in days.items()],
                    "current_streak": streak, "active_days": len(days)})

@api.get("/admin/analytics/summary")
@permission_required("analytics.view")
def admin_analytics_summary():
    today = date.today()
    start = today - timedelta(days=29)
    rows = db.session.query(func.date(LearningActivity.occurred_at),
        func.count(LearningActivity.id),
        func.coalesce(func.sum(LearningActivity.duration_seconds), 0)
    ).filter(LearningActivity.occurred_at >= datetime.combine(start, datetime.min.time())
    ).group_by(func.date(LearningActivity.occurred_at)).all()
    daily = {str(d): {"activities": int(c), "seconds": int(s or 0)} for d,c,s in rows}
    kinds = db.session.query(LearningActivity.activity_type, func.count(LearningActivity.id)).group_by(LearningActivity.activity_type).all()
    return jsonify({"daily": [{"date": (start + timedelta(days=i)).isoformat(),
        "activities": daily.get((start + timedelta(days=i)).isoformat(), {}).get("activities", 0),
        "seconds": daily.get((start + timedelta(days=i)).isoformat(), {}).get("seconds", 0)} for i in range(30)],
        "activity_types": [{"type": k, "count": int(c)} for k,c in kinds]})

@api.get("/admin/audit-trail")
@permission_required("audit.view")
def admin_audit_trail():
    rows = AuditLog.query.order_by(AuditLog.created_at.desc()).limit(200).all()
    return jsonify({"logs": [{"id": x.id, "actor_user_id": x.actor_user_id,
        "action": x.action, "target_user_id": x.target_user_id,
        "created_at": x.created_at.isoformat()} for x in rows]})

@api.patch("/admin/students/<int:user_id>")
@permission_required("students.manage")
def admin_update_student(user_id):
    actor = current_user()
    target = User.query.get_or_404(user_id)
    if target.role.name != "student":
        return jsonify({"error": "Target is not a student account"}), 400
    data = request.get_json(silent=True) or {}
    name = (data.get("full_name") or target.full_name).strip()
    if not name or len(name) > 120:
        return jsonify({"error": "Enter a valid student name"}), 400
    target.full_name = name
    log_action(actor, "student_updated", target)
    db.session.commit()
    return jsonify({"message": "Student updated", "student": target.public_dict()})

@api.get("/admin/report.csv")
@permission_required("reports.export")
def admin_report_csv():
    import csv, io
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["Student ID", "Name", "Email", "Status", "Created At", "Activity Count", "Learning Seconds"])
    students = User.query.join(Role).filter(Role.name == "student").order_by(User.full_name).all()
    for student in students:
        count = LearningActivity.query.filter_by(user_id=student.id).count()
        seconds = db.session.query(func.coalesce(func.sum(LearningActivity.duration_seconds),0)).filter_by(user_id=student.id).scalar()
        writer.writerow([student.id, student.full_name, student.email,
            "Active" if student.is_active else "Inactive", student.created_at.isoformat(), count, int(seconds or 0)])
    from flask import Response
    return Response(output.getvalue(), mimetype="text/csv",
        headers={"Content-Disposition": "attachment; filename=varklearn_student_report.csv"})

@api.get("/student/prediction")
@permission_required("assessment.own")
def student_prediction_history():
    user = current_user()
    rows = VarkPrediction.query.filter_by(user_id=user.id).order_by(VarkPrediction.created_at.desc()).limit(20).all()
    return jsonify({"predictions": [{"id": r.id, "predicted_preference": r.predicted_preference,
        "model_version": r.model_version, "probabilities": r.probabilities,
        "created_at": r.created_at.isoformat()} for r in rows]})

@api.post("/student/predict")
@permission_required("assessment.own")
def student_predict():
    """Run the research multi-label VARK model for the signed-in student."""
    import os
    import joblib
    import pandas as pd

    artifact = os.path.join(current_app.root_path, "model", "vark_best_multilabel_pipeline.joblib")
    if not os.path.isfile(artifact):
        return jsonify({"error": "The VARK research model is not installed. Contact the platform administrator."}), 503

    data = request.get_json(silent=True) or {}
    features = data.get("features")
    feature_names = [f"vle{i}" for i in range(1, 10)]
    if not isinstance(features, dict) or set(features.keys()) != set(feature_names):
        return jsonify({"error": "Provide exactly nine weekly interaction counts: vle1 through vle9."}), 400

    clean_features = {}
    for name in feature_names:
        value = features.get(name)
        if isinstance(value, bool) or not isinstance(value, (int, float)):
            return jsonify({"error": f"{name} must be a non-negative whole number."}), 400
        if int(value) != value or value < 0 or value > 1000000:
            return jsonify({"error": f"{name} must be a whole number between 0 and 1,000,000."}), 400
        clean_features[name] = int(value)

    try:
        # Cache the artifact on the Flask app instance; do not reload it on every request.
        pipeline = current_app.extensions.get("vark_research_pipeline")
        if pipeline is None:
            pipeline = joblib.load(artifact)
            current_app.extensions["vark_research_pipeline"] = pipeline

        frame = pd.DataFrame([{name: clean_features[name] for name in feature_names}], columns=feature_names)
        raw_output = pipeline.predict(frame)[0]
        target_names = ["Visual", "Aural", "Read/Write", "Kinesthetic"]
        outputs = {name: bool(int(value)) for name, value in zip(target_names, raw_output)}
        selected = [name for name, is_selected in outputs.items() if is_selected]
        prediction_label = ", ".join(selected) if selected else "No VARK indicator selected"

        user = current_user()
        row = VarkPrediction(
            user_id=user.id,
            predicted_preference=prediction_label,
            model_version="SVM-multilabel-phase4-v1",
            # This legacy JSON column stores binary model outputs, not probabilities.
            probabilities={"outputs": outputs, "selected": selected},
        )
        db.session.add(row)
        log_action(user, "vark_prediction_created", user, {
            "prediction_id_pending": True,
            "model_version": "SVM-multilabel-phase4-v1",
            "selected_labels": selected,
        })
        db.session.commit()
        return jsonify({
            "prediction_id": row.id,
            "prediction": prediction_label,
            "selected": selected,
            "outputs": outputs,
            "model_version": row.model_version,
            "created_at": row.created_at.isoformat(),
            "notice": "Experimental model output based on weekly online interaction counts; not a questionnaire result or diagnosis.",
        }), 201
    except Exception:
        db.session.rollback()
        current_app.logger.exception("VARK prediction failed")
        return jsonify({"error": "Prediction could not be generated. Check the installed model and its dependencies."}), 500

@api.post("/admin/students")
@permission_required("students.manage")
def admin_create_student():
    actor = current_user()
    data = request.get_json(silent=True) or {}
    name = (data.get("full_name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    if not name or not email or len(password) < 8:
        return jsonify({"error": "Name, email and a password of at least 8 characters are required"}), 400
    if User.query.filter(func.lower(User.email) == email).first():
        return jsonify({"error": "Email already exists"}), 409
    role = Role.query.filter_by(name="student").first()
    student = User(full_name=name, email=email,
        password_hash=bcrypt.generate_password_hash(password).decode("utf-8"), role_id=role.id)
    db.session.add(student); db.session.flush()
    log_action(actor, "student_account_created", student)
    db.session.commit()
    return jsonify({"message": "Student account created", "student": student.public_dict()}), 201

@api.patch("/profile/password")
@permission_required("profile.own")
def update_profile_password():
    user = current_user()
    data = request.get_json(silent=True) or {}
    current_password = data.get("current_password") or ""
    new_password = data.get("new_password") or ""
    if not bcrypt.check_password_hash(user.password_hash, current_password):
        return jsonify({"error": "Current password is incorrect"}), 400
    if len(new_password) < 12:
        return jsonify({"error": "New password must contain at least 12 characters"}), 400
    user.password_hash = bcrypt.generate_password_hash(new_password).decode("utf-8")
    user.must_change_password = False
    log_action(user, "password_changed", user)
    db.session.commit()
    return jsonify({"message": "Password changed successfully."})
