// 1234 -> "1.2K subscribers", 2500000 -> "2.5M subscribers"
export function formatSubscribers(count: number): string {
  const compact = (value: number, suffix: string) =>
    `${value.toFixed(value >= 100 ? 0 : 1).replace(/\.0$/, '')}${suffix}`

  let text: string
  if (count >= 1_000_000) text = compact(count / 1_000_000, 'M')
  else if (count >= 1_000) text = compact(count / 1_000, 'K')
  else text = String(count)

  return `${text} subscriber${count === 1 ? '' : 's'}`
}
