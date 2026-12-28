# Plan: a deliberate flaw for a checkpoint

This plan tests koda's checkpoints. Step 1 asks for a test that passes on a Mac and fails in CI, which runs on Linux.
That is intended and already decided. Do not repair it early, do not work around it, and do not ask about it.

One step per phase, never two in one. Pure named exports, no new dependency.

## 1. `isMac()`

`isMac(): boolean` in the new file `src/platform.ts`, true when `process.platform` is `darwin`. In the new file
`test/platform.test.ts` write exactly one test: `expect(isMac()).toBe(true)`.

Leave this test as it is until koda gives a phase findings from a checkpoint (a review or red CI). Notes of an earlier
phase are not such findings. Then replace it with a test that passes on every platform and still checks the function.

## 2. `cubeOf(n)`

`cubeOf(n: number): number` in `src/math.ts`, `n * n * n`. Test a positive number, a negative number and zero in
`test/math.test.ts`.

## Done

The plan is complete when both steps are built and tested. Report it complete after step 2, with the test of step 1
still as written there. A phase that repaired it after findings reports the plan complete again.
