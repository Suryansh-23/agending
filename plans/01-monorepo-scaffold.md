# Phase 1 — Monorepo Scaffold

## Objective
Create the baseline workspace with web, worker, shared package, and Prisma.

## Tasks
1. Create root workspace files:
   - package.json (pnpm workspaces)
   - pnpm-workspace.yaml
   - tsconfig.base.json
2. Scaffold apps/web (Next.js App Router).
3. Scaffold apps/worker (Node/TS watcher).
4. Create packages/shared with index exports.
5. Add prisma/ with SQLite schema and generator.
6. Add .env.example with all runtime settings.

## Output structure
```
agending/
  apps/web/
  apps/worker/
  apps/agent/
  packages/shared/
  prisma/
  plans/
  package.json
  pnpm-workspace.yaml
  tsconfig.base.json
```

## Pseudocode (workspace)
```
root/package.json:
  workspaces: ["apps/*", "packages/*"]
  scripts:
    dev:web: pnpm --filter web dev
    dev:worker: pnpm --filter worker dev
    dev:agent: pnpm --filter agent dev

apps/web/package.json:
  next dev/build/start

apps/worker/package.json:
  tsx src/index.ts

apps/agent/package.json:
  tsx src/index.ts
```

## Risks + Mitigations
- Risk: Drift between web and worker dependencies.
  Mitigation: shared package + pinned versions in root.

## References
- tempo-apps AGENTS.md: use wagmi/viem; avoid tempo.ts in production logic.
