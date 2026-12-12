const patiEmphasis = new Set(["School", "Workplace support for parents"])

const cx = 420
const cy = 318
const familyR = 120
const childR = 56

const connectedNodes = [
  { label: "School", x: 222, y: cy, w: 108, h: 36 },
  { label: "Workplace support for parents", x: 654, y: cy, w: 180, h: 48 },
  { label: "Community", x: cx, y: 484, w: 128, h: 36 },
] as const

function edgeOfCircle(x: number, y: number) {
  const dx = x - cx
  const dy = y - cy
  const len = Math.hypot(dx, dy) || 1
  return { x: cx + (dx / len) * (familyR + 2), y: cy + (dy / len) * (familyR + 2) }
}

function edgeOfBox(x: number, y: number, w: number, h: number) {
  const dx = x - cx
  const dy = y - cy
  const hw = w / 2
  const hh = h / 2
  const sx = dx === 0 ? Infinity : hw / Math.abs(dx)
  const sy = dy === 0 ? Infinity : hh / Math.abs(dy)
  const t = 1 - Math.min(sx, sy)
  return { x: cx + dx * t, y: cy + dy * t }
}

export function AboutSystemsMap() {
  return (
    <div className="mt-10 overflow-x-hidden">
      {/* Desktop: concentric hierarchy — children at centre, family closest ring */}
      <figure className="hidden md:block">
        <svg
          viewBox="0 0 840 620"
          role="img"
          aria-labelledby="systems-map-title systems-map-desc"
          className="mx-auto h-auto w-full max-w-4xl"
        >
          <title id="systems-map-title">Systems influencing children and families</title>
          <desc id="systems-map-desc">
            From the centre outward: children and young people; parents and family; connected
            systems of school, workplace support for parents and community; wider society, culture
            and policy; and the outer environment of technology, social media and AI.
          </desc>

          {/* Outer environment */}
          <ellipse
            cx={cx}
            cy={cy}
            rx="400"
            ry="280"
            fill="none"
            stroke="currentColor"
            className="text-border"
            strokeWidth="1.5"
            strokeDasharray="7 5"
          />
          <text
            x={cx}
            y="72"
            textAnchor="middle"
            fontSize="16"
            className="fill-muted-foreground font-medium"
          >
            Technology, social media and AI
          </text>

          {/* Wider system */}
          <ellipse
            cx={cx}
            cy={cy}
            rx="360"
            ry="230"
            fill="oklch(0.97 0.01 195 / 0.55)"
            stroke="currentColor"
            className="text-border"
            strokeWidth="1"
          />
          <text x={cx} y="128" textAnchor="middle" fontSize="16" className="fill-foreground">
            Society, culture and policy
          </text>

          {connectedNodes.map((node) => {
            const start = edgeOfCircle(node.x, node.y)
            const end = edgeOfBox(node.x, node.y, node.w, node.h)
            return (
              <line
                key={`line-${node.label}`}
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke="currentColor"
                className="text-border"
                strokeWidth="1.25"
              />
            )
          })}

          {/* First surrounding system: parents and family */}
          <circle
            cx={cx}
            cy={cy}
            r={familyR}
            fill="oklch(0.95 0.025 195 / 0.95)"
            stroke="currentColor"
            className="stroke-primary"
            strokeWidth="2.5"
          />
          <text
            x={cx}
            y={cy - 78}
            textAnchor="middle"
            fontSize="15"
            className="fill-primary font-semibold"
          >
            Parents and family
          </text>

          {/* Centre: children and young people */}
          <circle cx={cx} cy={cy} r={childR} className="fill-primary" />
          <text
            x={cx}
            y={cy - 6}
            textAnchor="middle"
            fontSize="13"
            className="fill-primary-foreground font-medium"
          >
            Children
          </text>
          <text
            x={cx}
            y={cy + 12}
            textAnchor="middle"
            fontSize="13"
            className="fill-primary-foreground font-medium"
          >
            &amp; young people
          </text>

          {connectedNodes.map((node) => {
            const emphasis = patiEmphasis.has(node.label)
            const wide = node.label.length > 14
            return (
              <g key={node.label}>
                <rect
                  x={node.x - node.w / 2}
                  y={node.y - node.h / 2}
                  width={node.w}
                  height={node.h}
                  rx="9"
                  className={
                    emphasis ? "fill-background stroke-primary/40" : "fill-background stroke-border"
                  }
                  strokeWidth={emphasis ? 1.5 : 1}
                />
                {wide ? (
                  <text
                    x={node.x}
                    y={node.y - 6}
                    textAnchor="middle"
                    fontSize="14"
                    className={emphasis ? "fill-primary font-medium" : "fill-foreground"}
                  >
                    <tspan x={node.x}>Workplace support</tspan>
                    <tspan x={node.x} dy="1.15em">
                      for parents
                    </tspan>
                  </text>
                ) : (
                  <text
                    x={node.x}
                    y={node.y + 5}
                    textAnchor="middle"
                    fontSize="15"
                    className={emphasis ? "fill-primary font-medium" : "fill-foreground"}
                  >
                    {node.label}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
        <figcaption className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">
          PATI builds informed, practical support across the systems closest to families.
        </figcaption>
      </figure>

      {/* Mobile: stacked layers (outer → centre), not a mini diagram */}
      <figure className="md:hidden">
        <ol className="mx-auto max-w-md space-y-4 border-l-2 border-border pl-5 text-sm leading-relaxed">
          <li>
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Outer environment
            </span>
            <p className="mt-1 font-medium text-foreground">Technology, social media and AI</p>
          </li>
          <li>
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Wider system
            </span>
            <p className="mt-1 text-foreground">Society, culture and policy</p>
          </li>
          <li>
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Connected systems
            </span>
            <ul className="mt-2 space-y-1.5 text-foreground">
              <li className={patiEmphasis.has("School") ? "font-medium text-primary" : undefined}>
                School
              </li>
              <li
                className={
                  patiEmphasis.has("Workplace support for parents")
                    ? "font-medium text-primary"
                    : undefined
                }
              >
                Workplace support for parents
              </li>
              <li>Community</li>
            </ul>
          </li>
          <li className="border-l-4 border-primary pl-3">
            <span className="text-xs font-medium uppercase tracking-wide text-primary">
              First surrounding system
            </span>
            <p className="mt-1 text-base font-semibold text-foreground">Parents and family</p>
          </li>
          <li className="border-l-4 border-primary pl-3">
            <span className="text-xs font-medium uppercase tracking-wide text-primary">Centre</span>
            <p className="mt-1 text-base font-semibold text-foreground">Children and young people</p>
          </li>
        </ol>
        <figcaption className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">
          PATI builds informed, practical support across the systems closest to families.
        </figcaption>
      </figure>
    </div>
  )
}
