---
description: Remove a feature completely — folder, route registration, and sidebar entry — with no leftovers
argument-hint: <feature-name> (e.g. "categories", "products")
---

The user wants to remove the feature: **$ARGUMENTS**

**Do NOT delete or edit anything yet.** First find every reference, then confirm with the user.

---

## Step 1 — Refuse core features

If **$ARGUMENTS** is one of `authentication`, `admin`, `roles`, `admin-logs`, `audit-logs`, `profile`, `settings`, stop and warn the user: these are core template features that other code depends on (e.g. `profile` provides `isAuthorized`, `authentication` provides login). Only continue if the user explicitly confirms after the warning.

## Step 2 — Find everything

1. **Feature folder** — `src/feature/$ARGUMENTS/`. If it does not exist, list `src/feature/` and ask which one they meant.
2. **Route paths** — find the feature's pages under `src/app/(app)/` matching the feature (e.g. `src/app/(app)/<name>/page.tsx`, nested `create/`, `[id]/`, `[id]/edit/`). Note every URL path (needed to find the sidebar entry).
3. **App routes** — the `page.tsx` files under `src/app/(app)/` for this feature.
4. **Sidebar** — entries in `src/layout/sidebar/nav-items.ts` whose `path` matches the route paths.
5. **Imports from other features** — anything outside the folder that imports from it:
   ```bash
   grep -rn "@/feature/$ARGUMENTS\|feature/$ARGUMENTS/" src/ --exclude-dir=$ARGUMENTS
   ```
6. **Docs** — mentions in `CLAUDE.md`, `TEMPLATE.md`, `src/feature/CLAUDE.md`, and `.claude/commands/*.md` where the feature is used as a reference example.

## Step 3 — Confirm

Show the user a single list of what will be **deleted** and what will be **edited**, e.g.:

```
Delete:
  src/feature/categories/                    (7 files)
  src/app/(app)/videos/categories/page.tsx   (app route page)

Edit:
  src/layout/sidebar/nav-items.ts            remove "Categories" entry
  TEMPLATE.md                                update example reference
```

If step 2.5 found imports from other features, list them and stop: the user must decide how to replace them before anything is removed.

Wait for the user to confirm.

## Step 4 — Remove

1. Delete the feature's `page.tsx` files under `src/app/(app)/` (and remove now-empty directories).
2. Edit `src/layout/sidebar/nav-items.ts` — remove the entry. If its group now has no `children`, remove the whole group and its now-unused lucide icon import.
3. Delete the feature folder (`git rm -r` so the deletion is staged and easy to restore — note: `.git` may not exist in this project).
4. Update docs that used this feature as an example — point them at another existing feature of the same pattern instead of leaving dead references.

## Step 5 — Verify

Run and report the results honestly:

```bash
npm run typecheck
npm run lint
grep -rn "$ARGUMENTS" src/ .claude/ *.md
```

The grep should return nothing relevant. If typecheck or lint fail, fix the leftover reference and run again.

Tell the user the deletion is staged in git and can be restored with `git restore --staged --worktree <path>` until they commit.
