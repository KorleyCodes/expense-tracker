---
name: deploy
description: Deploy the app to staging by running all tests, building the production bundle, then pushing to the staging branch.
disable-model-invocation: true
---

# Deploy to staging

Staging is the `staging` branch on `origin`. Do the steps in order. If a step fails, stop, show the error and don't push. Don't fix the problem and carry on without asking.

## 1. Check the starting point

Run `git status -sb`.

- If there are uncommitted changes, stop. List them and ask whether to commit them first, because only committed work gets deployed.
- Note the current branch and commit (`git log -1 --oneline`).

## 2. Run all the tests

1. Run `npm run lint`.
2. If `package.json` has a `test` script, run the whole suite once with `CI=true npm test`, so it doesn't wait in watch mode.
3. If there is no `test` script, say plainly that the project has no tests and only lint was checked. Ask whether to deploy anyway, and wait for the answer. Never report that tests passed when none ran.

## 3. Build the production bundle

Run `npm run build`. It must finish without errors and create `dist/index.html`. The warning about chunks over 500 kB is fine.

`dist/` is ignored by git, so don't commit it. The build proves that the code being pushed works in production.

## 4. Push to staging

Check `git status -sb` again. If the steps above changed any tracked files, stop and ask.

Then run:

```bash
git push origin HEAD:staging
```

This creates the branch the first time. If the push is rejected, stop and explain why. Never force-push, and never push to `upstream` (the course author's repo).

## 5. Confirm and report

Run `git fetch origin`, then check that `git rev-parse HEAD` and `git rev-parse origin/staging` match.

Report the commit deployed, the result of the tests (or that there were none), lint and build, and whether staging matches. Pushing the branch only updates a website if a hosting service is connected to it, so don't claim that a site is live unless you checked it.
