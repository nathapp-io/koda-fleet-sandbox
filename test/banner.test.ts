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

    expect(html).toContain('id="result"')
    expect(html).toContain('data-mock-id="copy-button">Copy</button>')
    const script = html.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1]
    expect(script).toBeDefined()
    const helperImport = /import\s*\{\s*formatBanner,\s*copyResult\s*\}\s*from\s*['"]\.\/banner\.js['"];?/
    expect(script).toMatch(helperImport)

    const resultElement = { textContent: '' }
    const listeners = new Map<string, () => void>()
    const copyButton = {
      addEventListener: (event: string, handler: () => void) => {
        listeners.set(event, handler)
      },
    }
    const documentStub = {
      querySelector: (selector: string) => {
        if (selector === '#result') return resultElement
        if (selector === '[data-mock-id="copy-button"]') return copyButton
        throw new Error(`Unexpected selector: ${selector}`)
      },
    }
    const copiedTexts: string[] = []
    const clipboard = {
      writeText: async (text: string): Promise<void> => {
        copiedTexts.push(text)
      },
    }
    const copyCalls: Array<[string, typeof clipboard]> = []
    const copyHelper = (text: string, target: typeof clipboard): Promise<void> => {
      copyCalls.push([text, target])
      return copyBrowserResult(text, target)
    }

    // Inject the imported browser helpers and browser globals without a DOM library.
    const runScript = new Function(
      'document', 'navigator', 'formatBanner', 'copyResult',
      script!.replace(helperImport, ''),
    )
    runScript(documentStub, { clipboard }, formatBrowserBanner, copyHelper)

    expect(resultElement.textContent).toBe('12 + 8 = 20')
    expect(copyCalls).toEqual([])
    expect(copiedTexts).toEqual([])
    const click = listeners.get('click')
    expect(click).toBeDefined()
    click!()
    await Promise.resolve()
    expect(copyCalls).toHaveLength(1)
    expect(copyCalls[0][0]).toBe('12 + 8 = 20')
    expect(copyCalls[0][1]).toBe(clipboard)
    expect(copiedTexts).toEqual(['12 + 8 = 20'])
  })
})
