UI impact: changes

# SPEC: Add standalone add-result demo page

## Summary
Add a standalone demo page in this repository showing the addition result in a compact one-line banner with a Copy button. Follow `.nax/features/mocklive1224/mocks/result-banner.html` as the visual reference.

## Motivation
The repository has no add demo page. A small local page makes `add()` results easy to view and copy.

## Design

### Integration
`src/math.ts` provides `add(a: number, b: number): number`. Add `src/banner.ts` with named exports:
- `formatBanner(a: number, b: number): string` returns `<a> + <b> = <sum>` using `add()` from `src/math.ts`.
- `copyResult(text: string, clipboard: { writeText(text: string): Promise<void> }): Promise<void>` delegates the text to the provided clipboard's `writeText` method.

Add `demo/index.html` as a static page following the mock layout, showing the banner line and a Copy button.

## Stories

### US-001 — Add banner helpers and standalone demo page
Implement the banner helpers and static demo page in this repository. Follow `.nax/features/mocklive1224/mocks/result-banner.html` for the page layout.

- **Context Files:** `src/math.ts`
- **Creates:** `src/banner.ts`
- **Creates:** `demo/index.html`

## Acceptance Criteria

- **US-001** [unit] A Bun unit test verifies `formatBanner(12, 8)` returns `12 + 8 = 20`.
- **US-001** [unit] A Bun unit test verifies `copyResult('12 + 8 = 20', fakeClipboard)` passes that exact text to the fake clipboard's `writeText` method.
- **US-001** [unit] A Bun unit test verifies `copyResult` returns a promise that resolves when the fake clipboard's `writeText` promise resolves.
- **US-001** [unit] `demo/index.html` displays the formatted addition result and includes a Copy button that uses the clipboard helper.

### Seams
None. The page and helpers are delivered together in US-001.

## Out of Scope
- Changes to the behavior or signature of `add()`.
- Additional calculator operations or demo features.
- DOM test libraries; acceptance coverage uses Bun unit tests with a fake clipboard.
