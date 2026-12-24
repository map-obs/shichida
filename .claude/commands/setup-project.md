---
description: Set up a new admin portal project from this template — rename, rebrand, configure the API, and optionally strip example features
argument-hint: <project-name> (e.g. "shop-admin", "clinic-portal")
---

The user is starting a new project from this template: **$ARGUMENTS**

**Do NOT change any files yet.** First, ask all of the following questions in a single message:

---

Before I set up **$ARGUMENTS**, I need a few details:

**1. Project name** — npm package name (kebab-case) for `package.json`.
Default: `$ARGUMENTS`

**2. Display name** — shown in the browser tab and the sidebar header.
e.g. `Shop Admin`, `Acme Co.Ltd`

**3. API URL** — backend base URL for `NEXT_PUBLIC_API_URL`.
e.g. `https://api.example.com`

**4. Logo** — do you have new logo files?

- `yes` — give me the file paths (I'll copy them to `public/logo.png` and `public/Logo.svg`)
- `no` — keep the current logos for now

**5. Example features** — what should I do with the example `categories` feature (dialog pattern reference)?

- `keep` — leave it as a reference
- `remove` — delete it with the `/remove-feature` steps (app route page, sidebar, folder)

**6. Postman collection** — do you have one for the backend?

- `yes` — give me the path; I'll copy it to `/postman_collection.json` so `/new-feature` can read endpoints from it
- `no` — skip

---

After the user answers, apply the changes below. Show each file you change.

### Step 1 — Project identity

| File                        | Change                                                                                                            |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `package.json`              | `"name"` → project name (Q1). Then run `npm install --package-lock-only` so `package-lock.json` gets the new name |
| `index.html`                | `<title>` → display name (Q2)                                                                                     |
| `src/layout/AppSidebar.tsx` | sidebar brand text (currently `OBS Co.Ltd`) → display name (Q2)                                                   |

### Step 2 — Environment

- Create `.env` with `NEXT_PUBLIC_API_URL=<Q3>` (it is gitignored — confirm with `git check-ignore .env`; if it is NOT ignored, add it to `.gitignore` first).
- Make sure `.env.example` exists with a placeholder value (`NEXT_PUBLIC_API_URL=https://your-api.example.com`). Never put real URLs or credentials in `.env.example`.

### Step 3 — Remove template credentials

`src/feature/authentication/components/LoginForm.tsx` pre-fills a real email and password in `defaultValues`. Replace them with empty strings:

```ts
defaultValues: {
  email: "",
  password: "",
},
```

and remove the commented-out duplicate block below it.

### Step 4 — Logo (if Q4 = yes)

Copy the given files to `public/logo.png` (sidebar, favicon, toasts) and `public/Logo.svg` (auth pages). Keep those exact filenames so no code changes are needed.

### Step 5 — Example features (if Q5 = remove)

Follow `.claude/commands/remove-feature.md` for `categories`. Afterwards, if the `Contents` sidebar group has no children left, remove the group from `src/layout/sidebar/nav-items.ts`.

Do NOT remove the core features: `authentication`, `admin`, `roles`, `admin-logs`, `audit-logs`, `profile`, `settings`.

### Step 6 — Postman (if Q6 = yes)

Copy the file to `/postman_collection.json`.

### Step 7 — Verify

Run and report the results honestly:

```bash
npm run typecheck
npm run lint
npm run build
```

If any fail, fix the cause (usually a leftover import) and run again.

### Finish

Tell the user:

1. What was changed (list of files)
2. To start building features with `/new-feature <name>`
