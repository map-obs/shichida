# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start Next.js dev server (port 3000)
npm run build        # Next.js production build
npm run start        # Serve production build
npm run typecheck    # tsc --noEmit (no emit, just check)
npm run lint         # ESLint
npm run format       # Prettier (ts, tsx files)
```

## Architecture

Next.js **App Router** (`src/app/`). The app is client-rendered: every `page.tsx`/`layout.tsx` that uses hooks has `"use client"` and renders a feature component from `src/feature/`.

### Route Map

```
src/app/
├── layout.tsx                  # Root: <html>, globals.css, Providers
├── providers.tsx               # QueryClient + Theme + Tooltip + ErrorBoundary + Toaster
├── not-found.tsx               # 404 page
├── (app)/                      # Route group — protected area
│   ├── layout.tsx              # Auth guard (localStorage accessToken) + AppSidebar shell
│   ├── page.tsx                # "/" home
│   ├── contents/
│   │   └── categories/page.tsx # "/contents/categories"
│   ├── administration/
│   │   ├── admins/page.tsx     # "/administration/admins"
│   │   ├── roles/page.tsx      # "/administration/roles"
│   │   ├── roles/create/page.tsx
│   │   ├── roles/[id]/page.tsx
│   │   ├── roles/[id]/edit/page.tsx
│   │   ├── admin-logs/page.tsx # "/administration/admin-logs"
│   │   └── audit-logs/page.tsx # "/administration/audit-logs"
│   └── settings/
│       ├── smtp/page.tsx       # "/settings/smtp"
│       ├── terms/page.tsx      # "/settings/terms"
│       └── privacy/page.tsx    # "/settings/privacy"
└── auth/login/                 # Public auth area
    ├── layout.tsx              # AuthLayout (redirects to "/" if logged in)
    ├── page.tsx                # "/auth/login"
    ├── forget-password/page.tsx
    ├── otp-verification/page.tsx
    └── reset-password/page.tsx
```

`dynamic = "force-dynamic"` is set on the root layout — all routes render on demand (required for `localStorage` auth and `useSearchParams`).

### Feature-Based Modules

All business logic lives in `src/feature/`. Route-backed features are grouped under the sidebar parent (`src/feature/<group>/<name>/`, e.g. `feature/contents/categories`, `feature/administration/roles`). Shared/non-sidebar modules stay at `src/feature/<name>/` (e.g. `authentication`, `dashboard`, `profile`, `settings`). Each feature is self-contained:

```
feature/<group>/<name>/
├── types.ts               # TypeScript interfaces + Zod schemas
├── services/[name].service.ts   # Extends CrudService
├── hooks/use[Name]s.ts    # React Query hooks wrapping services
├── components/            # Table, Form, Dialog components
└── page/                  # Page-level components (rendered by src/app pages)
```

To add a route: create `src/app/(app)/<path>/page.tsx` (or `src/app/auth/login/...` for public pages) with `"use client"` that renders the feature page component. There are two patterns:

- **Dialog-based** (reference: `contents/categories`, `administration/admins`) — user stays on the list page; actions open a shadcn `Dialog`. 1 page.
- **Page-based** (reference: `administration/roles`) — actions navigate to separate pages via `useRouter()` from `next/navigation`. 4 pages: list, create, `[id]`, `[id]/edit`.

See `src/feature/CLAUDE.md` for the full file lists and code patterns for each.

### Navigation & Data APIs

- `useRouter`, `usePathname`, `useParams` — from `next/navigation`
- `Link` — from `next/link` (prop is `href`, not `to`)
- `useSearchParams` — from `@/lib/use-search-params` (compat hook returning `[params, setParams]` like react-router; `setParams` accepts `URLSearchParams` or an updater)
- There is no `location.state` — pass data between pages via `sessionStorage` (see auth OTP/reset flow)
- `localStorage` auth guards live in `src/app/(app)/layout.tsx` and `src/app/auth/login/layout.tsx`

### API Layer

Two Axios instances in `src/api/client.ts`:

- `authClient` — no auth header; for login and token refresh
- `apiClient` — auto-attaches `Bearer` token from `localStorage.getItem("accessToken")`; on 401, queues concurrent requests and calls `POST /auth/refresh` with `localStorage.getItem("refreshToken")`; on refresh failure, clears `localStorage` and redirects to `/auth/login`

All features extend `CrudService<T>` from `src/api/crud.ts`, which provides typed `getAll`, `getById`, `create`, `update`, `delete` using `apiClient`. Response shapes are `ApiResponse<T>` and `PaginatedApiResponse<T>` from `src/api/types.ts`.

### Key Wiring Points

| What                        | Where                                                                                                                         |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Add a route                 | `src/app/(app)/<path>/page.tsx` or `src/app/auth/login/<path>/page.tsx` — `"use client"` wrapper rendering the feature page   |
| Add sidebar nav entry       | `src/layout/sidebar/nav-items.ts`                                                                                             |
| Page header + action button | `AppHeader` action prop: `{ type: "button", label, onClick }`                                                                 |
| Shared table wrapper        | `src/components/DataTable.tsx` (TanStack Table v8)                                                                            |
| Delete confirmation         | `src/components/ConfirmDialog.tsx`                                                                                            |
| Debounced search            | `src/components/SearchBar.tsx`                                                                                                |
| Notifications               | `toast.success()` / `toast.error()` from `sonner`                                                                             |
| shadcn primitives           | `src/components/ui/` — never edit directly                                                                                    |
| Permission check            | `isAuthorized(moduleCode, action)` from `src/feature/profile/hooks/useProfile.ts` — see `src/feature/CLAUDE.md` → Permissions |

### Forms

Always use `react-hook-form` + `zodResolver`. Define the Zod schema and infer the form type in `types.ts`:

```ts
export const productSchema = z.object({ name: z.string().min(1) })
export type ProductFormValues = z.infer<typeof productSchema>
```

### Environment

```
NEXT_PUBLIC_API_URL=https://your-api.example.com
```

## Custom Slash Commands

`/setup-project <name>` — sets up a new project from this template: renames `package.json`, sets the display name and `NEXT_PUBLIC_API_URL`, clears the template login credentials, swaps logos, and optionally removes the example `categories` feature. See `.claude/commands/setup-project.md`.

`/new-feature <name>` — asks 6 clarifying questions (pattern, API endpoint, fields, route path, sidebar group, permissions) before generating any files. Pre-fills endpoint/fields from `postman_collection.json` when present. See `.claude/commands/new-feature.md`.

`/remove-feature <name>` — finds and removes a feature's folder, app route pages, and sidebar entry after confirming the list with the user. See `.claude/commands/remove-feature.md`.
