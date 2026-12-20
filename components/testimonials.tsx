import { parentTestimonials } from "@/lib/parent-testimonials"

export function Testimonials() {
  return (
    <section aria-labelledby="parent-voices" className="bg-background py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            PARENT VOICES
          </p>
          <h2
            id="parent-voices"
            className="mt-3 text-balance font-serif text-[1.75rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            More informed. More confident. Better equipped.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg lg:mt-4">
            Parents repeatedly describe feeling reassured, more aware and better able to make
            practical decisions at home.
          </p>
        </div>

        <div className="mt-6 grid min-w-0 grid-cols-1 items-stretch gap-3 md:grid-cols-3 lg:mt-8 lg:gap-6">
          {parentTestimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex h-full min-w-0 flex-col rounded-2xl border border-primary/15 bg-secondary/40 p-5"
            >
              <blockquote className="flex-1 font-serif text-base leading-relaxed text-foreground sm:text-lg">
                <p>“{testimonial.quote}”</p>
              </blockquote>
              <footer className="mt-5 border-t border-primary/15 pt-4">
                <p className="font-medium text-foreground">{testimonial.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{testimonial.school}</p>
              </footer>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
