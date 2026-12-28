# Phase 1 — merge-check

Plan: `docs/mission-plan-5.md`, step 1 of 6.

## What changed

- `src/math.ts`: added `export function cubeOf(n: number): number { return n * n * n }`,
  placed above `clamp` to keep the file's existing order style. Pure, no new dependency.
- `test/math.test.ts`: imported `cubeOf` and added a `describe('cubeOf')` block with four tests:
  - positive: `cubeOf(3)` is `27`
  - negative: `cubeOf(-2)` is `-8`
  - zero: `cubeOf(0)` is `0`, and `Object.is(cubeOf(0), 0)` (canonical positive zero)
  - signature: assignable to `(n: number) => number` and callable as a named export
- `docs/mission/merge-check/phase-1.md` (this file) and `docs/mission/merge-check/ledger.md` (new).

## Evidence

Dependencies were installed first (`bun install`: `@types/bun@1.4.2`, `typescript@5.9.3`).

Baseline before the change:

```
bun test  -> 22 pass, 0 fail, 33 expect() calls
bun run typecheck -> clean (exit 0)
```

After the change:

```
bun test  -> 26 pass, 0 fail, 38 expect() calls (1 file)
bun run typecheck -> clean (exit 0)
```

No existing test was modified, skipped or removed; the four new tests are additive.

## Decisions

- Kept `cubeOf` in `src/math.ts` next to the other numeric helpers rather than in a new module,
  as the plan asks for the style of `src/math.ts` and tests in `test/math.test.ts`.
- Used `n * n * n` literally, as specified by the plan. This propagates `NaN`, `Infinity` and the
  sign of `-0` through normal IEEE arithmetic; the plan only asks for positive, negative and zero,
  so no extra input guarding (e.g. `Math.pow`) was added.
- The ledger did not exist yet, so phase 1 creates it with a short header and one line per phase.
- Documentation of the mission lives under `docs/mission/merge-check/`; nothing under `.github/`
  or `.nax/` was touched.

## What I could not verify

- No CI run: the workflows in `.github/workflows/` (which must not be changed) were not executed
  here; only the local `bun test` and `bun run typecheck` commands from `package.json`.
- The plan's other five steps (`isNegative`, `halfOf`, `lastDigit`, `isMultipleOf`, `sumOf`) are
  intentionally not started — one step per phase.
- No merge with `main` was exercised in this phase; `mission/merge-check` and `main` are at the
  same commit, so there is nothing to merge yet.

## Open findings

None. No questions for a person came up in this phase.
