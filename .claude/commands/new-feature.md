---
description: Generate a new admin portal feature — asks clarifying questions before writing any code
argument-hint: <feature-name> (e.g. "products", "reports", "subscriptions")
---

The user wants to generate a new feature module: **$ARGUMENTS**

**Do NOT write any code yet.**

Before asking, check whether `/postman_collection.json` exists at the project root. If it does, search it for this resource and pre-fill questions 2 and 3 from it (show what you found and ask the user to confirm instead of asking from scratch).

Also read `src/layout/sidebar/nav-items.ts` to get the **current** sidebar group labels for question 5.

Then ask all of the following questions in a single message:

---

Before I generate the **$ARGUMENTS** feature, I need a few details:

**1. Pattern — which type does this feature need?**

- `dialog` — actions happen in a popup/modal, user stays on the list page (use for simple resources: 1–5 fields, no detail page needed)
- `page` — actions navigate to separate pages: List → Create, Detail, Edit (use for complex resources: many fields, needs detail view)

**2. API endpoint** — what is the backend base URL for this resource?
e.g. `/api/v1/products`

**3. Fields** — list the fields this resource has, with their types.
e.g.

```
name: string (required)
price: number (required)
description: string (optional)
isActive: boolean
```

**4. Route path** — what URL path should this feature live at?
e.g. `/products` or `/catalog/products`

**5. Sidebar** — which sidebar group should this be added under?
Current groups: [list the group labels read from `nav-items.ts`] — or specify a new group name.

**6. Permissions** — should this feature be restricted by role permissions?

- `yes` — give the backend **module code** (e.g. `PRODUCT`). I'll hide the page without `READ`, and hide Create / Edit / Delete buttons without `CREATE` / `UPDATE` / `DELETE`
- `no` — visible to every logged-in admin

---

After the user answers all 6 questions, generate all files for the chosen pattern following the rules in `src/feature/CLAUDE.md`.

**If the user answered `yes` to question 6**, apply the **Permissions** section of `src/feature/CLAUDE.md`: call `isAuthorized(moduleCode, action)` at the top of the list page (and the Create / Edit / Detail pages for the page pattern), return `null` without `READ`, and pass `canUpdate` / `canDelete` into the Table to hide those buttons. Never guess the module code.

**Pattern A (dialog)** generates:

- `types.ts`, `services/[name].service.ts`, `hooks/use[Name]s.ts`
- `components/[Name]Table.tsx`, `components/[Name]FormDialog.tsx`
- `page/[Name]List.tsx`
- `src/app/(app)/<route-path>/page.tsx` — `"use client"` wrapper rendering `[Name]List` (1 route)

**Pattern B (page)** generates:

- `types.ts`, `services/[name].service.ts`, `hooks/use[Name]s.ts`
- `components/[Name]Table.tsx`, `components/[Name]Form.tsx`
- `page/[Name]List.tsx`, `page/[Name]Create.tsx`, `page/[Name]Detail.tsx`, `page/[Name]Edit.tsx`
- App Router pages under `src/app/(app)/<route-path>/` (4 routes): `page.tsx`, `create/page.tsx`, `[id]/page.tsx`, `[id]/edit/page.tsx` — each a `"use client"` wrapper. Dynamic segments use `useParams()` from `next/navigation` inside the feature pages.


After generating all files, remind the user to:
1. The App Router pages are already created under `src/app/(app)/` — verify they render
2. Add the nav item in `src/layout/sidebar/nav-items.ts`
