# Agent git & deploy rules (read before touching this repo)

Repo: `https://github.com/c-matere/alberka-motors.git` — branch `main`.
The live site is built on the deploy machine and uploaded to the VPS; nginx there
serves `/home/ec2-user/alberka-motors/dist`. `dist/` is **generated**, never edit it.

This file exists because a previous run used `git reset` to `origin/main`, threw away
five local commits, merged mixed source, then built and deployed the wrong hero.

---

## 0. Do this, in order (no shortcuts)

```bash
git status -sb                 # stop if dirty: commit or stash first
git fetch origin
git log --oneline --graph HEAD...origin/main
```

- **Only behind, no local commits:** `git merge --ff-only origin/main`.
- **Both sides moved:** `git merge --no-rebase --no-ff origin/main`, resolve by hand,
  run the section 5 checks, then commit the merge.
- **Push rejected:** `git fetch origin && git merge origin/main`, then push again.
  Never force. Never reset.

Banned in one line: `git reset --hard`, `git reset origin/main`, `git push --force`,
`git checkout --ours/--theirs src/`, `git merge -X ours/theirs`, squashing the hero work.

---

## 1. Non-negotiable rules

1. **Never run `git reset --hard`, `git reset origin/main`, or `git checkout -B` on a
   branch that contains commits or uncommitted work.** Resetting is how work gets lost.
2. **Never `git push --force` / `--force-with-lease` to `main`.** If a push is rejected,
   merge `origin/main` into your work; do not overwrite it.
3. **Never resolve `src/` conflicts with `-X ours`, `-X theirs`, `checkout --ours`,
   or `checkout --theirs`.** That silently drops one side (this is what produced the
   "mixed" hero). Resolve file by file.
4. **Do not deploy from a dirty or unverified tree.** Deploy only after the checks in
   section 5, from a build produced by that exact tree.
5. **Never copy a `dist/` folder from another machine or another branch.** Build locally.
6. **Do not run git/build as root.** If files are root-owned:
   `sudo chown -R ec2-user:ec2-user .git src public dist`.

---

## 2. Before you sync anything

```bash
git status -sb
git log --oneline -5
git stash list
```

- Uncommitted work? Commit it (`git add -A && git commit -m "wip: ..."`) or stash it.
- Commit every piece of finished work **before** pulling or merging.
- If you are behind only (no local commits):
  ```bash
  git fetch origin
  git switch main
  git pull --ff-only origin main
  ```
  `--ff-only` refuses to create a surprise merge and refuses to discard anything.

## 3. If local and remote have both moved (diverged)

Do **not** reset. Merge and keep both histories:

```bash
git fetch origin
git switch main
git log --oneline --graph HEAD...origin/main   # see both sides
git diff --stat HEAD origin/main               # what actually differs
git merge --no-rebase --no-ff origin/main      # keep a real merge commit
```

- Resolve conflicts by reading both sides. For the director hero the intended version is
  listed in section 4; a merge must not remove it.
- After resolving: `npx tsc --noEmit` and `npm run build` must pass **before** committing.
- If a merge went wrong, recover — don't reset:
  ```bash
  git merge --abort           # only if you just want to retry the merge
  git reflog                  # find the pre-merge commit
  git branch rescue <sha>     # park any commit you think you lost
  ```

## 4. What the approved hero must contain

After any merge/pull, these markers must still be present (grep them):

```bash
grep -n "grid-area: roles"        src/components/ui/elias-author-hero.tsx
grep -n "grid-area: portrait"     src/components/ui/elias-author-hero.tsx
grep -n "display: contents"       src/components/ui/elias-author-hero.tsx   # intro dissolves on mobile
grep -n "Hurricane"               src/components/ui/elias-author-hero.tsx
grep -n "Hurricane"               src/components/DirectorSection.tsx        # warm-regards signature
```

Expected behaviour (do not "simplify" these away):
- Clean **white** hero canvas (no red gradient, vignette, grid or grain).
- Desktop: portrait bleeds from the bottom-left, name + copy in the right column.
- Mobile/tablet: name → roles → description → **portrait stage panel** → CTA button.
- Name and warm-regards signature use the **Hurricane** font.
- CTA arrow points down and bobs gently.

If a merge loses any of the above, fix the source; do not deploy.

## 5. Deploy gate (mandatory)

```bash
git status -sb                 # must be clean, expected commit at HEAD
npx tsc --noEmit
npm run build                  # regenerates dist/
```

Then confirm the build output hash and that the tree is the one you inspected:

```bash
ls -1 dist/assets/index-*.js   # the file the build just printed
grep -o 'assets/index-[^"]*' dist/index.html
grep -c "grid-area: roles" dist/assets/index-*.js   # must be >= 1
```

Only now run the deploy (from the Windows deploy machine):

```bash
python scripts/deploy_site.py
```

## 6. Verify what is actually live

```bash
curl -s https://alberka.co.ke/ | grep -o 'assets/index-[^"]*'
curl -s https://alberka.co.ke/assets/index-<hash>.js | grep -c "grid-area: roles"
```

- The HTML hash must equal the hash printed by `npm run build`.
- The served bundle must contain the markers from section 4.
- If the HTML still points at an old hash, the Cloudflare purge/deploy did not complete.

## 7. Merging on GitHub (UI / PRs)

- Work on a branch, open a PR into `main`, and let CI/typecheck run.
- Merge with **"Create a merge commit"**. Do **not** squash or rebase a branch that
  carries deploy-relevant history; squashing has already hidden which hero was shipped.
- Resolve conflicts **locally** and push the resolved branch. Avoid the GitHub web
  conflict editor for `src/components/ui/elias-author-hero.tsx` — it is a large file
  and the editor easily drops one side.
- After the GitHub merge, the deploy machine must do:
  ```bash
  git switch main
  git pull --ff-only origin main
  ```
  then repeat section 5. Never reset the deploy clone to `origin/main`.
- Repository settings to enable (ask the repo owner):
  - Protect `main`: require a pull request, block force pushes, block deletions.
  - Do not let agents push directly to `main` if a PR flow is required.

## 8. If you think commits were lost

`git reflog` is the safety net. Every commit in this repo's history is still
recoverable that way. Park it on a branch (`git branch rescue <sha>`) and merge that
branch — never "fix" history by resetting to the remote.
