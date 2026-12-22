import first from './first.json'
import second from './second.json'
import third from './third.json'
import nutrients from './nutrients.json'

export const labels = [
  'Белок',
  'Клетчатка',
  'Кальций',
  'Железо',
  'Магний',
  'Калий',
  'Цинк',
  'Витамин A',
  'Витамин E',
  'Витамин D',
  'Витамин C',
  'Витамин B1',
  'Витамин B2',
  'Витамин B6',
  'Витамин B12',
  'Витамин K',
  'Фолаты',
]
export const foods = [...first, ...second, ...third]
  .map((item) => {
    const { grams, fdc, values, raw } = nutrients.data[item.id - 1]
    const parts = values.map((v, i) =>
      v === null ? null : (v * grams) / nutrients.daily[i],
    )
    const score =
      parts.reduce<number>((s, n) => s + Math.min(n ?? 0, 100), 0) /
      labels.length
    const sources = [
      `https://fdc.nal.usda.gov/food-details/${fdc}/nutrients`,
      ...item.sources.filter((x) => !x.includes('fdc.nal.usda.gov')),
    ]
    return { ...item, grams, score, parts, sources, raw }
  })
  .sort((a, b) => b.score - a.score)
export type Food = (typeof foods)[number]
export const groups = Array.from(new Set(foods.map((f) => f.group)))
export function theme(f: Food) {
  if (
    [1, 4, 10, 20, 28, 33, 38, 46, 49, 53, 54, 68, 82, 85, 88, 94, 98].includes(
      f.id,
    )
  )
    return 'mint'
  if ([2, 10, 12, 17, 31, 37, 41, 59, 60, 72, 74, 84, 86, 96].includes(f.id))
    return 'lilac'
  if (
    [
      3, 5, 7, 13, 19, 23, 26, 29, 34, 40, 51, 55, 61, 65, 70, 77, 81, 89, 95,
    ].includes(f.id)
  )
    return 'peach'
  if (f.group === 'Рыба и морепродукты' || f.id % 3 === 0) return 'sky'
  return f.id % 2 ? 'butter' : 'pink'
}
