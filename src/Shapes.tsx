const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const cream = '#fff8dc'
function Cabbage({ id }: { id: number }) {
  const [light, mid, dark, shine] =
    id === 60
      ? ['#ec9ddd', '#c374dc', '#9743b2', '#ffe0fb']
      : id === 38
        ? ['#d7f297', '#9bdb67', '#6bc355', '#f0ffd7']
        : ['#b9ed56', '#82d947', '#48b74b', '#edff97']
  return (
    <g>
      <path
        d="M288 434C182 430 110 341 123 241C124 175 161 110 215 97C222 65 268 52 302 68C344 39 414 78 407 125C489 167 470 267 450 321C426 393 368 439 288 434Z"
        fill={mid}
      />
      <path
        d="M217 98Q244 92 267 106M302 68Q323 71 336 87M406 124Q383 102 363 107"
        fill="none"
        strokeWidth="5"
      />
      <path
        d="M149 265Q132 189 200 157C196 123 224 99 264 104C292 71 345 84 358 111C400 102 440 139 430 180C470 222 444 296 413 356C343 447 179 404 149 265Z"
        fill={light}
        strokeWidth="5"
      />
      <path
        d="M214 158Q226 117 273 120Q296 96 320 112Q287 115 282 136Q246 131 214 158"
        fill={shine}
        stroke="none"
      />
      <ellipse
        cx="187"
        cy="193"
        rx="8"
        ry="16"
        fill={shine}
        stroke="none"
        transform="rotate(32 187 193)"
      />
      <path
        d="M310 435C229 451 90 388 122 267C100 236 126 197 160 207C185 215 171 242 192 286C218 340 311 372 352 401Z"
        fill={mid}
      />
      <path
        d="M134 222Q156 212 162 242L176 286Q152 239 134 222"
        stroke="none"
        fill={light}
      />
      <path
        d="M416 256C435 235 456 205 478 233C499 258 482 281 475 295C501 347 434 391 403 388C381 434 285 458 222 414C197 389 216 361 255 361Q364 364 416 256Z"
        fill={mid}
      />
      <path
        d="M213 394Q319 428 392 362Q441 356 475 293Q500 345 403 388Q326 476 222 414Z"
        stroke="none"
        fill={dark}
      />
      <path
        d="M153 294Q166 365 220 388M156 346L176 354L178 331M283 413Q391 389 442 288M368 379Q386 351 379 332M407 338Q431 336 444 322"
        fill="none"
        strokeWidth="5"
      />
      <path
        d="M240 376Q313 377 357 342Q305 391 240 387Z"
        stroke="none"
        fill={light}
      />
      <path
        d="M124 271Q119 368 206 406M217 397Q228 444 321 437Q380 428 403 388Q484 374 477 293"
        fill="none"
      />
      <path
        d="M359 397Q368 411 379 398M189 225l-4-4M388 196l6-9M399 209l10-6"
        fill="none"
        stroke={dark}
        strokeWidth="7"
      />
    </g>
  )
}
export function facePosition(i: number) {
  if ([28, 38, 60].includes(i)) return [295, 240, 0.98]
  if ([1, 20].includes(i)) return [292, 268, 0.86]
  if (
    [8, 16, 27, 36, 43, 44, 52, 66, 73, 83, 87, 5, 30, 35, 42, 62, 76].includes(
      i,
    )
  )
    return [290, 330, 0.7]
  if ([14, 47, 75].includes(i)) return [290, 295, 0.82]
  if ([3, 9, 17, 32, 48, 57].includes(i)) return [260, 260, 0.84]
  if ([46, 54, 33].includes(i)) return [274, 250, 0.73]
  if (i === 64) return [290, 294, 0.8]
  if (i === 21) return [290, 255, 0.82]
  return [290, 257, 0.88]
}
const green = '#6bcc4d',
  deep = '#329758',
  gold = '#ffd45c',
  red = '#ff5a47',
  peach = '#ff9661',
  brown = '#cf8340',
  nut = '#ffce85',
  violet = '#a284eb'
function Leaf({
  x = 300,
  y = 115,
  a = 0,
  s = 1,
  c = green,
}: {
  x?: number
  y?: number
  a?: number
  s?: number
  c?: string
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path fill={c} d="M0 0Q-25-91 102-77Q101 17 0 0Z" />
      <path d="M0 0L55-43" strokeWidth="5" />
    </g>
  )
}
function Shine({ x = 169, y = 212 }: { x?: number; y?: number }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M0 0q8-30 38-42M-6 28v1"
      stroke="white"
      opacity=".53"
      strokeWidth="16"
      fill="none"
    />
  )
}
const star =
  'M290 148L232 165L252 134L201 125L259 108L238 74L295 99L348 69L331 111L389 121L331 139L345 169Z'
function Bowl({ i }: { i: number }) {
  const grains: Record<number, string> = {
    8: '#f6d29a',
    16: '#af6535',
    27: '#fffefa',
    36: '#ffe19b',
    43: cream,
    44: '#f5ca75',
    52: '#e5ac61',
    66: '#f2b25a',
    73: '#ffcc34',
    83: '#ffcc50',
    87: '#874828',
    5: '#ff8847',
    30: '#a86139',
    35: '#79bd59',
    42: '#686262',
    62: '#f8da97',
    76: '#545163',
  }
  const liquid = [27, 87].includes(i),
    color = grains[i]
  return (
    <g>
      <path d="M345 240L439 52C456 22 500 42 478 76L376 250" fill="#dbf2ff" />
      <ellipse cx="294" cy="220" rx="202" ry="76" fill={cream} />
      <path
        d="M117 212Q181 53 302 115Q425 82 473 212L390 267H167Z"
        fill={color}
      />
      {liquid ? (
        <path
          d="M165 178Q269 156 326 172T430 169M244 139Q305 153 353 141"
          fill="none"
          stroke="#181411"
          opacity=".25"
        />
      ) : (
        range(38).map((j) => {
          const row = Math.floor(j / 10)
          const x = 290 + ((j % 10) - 4.5) * (38 - row * 6),
            y = 220 - row * 32 - 13 * Math.cos(j * 0.8)
          return (
            <g
              key={j}
              transform={`translate(${x} ${y}) rotate(${((j * 71) % 100) - 50})`}
              strokeWidth="3.5"
              fill={color}
            >
              {i === 83 ? (
                <path d="M-25 12L-17-7Q5-20 24-3L26 12Q3 0-25 12Z" />
              ) : (
                <ellipse
                  rx={i === 5 ? 18 : 22}
                  ry={[30, 52, 62, 76].includes(i) ? 8 : 14}
                />
              )}
            </g>
          )
        })
      )}
      <path
        fill={
          [8, 27, 73, 43, 76, 87].includes(i)
            ? '#95d7ff'
            : i % 2
              ? '#ff9983'
              : '#fcde72'
        }
        d="M92 217C99 484 488 520 496 217Q303 289 92 217Z"
      />
      <path
        d="M94 221Q303 289 494 221"
        fill="none"
        stroke={cream}
        strokeWidth="16"
      />
      <path
        d="M91 209Q303 278 497 209M94 230Q303 299 493 230"
        fill="none"
        strokeWidth="5"
      />
      <path
        d="M158 333Q181 380 259 411Q161 392 158 333Z"
        fill={cream}
        stroke="none"
        opacity=".55"
      />
    </g>
  )
}
function Fish({ i }: { i: number }) {
  const color: Record<number, string> = {
    3: '#ff907e',
    9: '#89d1db',
    17: '#65a2d9',
    32: '#ffac7e',
    48: '#95c3ef',
    57: '#bedfbe',
  }
  return (
    <g>
      <path
        d="M194 162Q252 53 374 76L347 187M411 241Q490 137 540 192L510 260L539 342Q473 368 408 292M242 370L322 441Q356 421 337 370"
        fill={color[i]}
      />
      <path
        d="M454 251L514 204M454 283L506 309M307 111L285 164"
        fill="none"
        strokeWidth="4"
      />
      <path
        fill={color[i]}
        d="M91 275C111 94 310 59 457 239L454 293C327 460 109 432 91 275Z"
      />
      <path
        d="M101 308Q232 411 413 330Q222 492 101 308Z"
        fill={cream}
        stroke="none"
      />
      <path d="M351 271Q393 234 412 266Q382 326 351 271Z" fill={cream} />
      <path d="M357 274L387 271" strokeWidth="4" />
      {[3, 32, 57].includes(i)
        ? range(13).map((j) => (
            <circle
              key={j}
              cx={188 + j * 13}
              cy={153 + (j % 3) * 12}
              r="5"
              stroke="none"
              opacity=".46"
            />
          ))
        : range(5).map((j) => (
            <path
              key={j}
              d={`M${200 + j * 37} ${136 + Math.abs(2 - j) * 9}l8 25`}
              strokeWidth="12"
              opacity=".55"
            />
          ))}
      <Shine x={133} y={234} />
    </g>
  )
}
function Pod({ i }: { i: number }) {
  return (
    <g transform="rotate(-16 300 260)">
      <path
        d="M461 261Q464 199 521 176M467 239L511 232"
        strokeWidth="17"
        stroke={deep}
      />
      <path
        fill={i === 54 ? green : '#93da39'}
        d="M69 248C170 136 235 194 275 148C360 86 521 137 482 274Q430 392 343 361Q262 431 194 376Q114 372 69 248Z"
      />
      {i === 54 && (
        <path
          d="M116 230l-12-19M155 205l-4-15M384 129l4-16M417 140l15-18M452 152l14-10"
          strokeWidth="5"
        />
      )}
      <path
        d="M96 250Q201 256 289 196T466 190Q449 348 305 341T96 250Z"
        fill={deep}
      />
      {[185, 291, 395].map((x, j) => (
        <circle
          key={x}
          cx={x}
          cy={282 - j * j * 13}
          r={i === 33 ? 64 : 70}
          fill={i === 46 ? '#b8da60' : '#b8f562'}
        />
      ))}
      <path
        d="M86 262C167 357 371 361 476 237Q442 381 337 363Q205 430 112 328Z"
        fill={green}
      />
    </g>
  )
}
function Flower({ i }: { i: number }) {
  const color = i === 1 ? '#52be4f' : cream
  return (
    <g>
      <path
        d="M210 186Q263 284 191 398Q304 454 393 392Q341 290 383 175"
        fill="#b9eb6e"
      />
      <Leaf x={229} y={354} a={264} s={1.26} />
      <Leaf x={363} y={330} a={13} />
      <path
        d="M122 203Q59 127 151 107Q166 36 246 68Q323 0 379 74Q459 47 462 111Q550 154 474 207Q405 278 328 183Q256 229 206 205Q144 259 122 203Z"
        fill={color}
      />
      <path
        d="M179 155Q133 141 150 107M208 200Q175 176 215 150M246 68Q243 101 280 105M375 73Q338 86 346 111M328 182Q352 116 400 150M475 204Q442 183 460 162"
        fill="none"
      />
      <Shine x={265} y={91} />
    </g>
  )
}
function Greens({ i }: { i: number }) {
  const c = (
    {
      4: green,
      10: '#42ad66',
      49: '#a8d345',
      82: '#b8e769',
      85: '#6dd459',
      94: '#c8ea7d',
      98: '#58ca8e',
    } as Record<number, string>
  )[i]
  return (
    <g>
      {[-37, 0, 38].map((a, j) => (
        <g key={j} transform={`rotate(${a} 295 370)`}>
          <path
            fill={c}
            d={
              i === 4 || i === 82 || i === 94
                ? 'M283 413C272 296 183 296 185 190Q180 91 292 55Q399 74 395 190C394 290 311 300 311 414Z'
                : 'M281 419C269 343 138 314 207 243Q116 200 200 159Q166 106 233 111Q234 37 296 60Q377 37 358 114Q443 104 391 168Q462 203 381 240Q447 287 318 348L310 413Z'
            }
          />
          <path
            d="M295 394L295 113M295 216L238 157M295 232L356 169M296 270L238 242"
            stroke={i === 10 ? green : '#e4ff97'}
            strokeWidth={i === 94 ? 24 : 11}
            fill="none"
          />
        </g>
      ))}
      <path
        fill={c}
        d="M164 218Q292 195 422 237Q450 381 300 415Q152 380 164 218Z"
        stroke="none"
      />
    </g>
  )
}
function Bottle({ i }: { i: number }) {
  return (
    <g>
      <path
        d="M232 91H351L356 140C387 178 427 158 428 228V389Q425 427 385 427H197Q154 427 154 389V228Q154 179 226 140Z"
        fill={i === 47 ? '#96aa43' : '#fffdea'}
      />
      <rect
        x="216"
        y="52"
        width="151"
        height="52"
        rx="15"
        fill={i === 47 ? brown : i === 14 ? green : '#84cfff'}
      />
      {range(6).map((j) => (
        <path key={j} d={`M${236 + j * 22} 63v24`} strokeWidth="4" />
      ))}
      <path
        d="M155 205H425V385H155Z"
        fill={i === 47 ? gold : i === 14 ? '#bef18f' : '#a4d5fb'}
      />
      <path d="M185 236v76" stroke={cream} strokeWidth="13" opacity=".58" />
    </g>
  )
}
function Berries({ i }: { i: number }) {
  const c = (
    { 12: '#fa5672', 37: '#7666b4', 41: '#6956a2', 86: '#b676da' } as Record<
      number,
      string
    >
  )[i]
  return (
    <g>
      <Leaf x={291} y={127} a={255} s={1.2} />
      <Leaf x={294} y={137} a={10} />
      <path d="M288 151Q272 94 319 51" fill="none" strokeWidth="15" />
      {[3, 4, 5, 4, 3, 1].map((n, r) =>
        range(n).map((j) => (
          <g
            key={j}
            transform={`translate(${290 + 68 * (j - (n - 1) / 2)} ${129 + 52 * r})`}
          >
            <circle r="49" fill={c} />
            <path
              d="M-28-9Q-25-23-11-25"
              stroke="white"
              opacity=".53"
              fill="none"
              strokeWidth="10"
            />
          </g>
        )),
      )}
      <ellipse cx="290" cy="266" rx="136" ry="101" stroke="none" fill={c} />
    </g>
  )
}
function Special({ i }: { i: number }) {
  if (i === 39)
    return (
      <g>
        <path
          fill="#626a95"
          d="M300 426C198 464 63 228 139 121Q245-8 397 97C562 208 419 450 300 426Z"
        />
        <path
          fill="#9ea5c6"
          d="M287 402C169 370 81 173 213 117C346 50 462 172 403 299Q362 394 287 402Z"
        />
        <path
          fill="#ffa560"
          d="M275 383C206 379 113 261 181 200Q175 97 282 138C440 102 469 286 364 341Q344 412 275 383Z"
        />
        <Shine x={219} y={181} />
      </g>
    )
  if (i === 69)
    return (
      <g>
        <path
          fill={red}
          d="M214 319Q79 304 66 431Q133 448 184 393Q155 461 227 476Q273 428 214 319Z"
        />
        <path
          fill="#ff967e"
          d="M264 364Q219 455 145 355C50 253 111 78 278 77C454 78 519 261 415 371L259 356Z"
        />
        <path
          d="M122 238Q189 207 206 272M142 157Q187 124 225 202M233 87Q280 89 292 147M227 333Q200 287 131 315M414 188Q465 104 545 167M416 201Q502 141 538 217"
          fill="none"
        />
      </g>
    )
  if (i === 61)
    return (
      <g>
        <path
          fill={gold}
          d="M379 48L442 61L425 117C532 449 194 497 72 350L88 321Q343 324 383 113Z"
        />
        <path
          fill={cream}
          d="M172 301C165 245 186 118 282 119Q414 109 405 276L370 357H202Z"
        />
        <path
          d="M193 252Q92 198 61 272L178 366M389 213Q484 149 480 307L383 345M190 299Q188 422 319 434Q387 415 402 296Q352 382 190 299Z"
          fill={gold}
        />
      </g>
    )
  if (i === 64)
    return (
      <g>
        <path
          fill={cream}
          d="M199 185L400 190Q384 253 418 353C437 465 133 461 166 335Z"
        />
        <path
          fill="#efb178"
          d="M75 199C100-5 445-11 506 189Q518 238 449 237Q310 169 142 230Q68 256 75 199Z"
        />
        <path
          fill="#fee2b2"
          d="M170 125Q131 111 178 88Q238 61 224 99Z M367 145Q316 116 345 94Q415 99 413 136Z"
        />
      </g>
    )
  if (i === 97)
    return (
      <g>
        <path fill={green} d="M288 63L72 310C144 469 417 503 515 303Z" />
        <path fill="#fffdb8" d="M288 63L86 291C139 415 404 477 495 282Z" />
        <path fill="#ff5c60" d="M288 63L98 277C198 436 426 407 482 268Z" />
        {[
          [-90, 206],
          [-58, 181],
          [3, 136],
          [58, 177],
          [98, 211],
          [-127, 253],
          [130, 270],
        ].map(([x, y]) => (
          <ellipse key={x} cx={290 + x} cy={y} rx="4" ry="9" />
        ))}
      </g>
    )
  if (i === 58 || i === 25)
    return (
      <g>
        <path
          fill={i === 25 ? '#e6c499' : '#a35c35'}
          d={
            i === 25
              ? 'M110 165L210 82H466L486 335L408 425H118Z'
              : 'M126 237C16 149 165 44 260 82C382 23 546 135 464 220L450 395L385 425H155Z'
          }
        />
        <path
          fill={i === 25 ? cream : '#e8a863'}
          d={
            i === 25
              ? 'M110 165L406 165L409 425H118Z'
              : 'M151 389L139 215Q58 142 163 115Q231 94 258 120Q356 76 412 159Q441 193 391 220L384 393Z'
          }
        />
        {i === 25 && <path d="M406 165L466 83" />}
        {range(8).map((j) => (
          <circle
            key={j}
            fill={brown}
            stroke="none"
            opacity=".35"
            cx={148 + j * 31}
            cy={186 + (j % 2) * 190}
            r="7"
          />
        ))}
      </g>
    )
  if (i === 63 || i === 71)
    return (
      <g>
        <path
          fill={cream}
          d="M329 179L397 85Q372 22 427 36Q442 14 467 38Q502 81 439 101L384 200Z"
        />
        <path
          fill={i === 63 ? '#eeb368' : '#d68651'}
          d="M459 227C461 358 337 459 199 407Q86 358 129 234C188 80 401 53 459 227Z"
        />
        <path
          d="M258 130l33 43M316 119l37 52M365 130l40 50"
          fill="none"
          stroke="#a75938"
          strokeWidth="14"
        />
        <Shine />
      </g>
    )
  if (i === 53 || i === 78)
    return (
      <g>
        {i === 53 ? (
          [-1, 0, 1].map((j) => (
            <g
              key={j}
              transform={`rotate(${j * 16} 288 390) translate(${j * 57} 0)`}
            >
              <path
                d="M235 398L245 149Q212 119 287 45Q359 99 332 152L342 398Z"
                fill={green}
              />
              <path
                d="M241 128L285 168L338 119M242 98L287 125L331 91M294 260V338"
                fill="none"
              />
            </g>
          ))
        ) : (
          <>
            <rect
              x="163"
              y="58"
              width="259"
              height="367"
              rx="129"
              fill={gold}
            />
            {range(8).map((j) => (
              <path
                key={j}
                d={`M${j === 0 ? 201 : 177} ${115 + j * 31}h${j === 0 ? 174 : 229}`}
                stroke="#e9a232"
                strokeWidth="5"
              />
            ))}
            {range(5).map((j) => (
              <path
                key={j}
                d={`M${228 + j * 32} 92v274`}
                stroke="#e9a232"
                strokeWidth="5"
              />
            ))}
          </>
        )}
        <path
          fill={green}
          d="M286 428Q97 426 115 207Q201 231 286 385Q361 222 474 182Q469 437 286 428Z"
        />
      </g>
    )
  return null
}
const round: Record<number, string> = {
  2: '#7393ed',
  7: '#ff614c',
  19: '#ff494a',
  23: red,
  24: '#abdb44',
  29: '#ff5050',
  31: '#dc4674',
  34: '#ffa120',
  40: '#ff9427',
  51: '#ee4451',
  55: '#ffb452',
  59: '#e64757',
  65: '#ff9984',
  74: violet,
  77: '#fc526a',
  81: gold,
  84: '#ed425f',
  89: '#ff9f2f',
  90: '#e8ba79',
  91: '#ffca69',
  92: cream,
  93: '#ff9981',
}
function Round({ i }: { i: number }) {
  const c = round[i],
    citrus = [24, 34, 65, 89, 91].includes(i),
    root = [31, 77, 90, 92].includes(i)
  return (
    <g>
      {root && <path d="M267 404Q304 478 340 430L303 379Z" fill={c} />}
      {[31, 77, 81].includes(i) &&
        [-45, 0, 42].map((a) => (
          <Leaf key={a} x={294} y={159} a={a - 54} s={1.12} />
        ))}
      {[29, 40, 55, 59, 74, 84, 93].includes(i) && (
        <>
          <path d="M288 171Q270 99 322 54" strokeWidth="18" fill="none" />
          <Leaf x={291} y={110} a={i === 59 ? 241 : 11} />
        </>
      )}
      <path
        d={
          i === 19
            ? 'M289 427C196 399 54 196 158 130Q224 78 290 112C585 63 447 383 289 427Z'
            : i === 81
              ? 'M149 281C147 100 274 98 357 121C504 163 469 419 321 423C216 440 143 383 149 281Z'
              : i === 92 || i === 90
                ? 'M259 70L312 63C316 144 463 121 461 273C461 468 131 466 125 285C118 151 270 146 259 70Z'
                : i === 7
                  ? 'M144 312C59 195 183 75 289 116C440 65 505 189 438 322Q420 429 346 399Q303 450 234 399Q152 420 144 312Z'
                  : [29, 93, 55, 23, 40].includes(i)
                    ? 'M290 139C450 26 539 258 395 397Q332 446 290 406Q206 464 142 329C52 169 182 54 290 139Z'
                    : 'M291 96C505 82 531 423 302 425C75 436 57 99 291 96Z'
        }
        fill={c}
      />
      {[7, 19, 23, 2, 84].includes(i) && (
        <path
          d={star}
          fill={i === 2 ? '#434ca8' : i === 84 ? '#942052' : green}
        />
      )}
      {i === 51 && (
        <path
          d="M252 127L227 51L278 71L309 37L322 77L364 63L348 127"
          fill={c}
        />
      )}
      {citrus && (
        <>
          <circle
            cx="293"
            cy="260"
            r="141"
            fill={i === 24 ? '#9ce044' : c}
            stroke={i === 24 ? '#9b682d' : cream}
            strokeWidth="17"
          />
          {range(i === 24 ? 22 : 11).map((j) => (
            <path
              key={j}
              d={i === 24 ? 'M293 152v13' : 'M293 122v54'}
              stroke={i === 24 ? '#22321f' : cream}
              strokeWidth={i === 24 ? 8 : 6}
              transform={`rotate(${j * (i === 24 ? 16.36 : 32.73)} 293 260)`}
            />
          ))}
        </>
      )}
      {[40, 90, 92, 93].includes(i) && (
        <path
          d="M248 130Q173 155 174 276T256 404M329 128Q425 173 415 295Q410 373 347 399"
          strokeWidth="5"
          opacity=".4"
          fill="none"
        />
      )}
      {[19, 81].includes(i) &&
        range(12).map((j) => (
          <ellipse
            key={j}
            rx="5"
            ry="10"
            stroke="none"
            fill={i === 19 ? gold : brown}
            cx={191 + (j % 6) * 39}
            cy={j < 6 ? 177 : 350 - Math.abs(8 - j) * 10}
          />
        ))}
      {!citrus && <Shine x={166} y={229} />}
    </g>
  )
}
const oval: Record<number, string> = {
  6: '#daa269',
  11: '#ffda8a',
  13: '#ff9133',
  15: '#ace547',
  18: '#d75449',
  21: cream,
  22: brown,
  26: '#cd674c',
  45: '#bada47',
  50: '#e8b465',
  56: '#c5dd60',
  67: '#c18443',
  68: '#9bd459',
  70: '#ffb632',
  72: '#9553c3',
  79: nut,
  80: '#e7b463',
  88: '#74c954',
  95: gold,
  96: '#aa77b5',
  99: '#a7657c',
  100: '#b36a4a',
}
const pear =
  'M282 73C388 60 372 172 421 229C522 389 340 471 214 415C108 368 125 279 184 203C218 149 212 79 282 73Z'
const oblong =
  'M181 198C172 111 272 41 355 78C452 121 414 195 426 274C454 447 258 484 182 369Q143 322 181 198Z'
function Oval({ i }: { i: number }) {
  const c = oval[i]
  const d =
    (
      {
        6: 'M296 100C240 59 176 114 185 149Q102 149 130 252Q86 309 166 351Q187 439 285 408Q393 448 419 356Q493 328 458 251Q490 149 408 134Q386 61 296 100Z',
        11: 'M324 52C323 122 475 77 468 269C461 456 115 495 121 250C130 127 218 150 324 52Z',
        13: 'M282 450Q242 459 148 228C83 64 474 69 442 218Q361 444 282 450Z',
        15: pear,
        45: pear,
        96: pear,
        18: 'M414 304C501 164 372 56 229 108C52 173 139 454 293 427Q383 429 414 304Z',
        21: 'M295 54C433 54 563 432 289 432C18 432 153 54 295 54Z',
        22: 'M307 42C535 174 466 429 290 430C111 419 99 209 307 42Z',
        26: 'M298 48Q493 140 429 300T210 428L143 448Q173 421 147 341Q83 169 263 125Z',
        50: 'M152 275Q79 115 241 83Q389 61 415 203Q412 243 441 286C519 461 145 493 152 329Z',
        56: 'M316 68C479 102 476 446 286 425C106 407 118 48 316 68Z',
        67: 'M302 65C367 137 466 128 456 287C436 467 116 476 127 250C130 154 235 151 302 65Z',
        70: 'M298 74C453 53 509 272 426 381C368 459 263 409 155 413Q135 400 148 261Q162 99 298 74Z',
        72: 'M282 105C433 61 375 182 437 254C548 449 160 516 133 343Q110 274 210 174Z',
        79: 'M405 290C549 54 135 3 114 243Q90 420 309 422Q416 414 405 290Z',
        80: 'M122 255C122 166 164 141 251 114C409 43 437 171 457 260C501 444 110 505 122 255Z',
        95: 'M135 227C172 112 392 52 456 192Q519 211 461 275C436 394 234 472 129 324Q59 251 135 227Z',
      } as Record<number, string>
    )[i] ?? oblong
  return (
    <g>
      {i === 13 &&
        [-45, 0, 45].map((a) => <Leaf key={a} x={287} y={147} a={a - 54} />)}
      <path
        d={d}
        fill={c}
        stroke={i === 15 ? '#2a733f' : undefined}
        strokeWidth={i === 15 ? 21 : 6}
      />
      {i === 15 && (
        <ellipse cx="288" cy="285" rx="112" ry="113" fill="#ca8952" />
      )}
      {[45, 68, 70, 72, 88, 96].includes(i) && (
        <>
          <path d="M288 115Q280 62 319 37" strokeWidth="19" fill="none" />
          <Leaf y={91} a={8} s={0.9} />
        </>
      )}
      {i === 72 && <path d={star} fill={green} />}
      {i === 56 && (
        <path
          d="M277 70Q89 161 294 425Q494 162 339 76Q568 408 289 430Q26 366 169 143Q222 62 277 70Z"
          fill={cream}
        />
      )}
      {i === 67 && (
        <path
          d="M145 196Q167 140 298 65Q416 125 438 185Q269 218 145 196Z"
          fill="#e1ae6d"
        />
      )}
      {i === 6 && (
        <path
          d="M295 102Q269 127 288 168M186 146L240 166L202 207M138 256L168 227M165 350Q212 350 226 387M286 405L288 375M414 355L366 337M404 134L364 182"
          fill="none"
        />
      )}
      {i === 13 && (
        <path
          d="M162 249L189 246M213 351L248 346M444 218L405 222M402 302L373 304"
          fill="none"
        />
      )}
      {[22, 26, 50, 68, 88, 99, 100].includes(i) && (
        <path
          d="M231 163Q266 114 310 114M219 369Q287 417 351 365M348 148Q392 180 386 215M192 202L196 193"
          opacity=".42"
          strokeWidth="8"
          fill="none"
        />
      )}
      {[45, 80, 88, 99, 100, 11].includes(i) &&
        range(9).map((j) => (
          <ellipse
            key={j}
            rx="6"
            ry="9"
            transform={`rotate(${j * 40} 290 270) translate(290 138)`}
            opacity=".26"
            stroke="none"
          />
        ))}
      <Shine x={211} y={182} />
    </g>
  )
}
export function Body({ id: i }: { id: number }) {
  if ([28, 38, 60].includes(i)) return <Cabbage id={i} />
  if (
    [8, 16, 27, 36, 43, 44, 52, 66, 73, 83, 87, 5, 30, 35, 42, 62, 76].includes(
      i,
    )
  )
    return <Bowl i={i} />
  if ([3, 9, 17, 32, 48, 57].includes(i)) return <Fish i={i} />
  if ([33, 46, 54].includes(i)) return <Pod i={i} />
  if ([1, 20].includes(i)) return <Flower i={i} />
  if ([4, 10, 49, 82, 85, 94, 98].includes(i)) return <Greens i={i} />
  if ([14, 47, 75].includes(i)) return <Bottle i={i} />
  if ([12, 37, 41, 86].includes(i)) return <Berries i={i} />
  if (i in round) return <Round i={i} />
  if (i in oval) return <Oval i={i} />
  return <Special i={i} />
}
