export function Land() {
  return (
    <div aria-hidden="true" className="land">
      <svg className="cloud l" viewBox="0 0 200 70">
        <path d="M0 67Q0 41 35 45C29 8 67 0 91 23C118-18 159 3 160 42Q200 33 200 67Z" />
      </svg>
      <svg className="cloud r" viewBox="0 0 200 70">
        <path d="M0 66Q6 39 40 46C34 17 75 4 91 25C98-7 164-12 165 40Q195 35 200 66Z" />
      </svg>
      <svg className="hills" viewBox="0 0 1440 240" preserveAspectRatio="none">
        <path
          fill="var(--far)"
          d="M0 55Q183 32 401 128C670 221 789 -10 1100 4Q1300 0 1440 60V240H0Z"
        />
        <path
          fill="var(--hill)"
          d="M0 133C360 11 529 221 1004 128Q1332 53 1440 37V240H0Z"
        />
        <path
          fill="var(--far)"
          d="M0 159Q188 80 411 137Q577 180 923 176Q1267 164 1440 116V240H0Z"
          opacity=".58"
        />
      </svg>
      {[4, 24, 41, 65, 79, 96].map((x, i) => (
        <svg
          key={x}
          className="grass"
          style={{ left: x + '%', bottom: [14, 8, 11, 8, 14, 18][i] + '%' }}
          viewBox="0 0 40 24"
        >
          <path d="M4 13L12 20M19 18L18 5M27 20L34 11" />
        </svg>
      ))}
    </div>
  )
}
