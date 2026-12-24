import { add } from './math'

export function formatSumLine(left: number, right: number): string {
  return `${left} + ${right} = ${add(left, right)}`
}

export function clearSumLine(line?: string): string {
  void line
  return ''
}
