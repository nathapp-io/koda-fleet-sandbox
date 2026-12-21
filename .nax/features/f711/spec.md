# SPEC: Square function

## Summary
Add a pure `square(n: number): number` function under `src/` that returns `n * n`.

## Motivation
A square operation is missing from this calculator-style TypeScript library.

## Design
Add a named export in `src/`, following the existing small, pure function conventions. Add one unit test in `test/`.

## Stories

### US-001: Add square function

**Context Files:** `src/` and `test/` conventions

**Creates:** one source module under `src/` and its corresponding test under `test/`

## Acceptance Criteria

- **US-001** [unit] Importing `square` from its source module and calling `square(4)` returns `16`.
- **US-001** [unit] Calling `square(-3)` returns `9`.

## Out of Scope
- No other calculator operations or changes are included.
