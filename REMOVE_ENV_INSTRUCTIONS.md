This branch prepares the repository to stop tracking the .env file.

What I changed:
- Added `.gitignore` with `.env` to prevent future commits from adding `.env`.
- Added `.env.example` as a template for local environment variables.

Next steps (required to stop tracking `.env` in the working tree):
1. Merge this branch into the default branch (e.g., `main`).
2. On your local clones, run:
   git rm --cached .env
   git add .gitignore
   git commit -m "Stop tracking .env and add .gitignore"
   git push origin <branch>

If you want to also remove `.env` from the entire Git history (purge sensitive data), tell me and I can run a history-rewrite (this is destructive and requires a forced push and all collaborators to re-clone). Rotate any secrets in `.env` immediately.
