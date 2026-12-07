import { Clock } from "lucide-react"
import { aiProgramme } from "@/lib/programmes"

const sessionTime = "7:00pm Ireland time"

const evenings = [
  {
    evening: 1,
    date: "Tuesday, 19 January 2027",
    moduleNumbers: ["01", "02"],
  },
  {
    evening: 2,
    date: "Tuesday, 26 January 2027",
    moduleNumbers: ["03", "04"],
  },
  {
    evening: 3,
    date: "Tuesday, 2 February 2027",
    moduleNumbers: ["05", "06"],
  },
  {
    evening: 4,
    date: "Tuesday, 9 February 2027",
    moduleNumbers: ["07", "08"],
  },
].map((evening) => ({
  ...evening,
  time: sessionTime,
  modules: evening.moduleNumbers.map((number) => {
    const module = aiProgramme.modules.find((item) => item.number === number)
    if (!module) {
      throw new Error(`Missing AI programme module ${number}`)
    }
    return module
  }),
}))

export function AiProgrammeSchedule() {
  return (
    <section id="schedule" className="scroll-mt-24 bg-background py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-accent">
            Live sessions
          </p>
          <h2 className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl">
            Four Tuesday evenings
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Each live online session begins at 7:00pm Ireland time.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {evenings.map((evening) => (
            <li
              key={evening.date}
              className="flex h-full min-w-0 flex-col rounded-2xl border border-border/60 bg-card p-6 shadow-sm sm:p-7"
            >
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                Evening {evening.evening}
              </p>
              <h3 className="mt-3 font-serif text-xl font-medium leading-snug tracking-tight text-foreground">
                {evening.date}
              </h3>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <span>{evening.time}</span>
              </p>
              <div className="mt-5 flex flex-1 flex-col">
                <ul className="mt-auto space-y-3 border-t border-border/60 pt-5">
                  {evening.modules.map((module) => (
                    <li key={module.number} className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent/10 text-xs font-semibold text-accent">
                        {module.number}
                      </span>
                      <span className="min-w-0 text-[15px] font-medium leading-snug text-foreground">
                        {module.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
