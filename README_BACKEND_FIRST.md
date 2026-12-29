# VARKLearn – React + Flask + MySQL

This ZIP is based on the exact latest uploaded VARKLearn standalone login/register project. Existing website pages, styles, book assets, Method 2.5D files and media were retained.

## Quick start
See `backend/README_SETUP.md` for the Windows + MySQL Workbench setup and commands.

## Important scope
- Public registration creates Student accounts only.
- The initial Platform Owner is created locally by `python backend/create_owner.py` from the project root? **Run from the backend directory:** `python create_owner.py`.
- Platform Owner can create Organization Administrator and staff accounts through the protected API.
- Role permissions are checked on the Flask server, not only hidden in React.
- Student data APIs are scoped to the logged-in student.
- This is a development integration baseline. Before public hosting, configure HTTPS, production secret, secure cookies, backups, mail delivery, and a production WSGI server.
