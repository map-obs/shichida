# Admin Portal — Reusable Template

A production-ready React admin portal template with authentication, role management, and two CRUD patterns you can copy when building new features.

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React 19 + TypeScript + Next.js (App Router) |
| Routing | Next.js App Router (`next/navigation`, `next/link`) |
| UI | shadcn/ui + Tailwind CSS v4 |
| Data fetching | TanStack React Query v5 |
| Tables | TanStack React Table v8 |
| Forms | React Hook Form + Zod |
| HTTP client | Axios |
| Icons | Lucide React |
| Notifications | Sonner (toast) |

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Set environment variable
cp .env.example .env
# Edit .env → set NEXT_PUBLIC_API_URL=https://your-api.com

# 3. Run dev server
npm run dev
```

**.env**
```
NEXT_PUBLIC_API_URL=https://your-api.com
```

---

## Folder Structure

```
src/
├── api/
│   ├── client.ts          # Two Axios instances: authClient (public) + apiClient (Bearer token + auto-refresh)
│   ├── crud.ts            # Generic CrudService class — reuse for standard endpoints
│   └── types.ts           # ApiResponse<T>, PaginatedApiResponse<T>
│
├── components/
│   ├── ui/                # shadcn/ui base components (Button, Dialog, Input, Table, …)
│   ├── DataTable.tsx      # Reusable TanStack Table wrapper
│   ├── DataPagination.tsx # Page / limit controls
│   ├── SearchBar.tsx      # Debounced search input
│   └── ConfirmDialog.tsx  # "Are you sure?" dialog for delete actions
│
├── feature/
│   │
│   ├── authentication/    # ── AUTH (keep as-is) ─────────────────────────
│   │   ├── components/    # LoginForm, ForgotPasswordForm, OtpForm, ResetPasswordForm
│   │   ├── hooks/         # useLogin, useForgotPassword, useOtpVerification, useResetPassword
│   │   ├── pages/         # LoginPage, ForgotPasswordPage, OtpVerificationPage, ResetPasswordPage
│   │   ├── services/      # auth.service.ts  →  POST /auth/login, /auth/refresh
│   │   └── pages/         # Rendered by src/app/auth/login/*/page.tsx
│   │
│   ├── admin/             # ── ADMIN MANAGEMENT (keep as-is) ────────────
│   ├── roles/             # ── ROLE MANAGEMENT (keep as-is) — also the page-based CRUD reference
│   ├── admin-logs/        # ── USER ACTIVITY LOGS (keep as-is) ──────────
│   ├── audit-logs/        # ── AUDIT LOGS (keep as-is) ──────────────────
│   ├── profile/           # ── PROFILE (keep as-is) ─────────────────────
│   ├── settings/          # ── SETTINGS (keep as-is) ────────────────────
│   │
│   ├── categories/        # ── EXAMPLE: Modal / Popup CRUD ──────────────
│   │   ├── components/
│   │   │   ├── CategoryFormDialog.tsx   # Single dialog for both Create + Edit
│   │   │   └── CategoryTable.tsx        # Table with Edit / Delete inline actions
│   │   ├── hooks/
│   │   │   └── useCategories.ts         # useGetCategories, useCreateCategory, useUpdateCategory, useDeleteCategory
│   │   ├── services/
│   │   │   └── category.service.ts      # getAllCategories, createCategory, updateCategory, deleteCategory
│   │   ├── page/
│   │   │   └── CategoryList.tsx         # Single page — manages dialog open state
│   │   └── types.ts                     # Category interface + Zod schema
│   │
│   └── (roles/ above is the page-based reference — List → Create / Detail / Edit pages)
│
├── layout/
│   ├── AppSidebar.tsx     # Collapsible sidebar
│   ├── AppHeader.tsx      # Page title + action slot
│   └── sidebar/
│       ├── SidebarNav.tsx # Collapsible nav sections with search
│       └── nav-items.ts   # ← Add your feature's nav entry here
│
├── hooks/                 # Global hooks
└── lib/                   # Utility functions (cn, formatters, use-search-params compat hook)

src/app/                   # ← Next.js App Router — routes live here
├── layout.tsx             # Root layout + Providers
├── (app)/layout.tsx       # Auth guard + sidebar shell (protected routes)
├── (app)/<path>/page.tsx  # "use client" wrappers rendering feature pages
└── auth/login/            # Public auth pages
```

---

## Authentication Flow

```
POST /auth/login   →   { accessToken, refreshToken }  →  stored in localStorage
POST /auth/refresh       →   new accessToken               →  auto-called on 401
```

All requests through `apiClient` automatically attach `Authorization: Bearer <accessToken>` and silently refresh the token on expiry.

### cURL

```bash
# Login
curl -X POST https://your-api.com/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"secret"}'

# Refresh token
curl -X POST https://your-api.com/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{"refreshToken":"<refresh_token>"}'
```

---

## API Response Shapes

Every endpoint is expected to return one of these two shapes:

```ts
// Single item
{ data: T, message?: string, status?: number }

// Paginated list
{
  data: T[],
  meta: { total: number, page: number, limit: number, totalPages: number },
  message?: string
}
```

---

## CRUD Pattern A — Modal / Popup (Categories)

Use this pattern when your resource is simple (1–3 fields) and you don't need a dedicated detail page.

**Route:** `GET /videos/categories` → single list page, dialogs open inline.

**File layout:**
```
feature/categories/
├── page/CategoryList.tsx        ← manages dialog state (open/close)
├── components/
│   ├── CategoryFormDialog.tsx   ← shared Create + Edit dialog
│   └── CategoryTable.tsx        ← table with Edit/Delete buttons
├── hooks/useCategories.ts
├── services/category.service.ts
└── types.ts
```

Route: `src/app/(app)/videos/categories/page.tsx` (`"use client"` wrapper → `CategoryList`)

### cURL

```bash
BASE="https://your-api.com"
TOKEN="<your_access_token>"

# List (paginated + search)
curl "$BASE/content/categories?page=1&limit=10&search=action" \
  -H "Authorization: Bearer $TOKEN"

# Create
curl -X POST "$BASE/content/categories" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Action"}'

# Update
curl -X PATCH "$BASE/content/categories/123" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Action & Adventure"}'

# Delete
curl -X DELETE "$BASE/content/categories/123" \
  -H "Authorization: Bearer $TOKEN"
```

---

## CRUD Pattern B — Page-based (Roles)

Use this pattern when your resource has many fields, a rich detail view, or extra actions (publish, approve, etc.).

**Routes:**
```
/roles           → RoleList
/roles/create    → CreateRolePage
/roles/:id       → RoleDetailPage
/roles/:id/edit  → UpdateRolePage
```

**File layout:**
```
feature/roles/
├── page/
│   ├── RoleList.tsx         ← table + navigate to create/detail (also shows isAuthorized usage)
│   ├── CreateRolePage.tsx   ← uses RoleForm, navigates back on success
│   ├── UpdateRolePage.tsx   ← fetches by id, prefills RoleForm
│   └── RoleDetailPage.tsx   ← read-only view + Edit button
├── components/
│   ├── RoleForm.tsx         ← shared form for Create + Edit
│   └── RoleTable.tsx
├── hooks/useRoles.ts
├── services/role.service.ts
└── types.ts
```

Routes: `src/app/(app)/roles/page.tsx`, `roles/create/page.tsx`, `roles/[id]/page.tsx`, `roles/[id]/edit/page.tsx`

---

## How to Add a New Feature

**With Claude Code:** run `/new-feature <name>` — it asks the questions below and generates every file. Use `/setup-project <name>` once when starting a new project from this template, and `/remove-feature <name>` to delete a feature cleanly.

**Manually:** choose a pattern based on complexity, then follow the steps below.

---

### Option A — Modal CRUD (copy from `categories`)

> Use when: simple resource, few fields, no dedicated detail page needed.

**Prompt you can give to an AI assistant:**

```
Create a new feature called "[YourFeature]" following the modal CRUD pattern
used in src/feature/categories/.

API endpoint base: /your-endpoint

Resource fields:
  - id: string
  - name: string
  - [add more fields here]

Steps to replicate:
1. src/feature/[your-feature]/types.ts
   - Define [YourFeature] interface
   - Define [YourFeature]FormSchema with Zod (same shape as categoryFormSchema)

2. src/feature/[your-feature]/services/[your-feature].service.ts
   - getAll[YourFeature](params) → GET /your-endpoint
   - get[YourFeature]ById(id)   → GET /your-endpoint/:id
   - create[YourFeature](data)  → POST /your-endpoint
   - update[YourFeature](id, data) → PATCH /your-endpoint/:id
   - delete[YourFeature](id)    → DELETE /your-endpoint/:id

3. src/feature/[your-feature]/hooks/use[YourFeature].ts
   - useGet[YourFeature]s(params) → useQuery wrapping getAll
   - useCreate[YourFeature]()     → useMutation + invalidate queryKey
   - useUpdate[YourFeature]()     → useMutation + invalidate queryKey
   - useDelete[YourFeature]()     → useMutation + invalidate queryKey

4. src/feature/[your-feature]/components/[YourFeature]FormDialog.tsx
   - Copy CategoryFormDialog.tsx, rename, update fields

5. src/feature/[your-feature]/components/[YourFeature]Table.tsx
   - Copy CategoryTable.tsx, rename, update columns

6. src/feature/[your-feature]/page/[YourFeature]List.tsx
   - Copy CategoryList.tsx, rename, wire up new hooks and components

7. src/app/(app)/your-section/[your-feature]s/page.tsx
   - "use client" wrapper: export default function Page() { return <[YourFeature]List /> }

8. src/layout/sidebar/nav-items.ts
   - Add { label: "[YourFeature]", path: "/your-path" } to the relevant section
```

---

### Option B — Page-based CRUD (copy from `roles`)

> Use when: complex resource, many fields, needs a detail page, or has extra actions (publish, approve, etc.).

**Prompt you can give to an AI assistant:**

```
Create a new feature called "[YourFeature]" following the page-based CRUD pattern
used in src/feature/roles/.

API endpoint base: /your-endpoint
Base route prefix: /your-section/[your-feature]s

Resource fields:
  - id: string
  - name: string
  - [add more fields here]

Steps to replicate:
1. src/feature/[your-feature]/types.ts
   - Define [YourFeature] interface
   - Define [YourFeature]FormSchema with Zod (same shape as roleFormSchema)

2. src/feature/[your-feature]/services/[your-feature].service.ts
   - getAll[YourFeature]s(params)    → GET /your-endpoint
   - get[YourFeature]ById(id)        → GET /your-endpoint/:id
   - create[YourFeature](data)       → POST /your-endpoint
   - update[YourFeature](id, data)   → PATCH /your-endpoint/:id
   - delete[YourFeature](id)         → DELETE /your-endpoint/:id

3. src/feature/[your-feature]/hooks/use[YourFeature]s.ts
   - useGet[YourFeature]s(params)    → useQuery
   - useGet[YourFeature]ById(id)     → useQuery
   - useCreate[YourFeature]()        → useMutation + invalidate + navigate
   - useUpdate[YourFeature]()        → useMutation + invalidate + navigate
   - useDelete[YourFeature]()        → useMutation + invalidate

4. src/feature/[your-feature]/components/[YourFeature]Form.tsx
   - Copy RoleForm.tsx, rename, update fields
   - Props: { defaultValues?, onSubmit, isPending, onCancel }

5. src/feature/[your-feature]/components/[YourFeature]Table.tsx
   - Copy RoleTable.tsx, rename, update columns

6. src/feature/[your-feature]/page/
   - [YourFeature]List.tsx    → copy RoleList.tsx
   - [YourFeature]Create.tsx  → copy CreateRolePage.tsx
   - [YourFeature]Edit.tsx    → copy UpdateRolePage.tsx
   - [YourFeature]Detail.tsx  → copy RoleDetailPage.tsx

7. src/app/(app)/your-section/[your-feature]s/
   - page.tsx (list), create/page.tsx, [id]/page.tsx (detail), [id]/edit/page.tsx
   - Each is a "use client" wrapper rendering the matching feature page

8. src/layout/sidebar/nav-items.ts
   - Add { label: "[YourFeature]s", path: "/your-section/[your-feature]s" }
```

---

## Shared Components Reference

| Component | Purpose |
|---|---|
| `<DataTable columns rows isLoading />` | Drop-in table with sorting |
| `<DataPagination page limit total />` | Page controls, reads/writes URL search params |
| `<SearchBar />` | Debounced input, writes `?search=` to URL |
| `<ConfirmDialog />` | Reusable delete confirmation dialog |
| `<AppHeader title>` | Page header with optional action button slot |

---

## Key Conventions

- **Query keys** — use `["resource-name", params]` so invalidation is scoped
- **Toast** — call `toast.success()` / `toast.error()` inside mutation `onSuccess` / `onError`
- **Navigation** — use `useRouter()` from `next/navigation`; `Link` from `next/link`; `useSearchParams` from `@/lib/use-search-params`; never `window.location`
- **Form validation** — define schema with Zod in `types.ts`, pass to `useForm({ resolver: zodResolver(schema) })`
- **Token** — never read `localStorage` in components; let `apiClient` handle it automatically
