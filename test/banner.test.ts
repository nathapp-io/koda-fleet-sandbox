import { describe, expect, test } from 'bun:test'
import { readFile } from 'node:fs/promises'
import { copyResult, formatBanner } from '../src/banner'
import { copyResult as copyBrowserResult, formatBanner as formatBrowserBanner } from '../demo/banner.js'

describe('formatBanner', () => {
  test('AC-1: formats the addition result', () => {
    expect(formatBanner(12, 8)).toBe('12 + 8 = 20')
  })
})

describe('copyResult', () => {
  test('AC-2: passes the exact result text to the clipboard', async () => {
    let writtenText = ''
    const fakeClipboard = {
      writeText: async (text: string): Promise<void> => {
        writtenText = text
      },
    }

    await copyResult('12 + 8 = 20', fakeClipboard)

    expect(writtenText).toBe('12 + 8 = 20')
  })

  test('AC-3: resolves when the clipboard write promise resolves', async () => {
    let resolveWrite: (() => void) | undefined
    const writePromise = new Promise<void>((resolve) => {
      resolveWrite = resolve
    })
    const fakeClipboard = { writeText: (): Promise<void> => writePromise }
    let copyResolved = false

    const copyPromise = copyResult('12 + 8 = 20', fakeClipboard).then(() => {
      copyResolved = true
    })
    await Promise.resolve()
    expect(copyResolved).toBe(false)

    resolveWrite?.()
    await copyPromise
    expect(copyResolved).toBe(true)
  })
})

describe('demo page', () => {
  test('AC-4: serves the browser bundle generated from src/banner.ts', async () => {
    const served = await readFile(new URL('../demo/banner.js', import.meta.url), 'utf8')
    const built = await Bun.build({ entrypoints: ['./src/banner.ts'], target: 'browser', format: 'esm' })

    expect(built.success).toBe(true)
    expect(served).toBe(await built.outputs[0].text())
  })

  test('AC-4: displays the result and wires Copy to the clipboard helper', async () => {
    const html = await readFile(new URL('../demo/index.html', import.meta.url), 'utf8')

    expect(html).toContain('formatBanner(12, 8)')
    expect(html).toContain("import { formatBanner, copyResult } from './banner.js'")
    expect(html).toContain('navigator.clipboard')
    expect(html).toContain('copyResult(result, navigator.clipboard)')
    expect(html).toContain('data-mock-id="copy-button">Copy</button>')
    expect(formatBrowserBanner(12, 8)).toBe('12 + 8 = 20')

    let copiedText = ''
    await copyBrowserResult('12 + 8 = 20', {
      writeText: async (text: string): Promise<void> => {
        copiedText = text
      },
    })
    expect(copiedText).toBe('12 + 8 = 20')
  })
})
