import { useEffect, useRef, useState } from 'react'
import {
  Search,
  Heart,
  X,
  Clock3,
  ExternalLink,
  Calculator,
} from 'lucide-react'
import { foods, groups, labels, type Food, theme } from './data'
import { Mascot } from './Mascot'

function Catalog({
  pick,
  favs,
}: {
  pick: (i: number) => void
  favs: number[]
}) {
  const [query, search] = useState(''),
    [group, filter] = useState('Все')
  const clean = (s: string) => s.toLowerCase().replaceAll('ё', 'е').trim()
  const list = foods
    .map((f, i) => ({ ...f, i }))
    .filter(
      (f) =>
        (group === 'Все' ||
          (group === 'Избранное' ? favs.includes(f.id) : group === f.group)) &&
        clean([f.name, ...f.tags].join(' ')).includes(clean(query)),
    )
  return (
    <>
      <div className="filters">
        <label>
          <Search size={20} />
          <input
            autoComplete="off"
            type="search"
            value={query}
            onChange={(e) => search(e.target.value)}
            placeholder="Продукт или нутриент"
            aria-label="Поиск по названию или нутриенту"
          />
        </label>
        <div className="groups">
          {['Все', 'Избранное', ...groups].map((g) => (
            <button
              key={g}
              aria-pressed={group === g}
              onClick={() => filter(g)}
            >
              {g === 'Избранное' && <Heart size={15} />}
              {g}
            </button>
          ))}
        </div>
      </div>
      <div className="list">
        {list.map((f) => (
          <button key={f.id} onClick={() => pick(f.i)}>
            <span className="number">{f.i + 1}</span>
            <span className={'thumb ' + theme(f)}>
              <Mascot id={f.id} mini />
            </span>
            <strong>{f.name}</strong>
            {favs.includes(f.id) && <Heart size={17} fill="#ff826b" />}
          </button>
        ))}
        {!list.length && (
          <p>
            {group === 'Избранное' && !favs.length
              ? 'Нажми на сердечко рядом с рецептами, чтобы сохранить продукт здесь.'
              : 'Ничего не нашлось. Попробуй другое название или категорию.'}
          </p>
        )}
      </div>
    </>
  )
}
const fmt = (n: number) =>
  n.toLocaleString('ru-RU', { maximumFractionDigits: 2 })
const domains: Record<string, string> = {
  'ods.od.nih.gov': 'NIH · справочник по витаминам и минералам',
  'nutritionsource.hsph.harvard.edu': 'Гарвард · The Nutrition Source',
  'www.matvaretabellen.no': 'Таблица состава продуктов Норвегии',
  'medlineplus.gov': 'MedlinePlus · медицинская энциклопедия',
  'www.foodsafety.gov': 'FoodSafety.gov · приготовление',
  'www.heart.org': 'Американская кардиологическая ассоциация',
}
function Rating({ food: f }: { food: Food }) {
  return (
    <div className="rating">
      <p>
        Мы выбрали 100 продуктов из разных пищевых групп и сравнили, какую долю
        дневной нормы 17 пищевых веществ даёт одна порция. Чем выше средняя
        доля, тем выше место.
      </p>
      <div className="score">
        <strong>
          {f.name} · {f.grams} г
        </strong>
        <b>{fmt(f.score)}%</b>
      </div>
      <details>
        <summary>
          <Calculator size={19} />
          Расчёт для порции
        </summary>
        <p>
          Вариант из базы USDA — {f.raw}. Для каждого вещества показан процент
          дневной нормы по маркировке FDA.
        </p>
        <table>
          <tbody>
            {labels.map((l, i) => (
              <tr key={l}>
                <td>{l}</td>
                <td>
                  {f.parts[i] === null ? 'Нет данных' : fmt(f.parts[i]) + '%'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          В расчёте каждое значение ограничили 100%, пропуски приняли за ноль,
          сумму разделили на 17. Округление применили после сортировки.
        </p>
      </details>
      <p>
        Порции выбраны редакцией для сравнения. Например, для зелени берём 10–50
        г, для орехов 30 г, для рыбы 100 г. Изменение порции или способа
        приготовления может сдвинуть продукт в списке.
      </p>
      <p>
        Это авторский рейтинг пищевой ценности. Он не учитывает все полезные
        жиры и растительные соединения, усвоение веществ и индивидуальные
        потребности. Для здоровья важен разнообразный рацион.
      </p>
      <h3>Источники для карточки</h3>
      {f.sources.map((link, i) => (
        <a key={link} href={link} target="_blank" rel="noreferrer">
          {i === 0
            ? 'USDA FoodData Central · состав'
            : domains[new URL(link).hostname] || new URL(link).hostname}
          {link.includes('ods.od.nih.gov')
            ? ' · ' + link.split('/')[4].split('-')[0]
            : ''}{' '}
          <ExternalLink size={16} />
        </a>
      ))}
      <h3>О рационе и расчёте</h3>
      <a
        href="https://www.who.int/ru/news-room/fact-sheets/detail/healthy-diet"
        target="_blank"
        rel="noreferrer"
      >
        ВОЗ · здоровое питание <ExternalLink size={16} />
      </a>
      <a
        href="https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/"
        target="_blank"
        rel="noreferrer"
      >
        Гарвард · тарелка здорового питания <ExternalLink size={16} />
      </a>
      <a
        href="https://www.fda.gov/food/nutrition-facts-label/daily-value-nutrition-and-supplement-facts-labels"
        target="_blank"
        rel="noreferrer"
      >
        FDA · дневные нормы <ExternalLink size={16} />
      </a>
    </div>
  )
}
export type Panel = 'catalog' | 'rating' | 'recipes'
export function Panels({
  panel,
  favs,
  food,
  pick,
  close,
}: {
  panel: Panel
  favs: number[]
  food: Food
  pick: (i: number) => void
  close: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <section>
        <div className="top">
          <h2 id="modal-title">
            {
              {
                catalog: 'Все продукты',
                recipes: 'Простые рецепты',
                rating: 'Как составлен рейтинг',
              }[panel]
            }
          </h2>
          <button className="circle" aria-label="Закрыть" onClick={close}>
            <X />
          </button>
        </div>
        <div className="inside">
          {panel === 'catalog' ? (
            <Catalog favs={favs} pick={pick} />
          ) : panel === 'rating' ? (
            <Rating food={food} />
          ) : (
            <>
              <div className="intro">
                <span className={'thumb ' + theme(food)}>
                  <Mascot mini id={food.id} />
                </span>
                {food.name}
              </div>
              {food.recipes.map((r) => (
                <article key={r.title}>
                  <div>
                    <h3>{r.title}</h3>
                    <span>
                      <Clock3 size={17} />
                      {r.minutes} мин
                    </span>
                  </div>
                  <ol>
                    {r.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </article>
              ))}
            </>
          )}
        </div>
      </section>
    </dialog>
  )
}
