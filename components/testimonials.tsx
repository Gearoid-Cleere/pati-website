import { parentTestimonials } from "@/lib/parent-testimonials"

const [featured, firstSupporting, secondSupporting] = parentTestimonials

const supportingCardClass =
  "flex h-full min-w-0 flex-col rounded-2xl border border-primary/20 bg-secondary p-8 shadow-sm"

export function Testimonials() {
  return (
    <section aria-labelledby="parent-voices" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-[0.22em] text-accent">PARENT VOICES</p>
          <h2
            id="parent-voices"
            className="mt-4 text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
          >
            More informed. More confident. More in control.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Across recent feedback, parents repeatedly described feeling empowered, reassured and
            better equipped to establish boundaries at home.
          </p>
        </div>

        <div className="mt-14 grid min-w-0 grid-cols-1 items-stretch gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-8">
          <figure className="flex h-full min-w-0 flex-col rounded-2xl bg-primary p-8 text-primary-foreground sm:p-10 lg:p-12">
            <span aria-hidden="true" className="font-serif text-6xl leading-none text-primary-foreground/35">
              “
            </span>
            <blockquote className="mt-4 flex-1 font-serif text-2xl leading-relaxed sm:text-[1.75rem]">
              <p>“{featured.quote}”</p>
            </blockquote>
            <footer className="mt-8 border-t border-primary-foreground/20 pt-5">
              <p className="font-medium">{featured.name}</p>
              <p className="mt-1 text-sm text-primary-foreground/80">{featured.school}</p>
            </footer>
          </figure>

          <div className="grid min-w-0 grid-cols-1 gap-6 lg:h-full lg:grid-rows-2">
            <figure className={supportingCardClass}>
              <blockquote className="flex-1 font-serif text-lg leading-relaxed text-foreground">
                <p>“{firstSupporting.quote}”</p>
              </blockquote>
              <footer className="mt-8 border-t border-primary/15 pt-5">
                <p className="font-medium text-foreground">{firstSupporting.name}</p>
                <p className="mt-1 text-sm text-foreground/70">{firstSupporting.school}</p>
              </footer>
            </figure>

            <figure className={supportingCardClass}>
              <blockquote className="flex-1 font-serif text-lg leading-relaxed text-foreground">
                <p>“{secondSupporting.quote}”</p>
              </blockquote>
              <footer className="mt-8 border-t border-primary/15 pt-5">
                <p className="font-medium text-foreground">{secondSupporting.name}</p>
                <p className="mt-1 text-sm text-foreground/70">{secondSupporting.school}</p>
              </footer>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
