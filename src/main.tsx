import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { createRoot } from 'react-dom/client'
import {
  LayoutGrid,
  Heart,
  ChefHat,
  Trophy,
  BookOpen,
  ArrowUp,
  ArrowDown,
  Mouse,
  Leaf,
  Wheat,
  Sun,
  Droplet,
  Zap,
} from 'lucide-react'
import { Mascot } from './Mascot'
import { Land } from './Land'
import { foods, theme } from './data'
import { Panels, type Panel } from './Panels'
import './style.css'

function Tag({ name }: { name: string }) {
  const Icon =
    name === 'Клетчатка'
      ? Wheat
      : /омега|вода/i.test(name)
        ? Droplet
        : /витамин [CDС]/i.test(name)
          ? Sun
          : /белок|углеводы/i.test(name)
            ? Zap
            : Leaf
  return (
    <span>
      <Icon size={18} />
      {name}
    </span>
  )
}
function readFavs(): number[] {
  try {
    const a = JSON.parse(localStorage.getItem('eda-favs') ?? '[]')
    if (Array.isArray(a)) return a
  } catch {}
  return []
}
function App() {
  const [index, focusFood] = useState(0),
    [panel, open] = useState<Panel | null>(null),
    [favs, setFavs] = useState(readFavs)
  const track = useRef<HTMLDivElement>(null)
  const food = foods[index]
  function move(i: number) {
    const el = track.current!
    const n = Math.min(99, Math.max(0, i))
    const jump = Math.abs(n - Math.round(el.scrollTop / el.clientHeight)) > 1
    el.scrollTo({
      top: n * el.clientHeight,
      behavior:
        jump || matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
    })
    if (jump) focusFood(n)
  }
  function star(id: number) {
    const next = favs.includes(id)
      ? favs.filter((x) => x !== id)
      : [...favs, id]
    setFavs(next)
    try {
      localStorage.setItem('eda-favs', JSON.stringify(next))
    } catch {}
  }
  useEffect(() => {
    if (panel) return
    // Momentum may last longer than the animation. Re-arm only after
    // wheel events have stopped, even if the remaining deltas are tiny.
    const gestureGapMs = 200
    let lastEvent = -Infinity
    let distance = 0
    let advanced = false
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || !e.deltaY) return
      e.preventDefault()
      if (e.timeStamp - lastEvent > gestureGapMs) {
        distance = 0
        advanced = false
      }
      lastEvent = e.timeStamp
      if (advanced || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
      if (distance * e.deltaY < 0) distance = 0
      distance += e.deltaY * (e.deltaMode === 0 ? 1 : 36)
      if (Math.abs(distance) < 28) return
      advanced = true
      const el = track.current!
      move(Math.round(el.scrollTop / el.clientHeight) + Math.sign(distance))
    }
    window.addEventListener('wheel', wheel, { passive: false })
    return () => window.removeEventListener('wheel', wheel)
  }, [panel])
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (panel || e.altKey || e.ctrlKey || e.metaKey) return
      const dest: Record<string, number> = {
        ArrowDown: index + 1,
        PageDown: index + 1,
        ArrowUp: index - 1,
        PageUp: index - 1,
        Home: 0,
        End: 99,
      }
      if (e.key in dest) {
        e.preventDefault()
        move(dest[e.key])
      }
    }
    function resize() {
      track.current!.scrollTop = track.current!.clientHeight * index
    }
    window.addEventListener('keydown', keys)
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('keydown', keys)
      window.removeEventListener('resize', resize)
    }
  }, [index, panel])
  const saved = favs.includes(food.id)
  return (
    <div className={'app ' + theme(food)}>
      <Land />
      <header>
        <button
          className="brand"
          onClick={() => move(0)}
          aria-label="Еда говорит, к началу"
        >
          <img src={import.meta.env.BASE_URL + 'tomato.svg'} alt="" />
          Еда говорит
        </button>
        <nav>
          <button
            className="catalog"
            onClick={() => open('catalog')}
            aria-label="Все продукты"
          >
            <LayoutGrid /> <span>Все продукты</span>
          </button>
        </nav>
      </header>
      <main
        ref={track}
        aria-label="Рейтинг продуктов"
        onScroll={(e) => {
          const el = e.currentTarget
          focusFood(
            Math.min(
              99,
              Math.max(0, Math.round(el.scrollTop / el.clientHeight)),
            ),
          )
        }}
      >
        {foods.map((f, i) => {
          const longest = Math.max(...f.name.split(/[ -]/).map((s) => s.length))
          const size = Math.min(19, (f.id === 64 ? 146 : 163) / longest)
          return (
            <section
              key={f.id}
              className="screen"
              aria-hidden={i !== index}
              inert={i !== index}
            >
              {Math.abs(index - i) < 2 && (
                <div className="layout">
                  <div className="copy">
                    <div className="eyebrow">
                      <button onClick={() => open('rating')} className="badge">
                        <Trophy size={19} />
                        {i + 1} место
                      </button>
                      <span>{f.group}</span>
                    </div>
                    <h1 style={{ '--size': size + 'cqw' } as CSSProperties}>
                      {f.name}
                    </h1>
                    <div className="tags">
                      {f.tags.map((tag) => (
                        <Tag key={tag} name={tag} />
                      ))}
                    </div>
                    <p>{f.story}</p>
                    <div className="actions">
                      <button
                        className="recipes"
                        onClick={() => open('recipes')}
                      >
                        <ChefHat />
                        Рецепты
                      </button>
                      <button
                        className="circle save"
                        aria-label={
                          saved
                            ? 'Убрать из избранного'
                            : 'Добавить в избранное'
                        }
                        title={
                          saved
                            ? 'Убрать из избранного'
                            : 'Добавить в избранное'
                        }
                        aria-pressed={saved}
                        onClick={() => star(f.id)}
                      >
                        <Heart fill={saved ? '#ff7564' : 'none'} />
                      </button>
                    </div>
                  </div>
                  <div className="picture">
                    <Mascot id={f.id} />
                  </div>
                </div>
              )}
            </section>
          )
        })}
      </main>
      <footer>
        <button className="about" onClick={() => open('rating')}>
          <BookOpen size={20} />
          <span>Как составлен рейтинг</span>
        </button>
        <button
          className="hint"
          onClick={() => move(index === 99 ? 0 : index + 1)}
        >
          <Mouse size={23} />
          {index === 99 ? 'К началу' : 'Листайте вниз'}
        </button>
        <div className="steps">
          <span className="count" aria-live="polite">
            <b>{String(index + 1).padStart(2, '0')}</b> / 100
            <span className="sr"> {food.name}</span>
          </span>
          <button
            className="circle"
            aria-label="Предыдущий продукт"
            disabled={!index}
            onClick={() => move(index - 1)}
          >
            <ArrowUp />
          </button>
          <button
            className="circle"
            aria-label={index === 99 ? 'К началу' : 'Следующий продукт'}
            onClick={() => move(index === 99 ? 0 : index + 1)}
          >
            <ArrowDown />
          </button>
        </div>
      </footer>
      {panel && (
        <Panels
          food={food}
          panel={panel}
          favs={favs}
          close={() => open(null)}
          pick={(i) => {
            open(null)
            move(i)
          }}
        />
      )}
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
