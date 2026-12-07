import Link from "next/link"
import { AI_PROGRAMME_PATH } from "@/lib/programmes"

const details = [
  "Four Tuesday evenings",
  "Beginning 19 January 2027",
  "7:00pm Ireland time",
  "Eight structured modules",
  "Live online",
  "Recordings and relevant access until 30 June 2027",
  "Led by Dr Richard Hogan",
]

export function ParentsProgramme() {
  return (
    <section aria-labelledby="parents-programme-heading" className="bg-secondary/20 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
            CURRENT PROGRAMME
          </p>
          <h2
            id="parents-programme-heading"
            className="mt-3 font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Parenting in the Age of AI
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            This is the current live parent programme.
          </p>
        </div>
        <ul className="mt-6 grid max-w-3xl gap-2 sm:grid-cols-2">
          {details.map((detail) => (
            <li key={detail} className="min-w-0 text-[15px] leading-relaxed text-foreground">
              {detail}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[15px]">
          <Link
            href={AI_PROGRAMME_PATH}
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Explore the programme
          </Link>
        </p>
      </div>
    </section>
  )
}
