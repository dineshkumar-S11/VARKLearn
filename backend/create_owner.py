import getpass
from app import create_app, db, bcrypt
from app.models import User, Role
from app.routes import seed_roles

app = create_app()

def main():
    with app.app_context():
        db.create_all()
        seed_roles()
        if User.query.join(Role).filter(Role.name == "platform_owner").first():
            print("A Platform Owner already exists. Initial setup is locked.")
            return
        print("\\n=== VARKLearn Initial Platform Owner Setup ===")
        name = input("Full name: ").strip()
        email = input("Email: ").strip().lower()
        password = getpass.getpass("Password (minimum 14 characters): ")
        confirm = getpass.getpass("Confirm password: ")
        if not name or not email or len(password) < 14 or password != confirm:
            print("Invalid details or passwords do not match. No account created.")
            return
        if User.query.filter_by(email=email).first():
            print("That email is already registered.")
            return
        role = Role.query.filter_by(name="platform_owner").first()
        user = User(full_name=name, email=email,
                    password_hash=bcrypt.generate_password_hash(password).decode("utf-8"),
                    role_id=role.id)
        db.session.add(user)
        db.session.commit()
        print(f"Platform Owner created for {email}. You can now sign in at /login.")

if __name__ == "__main__":
    main()
