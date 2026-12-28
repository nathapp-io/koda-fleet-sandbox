# Plan: small helpers, merged by koda

Small steps, in this order. One step per phase, never two in one. Keep the style of `src/math.ts`: pure named exports,
no new dependency, tests in `test/math.test.ts`.

## 1. `cubeOf(n)`

`cubeOf(n: number): number`, `n * n * n`. Test a positive number, a negative number and zero.

## 2. `isNegative(n)`

`isNegative(n: number): boolean`: true for numbers below zero, false for zero, negative zero and `NaN`. Test these cases.

## 3. `halfOf(n)`

`halfOf(n: number): number`, `n / 2`. Test an even number, an odd number and zero.

## 4. `lastDigit(n)`

`lastDigit(n: number): number`: the last decimal digit of an integer, never negative. An argument that is not an integer
throws a `RangeError` with the message `lastDigit: integers only`. Test 0, 17, -17 and 1.5.

## 5. `isMultipleOf(n, d)`

`isMultipleOf(n: number, d: number): boolean`, for integers. False when `d` is 0. Test a multiple, a number that is no
multiple, a negative number and `d` = 0.

## 6. `sumOf(numbers)`

`sumOf(numbers: readonly number[]): number`, 0 for an empty list. Test an empty list, one number and three numbers.

## Done

The plan is complete when all six steps are built and tested. A phase that only fixes findings does not start a step.
