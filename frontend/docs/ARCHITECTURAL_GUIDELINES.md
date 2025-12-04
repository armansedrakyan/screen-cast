# Enterprise-Grade `Next.js` Architecture Guidelines

> **Strict Rules for AI Code Generation**
> **Context:** Scalable, Feature-Based `Next.js` (`App Router`) Application.

---

## 1. Core Architectural Principles

We follow a `Feature-Driven Architecture` combined with the `Next.js App Router` patterns.
**Separation of Concerns:**
1.  `App Layer` (`app/`): Routing and Composition only. No complex logic. `Server Components` by default.
2.  `Features Layer` (`src/features/`): Self-contained business logic. Contains UI, API hooks, and specific state.
3.  `UI Layer` (`src/components/`): Dumb, reusable UI primitives (Buttons, Inputs) and compound layout components.
4.  `Lib/Core Layer` (`src/lib/`, `src/hooks/`): Global utilities, API clients, and generic hooks.

---

## 2. Directory Structure (Strict Layout)

Generate code following this tree exactly.

```text
`src/`
├── `app/`                              # NEXT.JS APP ROUTER (Routes)
│   ├── `(auth)/`                       # Route Groups (Auth Pages)
│   │   ├── `login/`
│   │   │   └── `page.tsx`
│   │   └── `register/`
│   │       └── `page.tsx`
│   ├── `(dashboard)/`                  # Protected App Routes
│   │   ├── `layout.tsx`                # Dashboard Shell (Sidebar/Header)
│   │   ├── `dashboard/`                # Main Overview (/dashboard)
│   │   │   └── `page.tsx`
│   │   └── `bots/`                     # Chatbot Management (/bots)
│   │       ├── `[botId]/`
│   │       │   └── `page.tsx`
│   │       └── `page.tsx`
│   ├── `api/`                          # Next.js Route Handlers
│   ├── `globals.css`
│   └── `layout.tsx`                    # Root Layout
│
├── `features/`                         # FEATURE MODULES (The Core Logic)
│   └── `[feature-name]/`               # e.g., `"chatbot-builder"`, `"knowledge-base"`
│       ├── `components/`               # Feature-specific UI
│       │   ├── `BotList.tsx`
│       │   └── `ConfigForm.tsx`
│       ├── `api/`                      # API Integration (`React Query` / `Fetch`)
│       │   ├── `use-get-bots.ts`
│       │   └── `use-create-bot.ts`
│       ├── `types/`                    # Feature-local types
│       └── `index.ts`                  # Public API of the feature
│
├── `components/`                       # SHARED UI (Design System)
│   ├── `ui/`                           # Atomic Components (`Shadcn UI` / `Tailwind`)
│   │   ├── `button.tsx`
│   │   ├── `input.tsx`
│   │   └── `toast.tsx`
│   └── `layout/`                       # Global Layouts
│       ├── `Header.tsx`
│       └── `Sidebar.tsx`
│
├── `lib/`                              # CORE UTILITIES
│   ├── `api-client.ts`                 # `Axios`/`Fetch Instance with Interceptors`
│   ├── `utils.ts`                      # `CN`/`Clsx` helpers
│   └── `auth.ts`                       # Auth Logic
│
├── `hooks/`                            # GLOBAL HOOKS
│   └── `use-media-query.ts`
│
└── `types/`                            # GLOBAL TYPES
    └── `api-response.ts`
```

## 3. Coding Standards

*   **Data Fetching:** Use `TanStack Query (React Query)` for client-side fetching. Use `Server Actions` or direct fetch in `RSC` for server-side.
*   **Styling:** `Tailwind CSS` with `clsx` / `tailwind-merge`.
*   **State Management:** `URL State (Query Params)` > `Local State (useState)` > `Global State (Zustand/Context)`.
*   **Components:**
    *   Keep `page.tsx` clean. It should primarily fetch data (if `RSC`) and render a `Feature component`.
    *   Colocate styles and logic close to where they are used.
