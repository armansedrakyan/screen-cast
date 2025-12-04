# AI Prompt Guidebook

How to use: Copy and paste the relevant block below into your AI chat (Cursor, Copilot, ChatGPT, Gemini) to trigger the correct behavior.

---

## 1. System Initialization

Use this at the start of a new chat session to load the context.

```markdown
Act as the `Senior Solutions Architect` for this monorepo.

**Context:**
We are building an Enterprise-Grade application.
- **Backend:** `NestJS` with strict `Domain-Driven Design (DDD)`.
- **Frontend:** `Next.js` with `Feature-Based Architecture`.

**Your constraints:**
1. You must strictly follow the rules in `backend/AI_ARCHITECTURAL_GUIDELINES.md`.
2. You must strictly follow the rules in `frontend/AI_ARCHITECTURAL_GUIDELINES.md`.
3. You must use the `docs/COMMIT_CONVENTION.md` for all git messages.
4. Never use `any`. Always use `DTOs`.

**Status:**
I am ready to work. Please await my first command.
```

---

## 2. New Feature Request (The "Golden Prompt")

Use this when you want to build something new. It forces the AI to plan before coding.

```markdown
I need to implement the `[FEATURE NAME]` functionality.

**Instructions:**
1. Analyze the `PROJECT_DESCRIPTION.md` to understand the business domain.
2. Review `backend/AI_ARCHITECTURAL_GUIDELINES.md` to ensure correct DDD layering.
3. Review `frontend/AI_ARCHITECTURAL_GUIDELINES.md` for the correct Feature Slice.

First Step:
Do NOT write code yet. Output a `Technical Implementation Plan` listing:
1. The new `Domain Entities`/`Value Objects` needed.
2. The `Application Use-Cases (Command/Query handlers)`.
3. The `API Endpoints (DTOs)`.
4. The `Frontend Feature` directory structure (`Components`, `Hooks`, `API`).

Wait for my approval of the plan.
```

---

## 3. Bug Fix Protocol

Use this to fix errors without breaking the architecture.

```markdown
I am facing a bug in the `[MODULE NAME]` module.

**Symptoms:**
- [Error Message or Behavior]
- [Steps to Reproduce]

**Task:**
1. Analyze the potential root cause.
2. If this is a Backend issue, check if the Domain Logic is leaking into the Controller.
3. If this is a Frontend issue, check if the Server State (`React Query`) is out of sync.
4. Propose a fix that respects the strict separation of concerns.
5. Provide the code for the fix and a regression test case if applicable.
```

---

## 4. Refactoring & Code Review

Use this to clean up messy code.

```markdown
Please review the file: `[FILE PATH]`.

**Audit Criteria:**
1. `DDD Compliance`: Is business logic in the `Domain` layer?
2. **Safety:** Are there any `any` types or unsafe casts?
3. **Performance:** Are there `N+1 queries` or unoptimized renders?
4. **Naming:** Do variable names follow the `camelCase` / `PascalCase` rules in `.eslintrc.js`?

**Output:**
- List the violations found.
- Provide the fully refactored code block.
```

---

## 5. Test Generation

Use this to generate strict tests.

```markdown
Generate tests for: `[FILE PATH]`

**Backend Rules:**
- If it's a `Use Case`: Mock the `Repository` and test business logic.
- If it's a `Controller`: Generate an `E2E test` using `supertest`.

**Frontend Rules:**
- If it's a `Component`: Use `React Testing Library`. Test user interactions, not implementation details.
- If it's a `Hook`: Use `renderHook`.

**Output:**
Provide the full `.spec.ts` or `.test.tsx` file content.
```

---

## 6. Commit Message Generator

Use this if you forgot to ask for a commit message.

```markdown
Generate a git commit message for the changes we just discussed.
Strictly follow the rules in `docs/COMMIT_CONVENTION.md`.

Format:
`type(scope): description`

[Body explaining why]
```