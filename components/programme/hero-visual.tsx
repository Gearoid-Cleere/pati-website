import { HouseHeart, SearchCheck, ShieldCheck, Users } from "lucide-react"

const areas = [
  {
    icon: SearchCheck,
    title: "Understand the digital world",
  },
  {
    icon: ShieldCheck,
    title: "Establish practical boundaries",
  },
  {
    icon: Users,
    title: "Respond to online challenges",
  },
  {
    icon: HouseHeart,
    title: "Support healthier family life",
  },
]

export function ProgrammeHeroVisual() {
  return (
    <figure className="min-w-0 rounded-2xl border border-primary/15 bg-secondary/50 p-4 lg:self-center">
      <figcaption className="sr-only">
        Four connected parts of Parenting the Tech-Savvy Child, centred on parents and family.
      </figcaption>

      <ol className="flex flex-col gap-2.5 lg:hidden">
        <li className="rounded-xl border border-primary/20 bg-card px-3 py-2.5 text-center">
          <p className="font-serif text-base font-medium tracking-tight text-foreground">
            Parents and family
          </p>
        </li>
        {areas.map((area) => (
          <li key={area.title} className="relative">
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-0 h-2.5 w-px -translate-x-1/2 -translate-y-full bg-primary/30"
            />
            <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-card px-3 py-2.5">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                aria-hidden="true"
              >
                <area.icon className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <p className="min-w-0 text-[15px] font-medium leading-snug text-foreground">
                {area.title}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="hidden lg:flex lg:flex-col lg:items-center">
        <div className="w-full max-w-[13.5rem]">
          <AreaNode area={areas[0]} />
        </div>
        <span aria-hidden="true" className="h-5 w-px bg-primary/30" />
        <div className="flex w-full items-center gap-2">
          <div className="min-w-0 flex-1">
            <AreaNode area={areas[1]} />
          </div>
          <span aria-hidden="true" className="h-px w-5 shrink-0 bg-primary/30" />
          <div className="shrink-0 rounded-xl border border-primary/25 bg-card px-3 py-3 text-center">
            <p className="max-w-[7.5rem] font-serif text-base font-medium leading-snug tracking-tight text-foreground">
              Parents and family
            </p>
          </div>
          <span aria-hidden="true" className="h-px w-5 shrink-0 bg-primary/30" />
          <div className="min-w-0 flex-1">
            <AreaNode area={areas[2]} />
          </div>
        </div>
        <span aria-hidden="true" className="h-5 w-px bg-primary/30" />
        <div className="w-full max-w-[13.5rem]">
          <AreaNode area={areas[3]} />
        </div>
      </div>
    </figure>
  )
}

function AreaNode({
  area,
}: {
  area: (typeof areas)[number]
}) {
  return (
    <div className="flex min-h-[4.75rem] min-w-0 flex-col items-center justify-center rounded-xl border border-primary/20 bg-card px-2.5 py-3 text-center">
      <span
        className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary"
        aria-hidden="true"
      >
        <area.icon className="h-4 w-4" strokeWidth={1.5} />
      </span>
      <p className="mt-2 text-[13px] font-medium leading-snug text-foreground">{area.title}</p>
    </div>
  )
}
