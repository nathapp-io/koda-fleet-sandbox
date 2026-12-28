import { describe, expect, test } from 'bun:test'
import {
  add,
  clamp,
  cubeOf,
  halfOf,
  isMultipleOf,
  isNegative,
  lastDigit,
  min2,
  negate,
  sign,
  sumOf,
} from '../src/math'

describe('add', () => {
  test('adds two numbers', () => {
    expect(add(2, 3)).toBe(5)
  })
})

describe('negate', () => {
  test('AC1: negate(5) returns -5', () => {
    expect(negate(5)).toBe(-5)
  })

  test('AC2: negate(-3) returns 3', () => {
    expect(negate(-3)).toBe(3)
  })

  test('AC3: negate(0) returns canonical positive zero', () => {
    expect(Object.is(negate(0), 0)).toBe(true)
  })

  test('AC5: negate(0.5) returns -0.5', () => {
    expect(negate(0.5)).toBe(-0.5)
  })
})

describe('min2', () => {
  test('N-AC1: min2(3, 7) returns 3', () => {
    expect(min2(3, 7)).toBe(3)
  })

  test('N-AC2: min2(7, 3) returns 3', () => {
    expect(min2(7, 3)).toBe(3)
  })

  test('N-AC3: min2(-2, -5) returns -5', () => {
    expect(min2(-2, -5)).toBe(-5)
  })

  test('N-AC4: returns NaN when either argument is NaN', () => {
    expect(Number.isNaN(min2(NaN, 1))).toBe(true)
    expect(Number.isNaN(min2(1, NaN))).toBe(true)
  })

  test('N-AC5: returns negative zero for either zero ordering', () => {
    expect(Object.is(min2(0, -0), -0)).toBe(true)
    expect(Object.is(min2(-0, 0), -0)).toBe(true)
  })

  test('N-AC6: is callable as a named export with two numbers', () => {
    const callable: (a: number, b: number) => number = min2
    expect(callable(2, 1)).toBe(1)
  })

  test('N-AC7: existing add and negate results are unchanged', () => {
    expect(add(2, 3)).toBe(5)
    expect(negate(5)).toBe(-5)
  })
})

describe('cubeOf', () => {
  test('AC1: cubeOf(3) returns 27', () => {
    expect(cubeOf(3)).toBe(27)
  })

  test('AC2: cubeOf(-2) returns -8', () => {
    expect(cubeOf(-2)).toBe(-8)
  })

  test('AC3: cubeOf(0) returns 0', () => {
    expect(cubeOf(0)).toBe(0)
    expect(Object.is(cubeOf(0), 0)).toBe(true)
  })

  test('AC4: is callable as a named export with a number signature', () => {
    const callable: (n: number) => number = cubeOf
    expect(callable(2)).toBe(8)
  })
})

describe('isNegative', () => {
  test('AC1: isNegative(-1) returns true', () => {
    expect(isNegative(-1)).toBe(true)
  })

  test('AC2: isNegative(3) returns false', () => {
    expect(isNegative(3)).toBe(false)
  })

  test('AC3: isNegative(-0.5) returns true', () => {
    expect(isNegative(-0.5)).toBe(true)
  })

  test('AC4: isNegative(0) returns false', () => {
    expect(isNegative(0)).toBe(false)
  })

  test('AC5: isNegative(-0) returns false', () => {
    expect(isNegative(-0)).toBe(false)
  })

  test('AC6: isNegative(NaN) returns false', () => {
    expect(isNegative(NaN)).toBe(false)
  })

  test('AC7: is callable as a named export with a number signature', () => {
    const callable: (n: number) => boolean = isNegative
    expect(callable(-2)).toBe(true)
  })
})

describe('halfOf', () => {
  test('AC1: halfOf(8) returns 4 for an even number', () => {
    expect(halfOf(8)).toBe(4)
  })

  test('AC2: halfOf(3) returns 1.5 for an odd number', () => {
    expect(halfOf(3)).toBe(1.5)
  })

  test('AC3: halfOf(0) returns canonical positive zero', () => {
    expect(halfOf(0)).toBe(0)
    expect(Object.is(halfOf(0), 0)).toBe(true)
  })

  test('AC4: halfOf(-9) returns -4.5 for a negative odd number', () => {
    expect(halfOf(-9)).toBe(-4.5)
  })

  test('AC5: is callable as a named export with a number signature', () => {
    const callable: (n: number) => number = halfOf
    expect(callable(6)).toBe(3)
  })
})

describe('lastDigit', () => {
  test('AC1: lastDigit(0) returns 0', () => {
    expect(lastDigit(0)).toBe(0)
    expect(Object.is(lastDigit(0), 0)).toBe(true)
  })

  test('AC2: lastDigit(17) returns 7', () => {
    expect(lastDigit(17)).toBe(7)
  })

  test('AC3: lastDigit(-17) returns 7, never negative', () => {
    expect(lastDigit(-17)).toBe(7)
  })

  test('AC4: lastDigit(1.5) throws the exact RangeError', () => {
    expect(() => lastDigit(1.5)).toThrow(RangeError)
    expect(() => lastDigit(1.5)).toThrow(
      new RangeError('lastDigit: integers only'),
    )
  })

  test('AC5: lastDigit(-9) and lastDigit(9) return the same digit', () => {
    expect(lastDigit(-9)).toBe(9)
    expect(lastDigit(9)).toBe(9)
  })

  test('AC6: lastDigit(-0) returns canonical positive zero', () => {
    expect(Object.is(lastDigit(-0), 0)).toBe(true)
  })

  test('AC7: non-integers NaN and Infinity also throw the exact RangeError', () => {
    expect(() => lastDigit(NaN)).toThrow(
      new RangeError('lastDigit: integers only'),
    )
    expect(() => lastDigit(Infinity)).toThrow(
      new RangeError('lastDigit: integers only'),
    )
  })

  test('AC8: is callable as a named export with a number signature', () => {
    const callable: (n: number) => number = lastDigit
    expect(callable(42)).toBe(2)
  })
})

describe('isMultipleOf', () => {
  test('AC1: isMultipleOf(12, 3) returns true for a multiple', () => {
    expect(isMultipleOf(12, 3)).toBe(true)
  })

  test('AC2: isMultipleOf(12, 5) returns false for a non-multiple', () => {
    expect(isMultipleOf(12, 5)).toBe(false)
  })

  test('AC3: isMultipleOf(-12, 3) returns true for a negative multiple', () => {
    expect(isMultipleOf(-12, 3)).toBe(true)
  })

  test('AC4: isMultipleOf(12, 0) returns false when d is 0', () => {
    expect(isMultipleOf(12, 0)).toBe(false)
  })

  test('AC5: isMultipleOf(0, 0) returns false when both are 0', () => {
    expect(isMultipleOf(0, 0)).toBe(false)
  })

  test('AC6: isMultipleOf(0, 5) returns true for zero with a non-zero divisor', () => {
    expect(isMultipleOf(0, 5)).toBe(true)
  })

  test('AC7: a negative divisor behaves like its positive counterpart', () => {
    expect(isMultipleOf(12, -3)).toBe(true)
    expect(isMultipleOf(12, -5)).toBe(false)
  })

  test('AC8: is callable as a named export with a two-number signature', () => {
    const callable: (n: number, d: number) => boolean = isMultipleOf
    expect(callable(10, 2)).toBe(true)
  })
})

describe('sumOf', () => {
  test('AC1: sumOf([]) returns canonical positive zero for an empty list', () => {
    expect(sumOf([])).toBe(0)
    expect(Object.is(sumOf([]), 0)).toBe(true)
  })

  test('AC2: sumOf([5]) returns 5 for one number', () => {
    expect(sumOf([5])).toBe(5)
  })

  test('AC3: sumOf([1, 2, 3]) returns 6 for three numbers', () => {
    expect(sumOf([1, 2, 3])).toBe(6)
  })

  test('AC4: accepts a readonly array and leaves it untouched', () => {
    const numbers: readonly number[] = Object.freeze([1, -2, 4])
    expect(sumOf(numbers)).toBe(3)
    expect(numbers).toEqual([1, -2, 4])
  })

  test('AC5: summing negative numbers keeps the sign', () => {
    expect(sumOf([-1, -2, -3])).toBe(-6)
  })

  test('AC6: is callable as a named export with a readonly-number-array signature', () => {
    const callable: (numbers: readonly number[]) => number = sumOf
    expect(callable([2, 3])).toBe(5)
  })
})

describe('clamp', () => {
  test('N-AC1: returns x when it is within the bounds', () => {
    expect(clamp(5, 0, 10)).toBe(5)
  })

  test('N-AC2: returns the nearest bound when x is out of range', () => {
    expect(clamp(-1, 0, 10)).toBe(0)
    expect(clamp(11, 0, 10)).toBe(10)
  })

  test('N-AC3: reversed bounds throw the exact RangeError', () => {
    expect(() => clamp(1, 10, 0)).toThrow(RangeError)
    expect(() => clamp(1, 10, 0)).toThrow(
      new RangeError('clamp: lo must be <= hi'),
    )
  })

  test('N-AC4: returns NaN when any argument is NaN', () => {
    expect(Number.isNaN(clamp(NaN, 0, 1))).toBe(true)
    expect(Number.isNaN(clamp(0, NaN, 1))).toBe(true)
    expect(Number.isNaN(clamp(0, 0, NaN))).toBe(true)
  })
})

describe('sign', () => {
  test('N-AC1: sign(5) returns 1', () => {
    expect(sign(5)).toBe(1)
  })

  test('N-AC2: sign(-3) returns -1', () => {
    expect(sign(-3)).toBe(-1)
  })

  test('N-AC3: both zero inputs return canonical positive zero', () => {
    expect(Object.is(sign(0), 0)).toBe(true)
    expect(Object.is(sign(-0), 0)).toBe(true)
  })

  test('N-AC4: sign(NaN) returns NaN', () => {
    expect(Number.isNaN(sign(NaN))).toBe(true)
  })

  test('N-AC5: is callable as a named export with a number signature', () => {
    const callable: (x: number) => number = sign
    expect(callable(5)).toBe(1)
  })

  test('N-AC6: existing exports remain unchanged', () => {
    expect(add(2, 3)).toBe(5)
    expect(negate(5)).toBe(-5)
    expect(Object.is(negate(0), 0)).toBe(true)
    expect(min2(3, 7)).toBe(3)
  })
})
