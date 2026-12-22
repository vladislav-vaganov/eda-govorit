import { Body, facePosition } from './Shapes'
const ink = '#15251d',
  milk = '#fffdf1'
function Glove() {
  return (
    <g fill={milk}>
      <path d="M-25 46C-40 41-52 31-63 7C-72-13-57-21-46-10L-32 4L-49-33C-57-53-37-62-27-43L-14-18L-21-57C-25-79 0-80 4-59L10-21L18-52C24-73 47-66 42-46L33-11L46-26C59-41 76-26 63-8L42 25Q36 39 22 46Z" />
      <path
        d="M-33 3Q-6-10 5 17M-9 5Q-4 0 15-2"
        fill="none"
        strokeWidth="4.5"
      />
      <path d="M-26 36Q-5 42 21 34Q39 35 33 51Q6 65-32 54Q-45 40-26 36Z" />
    </g>
  )
}
function Shoe() {
  return (
    <g fill={milk}>
      <path d="M-22-29Q-36-38-27-48L29-49Q40-35 27-29L30-2H-22Z" />
      <path d="M-20-24H27M-20-14H27" stroke="#ff744c" strokeWidth="5" />
      <path
        fill="#ffb827"
        d="M-38 29Q-41-17-21-8Q3-2 28-17Q42-27 53-10C97-18 113 8 106 31L17 44Z"
      />
      <path d="M54 26Q57-15 82-10Q110-4 106 27Z" />
      <path d="M-37 23Q29 36 105 22Q116 23 111 39C85 49-33 47-40 39Q-45 31-37 23Z" />
      <path d="M22-12L32 2M38-16L48-2" fill="none" strokeWidth="7" />
      <path d="M-22 8H-16" strokeWidth="6" />
    </g>
  )
}
function Face({ id }: { id: number }) {
  const [x, y, s] = facePosition(id)
  return (
    <g transform={`translate(${x} ${y}) rotate(-5) scale(${s})`}>
      {[-1, 1].map((n) => (
        <g key={n} transform={`translate(${n * 41} 0)`}>
          <ellipse
            cx={n * 46}
            cy="38"
            rx="26"
            ry="14"
            fill="#ff8b79"
            stroke="none"
          />
          <path
            d={n < 0 ? 'M-28-63Q-17-82 6-73' : 'M-6-73Q17-82 28-63'}
            fill="none"
            strokeWidth="8"
          />
          <g className="eye">
            <ellipse rx="39" ry="53" fill={milk} strokeWidth="5" />
            <ellipse rx="23" ry="36" cx="-7" cy="5" fill={ink} stroke="none" />
            <ellipse
              rx="7.5"
              ry="11"
              cx="-15"
              cy="-11"
              fill="white"
              stroke="none"
              transform="rotate(18)"
            />
            <circle cx="1" cy="16" r="4" fill="white" stroke="none" />
          </g>
        </g>
      ))}
      <g className="smile">
        <path d="M-45 64Q-6 75 44 61C34 122-32 127-45 64Z" fill={ink} />
        <path
          d="M-29 91Q-20 77-1 84Q18 72 30 91Q2 123-29 91Z"
          fill="#ff766c"
          strokeWidth="4"
        />
        <path
          d="M-51 70Q-52 63-40 59M39 57Q49 57 51 65"
          fill="none"
          strokeWidth="5"
        />
      </g>
    </g>
  )
}
function Flash({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path
        className="shine"
        d="M0-38Q4-8 29 0Q5 7 0 38Q-5 7-29 0Q-5-7 0-38Z"
        fill="#ffcf34"
        strokeWidth="4.5"
      />
    </g>
  )
}
export function Mascot({ id, mini = false }: { id: number; mini?: boolean }) {
  return (
    <svg
      viewBox={mini ? '72 40 458 430' : '0 0 610 600'}
      aria-hidden="true"
      className="mascot"
      fill={ink}
      stroke={ink}
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {!mini && (
        <>
          <ellipse
            cx="298"
            cy="553"
            rx="174"
            ry="18"
            stroke="none"
            fill="#133f27"
            opacity=".16"
          />
          <Flash x={84} y={146} size={0.91} />
          <Flash x={510} y={402} size={0.83} />
          <Flash x={460} y={66} size={0.53} />
          <path
            d="M110 105L86 80M136 92L125 57M565 291L582 302M547 309L555 326"
            fill="none"
            strokeWidth="5"
          />
          <g className="feet">
            <path
              d="M251 338Q250 473 178 487M333 331Q342 446 355 483"
              strokeWidth="23"
              fill="none"
            />
            <g transform="translate(179 484) rotate(24) scale(-1 1)">
              <Shoe />
            </g>
            <g transform="translate(356 507) rotate(-3)">
              <Shoe />
            </g>
          </g>
        </>
      )}
      <g className="bounce">
        {!mini && (
          <g>
            <path
              d="M225 260Q51 283 108 358M356 302Q498 324 518 232"
              fill="none"
              strokeWidth="22"
            />
            <g className="wave">
              <g transform="translate(532 185) rotate(18) scale(.9)">
                <Glove />
              </g>
            </g>
            <path
              d="M88 338Q76 352 89 366L116 395Q147 418 165 398Q196 392 172 349L125 320Q114 312 103 325Z"
              fill={milk}
            />
            <path
              d="M87 336Q106 318 118 318Q132 319 131 331L100 356Q84 362 83 349Z"
              fill={milk}
            />
          </g>
        )}
        <Body id={id} />
        <Face id={id} />
      </g>
    </svg>
  )
}
