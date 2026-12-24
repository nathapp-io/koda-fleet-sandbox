export function formatBanner(a, b) {
  return `${a} + ${b} = ${a + b}`
}

export function copyResult(text, clipboard) {
  return clipboard.writeText(text)
}
