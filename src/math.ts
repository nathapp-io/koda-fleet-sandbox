export function add(a: number, b: number): number {
  return a + b
}

export function negate(n: number): number {
  if (n === 0) return 0
  return -n
}

export function min2(a: number, b: number): number {
  return Math.min(a, b)
}

export function sign(x: number): number {
  if (Number.isNaN(x)) return NaN
  if (x > 0) return 1
  if (x < 0) return -1
  return 0
}

export function cubeOf(n: number): number {
  return n * n * n
}

export function isNegative(n: number): boolean {
  return n < 0
}

export function halfOf(n: number): number {
  return n / 2
}

export function lastDigit(n: number): number {
  if (!Number.isInteger(n)) throw new RangeError('lastDigit: integers only')
  return Math.abs(n % 10)
}

export function isMultipleOf(n: number, d: number): boolean {
  if (d === 0) return false
  return n % d === 0
}

export function sumOf(numbers: readonly number[]): number {
  let total = 0
  for (const n of numbers) total += n
  return total
}

export function clamp(x: number, lo: number, hi: number): number {
  if (Number.isNaN(x) || Number.isNaN(lo) || Number.isNaN(hi)) return NaN
  if (lo > hi) throw new RangeError('clamp: lo must be <= hi')
  if (x < lo) return lo
  if (x > hi) return hi
  return x
}
