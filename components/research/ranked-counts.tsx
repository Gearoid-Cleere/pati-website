type RankedItem = {
  label: string
  count: number
}

export function RankedCounts({
  items,
  caption,
  labelledBy,
}: {
  items: readonly RankedItem[]
  caption: string
  labelledBy: string
}) {
  const max = Math.max(...items.map((item) => item.count))

  return (
    <div>
      <ol aria-labelledby={labelledBy} className="space-y-3 lg:space-y-4">
        {items.map((item, index) => {
          const width = `${Math.round((item.count / max) * 100)}%`
          return (
            <li key={item.label}>
              <div className="flex items-baseline justify-between gap-4">
                <p className="min-w-0 text-[15px] font-medium leading-snug text-foreground">
                  <span className="mr-2 text-sm tabular-nums text-muted-foreground">
                    {index + 1}.
                  </span>
                  {item.label}
                </p>
                <p className="shrink-0 font-serif text-xl tabular-nums text-primary">
                  {item.count.toLocaleString("en-IE")}
                  <span className="sr-only"> responses</span>
                </p>
              </div>
              <div
                className="mt-2 h-2 overflow-hidden rounded-full bg-secondary"
                aria-hidden="true"
              >
                <div className="h-full rounded-full bg-primary" style={{ width }} />
              </div>
            </li>
          )
        })}
      </ol>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{caption}</p>
    </div>
  )
}
