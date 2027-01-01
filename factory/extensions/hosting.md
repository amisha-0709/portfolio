---
name: Where it runs
does: is what people use, so a mistake here reaches them
kind: service
---
# Where it runs

- **The site:** https://amisha-0709.vercel.app on Vercel. A push to `main` puts a change there by itself. There is no build step.
- **Not served:** `.vercelignore` keeps the agents' files and the check off the site.
- **See that it works:** `node tests/site.test.cjs https://amisha-0709.vercel.app/`, then open it and press "Enter with sound" to hear the real songs.
- **Go back:** `git revert <commit>` on a branch, then merge that to `main`. For a merge commit, add `-m 1`.

Putting something live is for Amisha. The project holds no keys.
