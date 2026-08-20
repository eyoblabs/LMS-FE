# AGENTS.md — LMS Frontend + Backend

## Project Overview

Full-stack learning management system for the Gubaye platform:
- **Frontend:** Next.js 15 (App Router), React 19, Tailwind CSS v4, Zustand stores, shadcn-style components
- **Backend:** Django 5 + DRF, PostgreSQL, Redis (prod), Meilisearch (search), LiveKit (live classes)
- **Palette:** shell bg `#f8f7f0`, ink `#292907`, gold `#D9A441`, forest greens `#30402C` / `#40572D` / `#556B3A`
- **Conventions:** camelCase in responses; Django parser auto-converts camelCase request bodies; all proxy routes forward `res.data` wholesale

## Running Checks

Before submitting any change, run from the frontend root:

```
npx tsc --noEmit          # type-check
npx eslint <changed files>  # lint
```

From the backend root:

```
python -m py_compile <changed files>
```

## Skills (Intent → Skill Mapping)

Skills are auto-discovered from `~/.agents/skills/`. Map user intent to skills automatically:

| Intent | Skill |
|--------|-------|
| Feature / new UI component | `spec-driven-development` → `frontend-ui-engineering` → `test-driven-development` |
| Planning / task breakdown | `planning-and-task-breakdown` |
| Bug / failure / unexpected behavior | `debugging-and-error-recovery` |
| Code review | `code-review-and-quality` |
| Refactoring / simplification | `code-simplification` |
| API or interface design | `api-and-interface-design` |
| Frontend UI work | `frontend-ui-engineering` |
| Performance issue | `performance-optimization` |
| Security concern | `security-and-hardening` |
| Shipping / deployment | `shipping-and-launch` |
| Git workflow | `git-workflow-and-versioning` |

## Lifecycle (Implicit Workflow)

```
DEFINE  → spec-driven-development
PLAN    → planning-and-task-breakdown
BUILD   → incremental-implementation + test-driven-development
VERIFY  → debugging-and-error-recovery
REVIEW  → code-review-and-quality
SHIP    → shipping-and-launch
```

## Rules

1. **Always check for a skill first** — if a task matches a skill, invoke it before implementing
2. **Never partially apply a skill** — follow the full workflow
3. **Run tsc + eslint before marking any frontend task done**
4. **Run py_compile before marking any backend task done**
5. **Never commit secrets or API keys** — check `.env` is gitignored
6. **Prefer editing existing files** over creating new ones
7. **Follow existing code style** — camelCase for JS/TS, snake_case for Python
8. **LSP errors must be zero** before finishing — type-check and lint are mandatory exit criteria
