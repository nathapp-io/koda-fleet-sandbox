import { describe, expect, test } from 'bun:test'
import { add } from '../src/math'
import { clearSumLine, formatSumLine } from '../src/sum-card'

describe('formatSumLine', () => {
  test('AC-1: formats 7 + 5 using the sum', () => {
    expect(formatSumLine(7, 5)).toBe('7 + 5 = 12')
  })

  test('AC-1: delegates arithmetic for varied operands to add', () => {
    expect(formatSumLine(19, -4)).toBe(`19 + -4 = ${add(19, -4)}`)
  })
})

describe('clearSumLine', () => {
  test('AC-2: returns an empty line without changing its input', () => {
    const line = '7 + 5 = 12'
    expect(clearSumLine(line)).toBe('')
    expect(line).toBe('7 + 5 = 12')
    expect(clearSumLine()).toBe('')
  })
})

describe('sum card page', () => {
  test('AC-3: renders and clears the result while retaining its controls', async () => {
    const html = await Bun.file('demo/sum-card.html').text()
    expect(html).not.toContain('data-mock-id')
    expect(html).not.toContain('mock-data')
    expect(html).toContain('<main class="card">')
    expect(html).toContain('<output class="result" aria-live="polite">')
    expect(html).toContain('<button type="button">Clear</button>')

    const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1]
    expect(script).toBeDefined()
    const result = { textContent: '' }
    let click = () => {}
    const button = { addEventListener: (_event: string, callback: () => void) => { click = callback } }
    const document = { querySelector: (selector: string) => selector === '.result' ? result : button }
    new Function('document', script as string)(document)
    expect(result.textContent).toBe('7 + 5 = 12')
    click()
    expect(result.textContent).toBe('')
    expect(html).toContain('<main class="card">')
    expect(html).toContain('<button type="button">Clear</button>')
  })
})
