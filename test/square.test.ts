import { describe, expect, test } from 'bun:test'
import { square } from '../src/square'

describe('square', () => {
  test('AC-1: square(4) returns 16', () => {
    expect(square(4)).toBe(16)
  })

  test('AC-2: square(-3) returns 9', () => {
    expect(square(-3)).toBe(9)
  })
})
