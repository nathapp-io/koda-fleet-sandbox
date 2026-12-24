UI impact: changes

# SPEC: Add demo result banner

## Summary
Show the `add()` demo result as a compact one-line banner with the two inputs, their sum, and a Copy button. Use the published mock `.nax/features/mocklive1224/mocks/result-banner.html` as the visual reference.

## Motivation
The add demo needs a quick, readable result and a convenient way to copy it.

## Design

### Integration
The repository currently provides `add(a: number, b: number): number` in `src/math.ts`. Present its inputs and returned sum in the demo UI; preserve the existing math behavior. The mock uses invented sample data (12 + 8 = 20).

## Stories

### US-001 — Show and copy the addition result
Deliver the result banner shown in `.nax/features/mocklive1224/mocks/result-banner.html`.

- **Context Files:** `src/math.ts`
- **Creates:** demo page/banner UI as needed

## Acceptance Criteria

- **US-001** [unit] The banner presents the two values supplied to `add()` and the resulting sum on one line.
- **US-001** [unit] Activating Copy copies the displayed addition result to the clipboard.

### Seams
None. The banner is a UI presentation of the existing `add()` function, with no separate producer/consumer story.

## Out of Scope
- Changes to the behavior or signature of `add()`.
- Additional calculator operations or demo features.
