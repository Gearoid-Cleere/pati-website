import { parentTestimonials } from "@/lib/parent-testimonials"

const featured = parentTestimonials.find((testimonial) => testimonial.name === "Fionnuala")

export function ParentsCredibility() {
  return (
    <section aria-labelledby="parents-credibility-heading" className="bg-secondary/20 py-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:px-8 lg:grid-cols-2 lg:items-start lg:gap-12 lg:px-12">
        <div className="min-w-0 max-w-xl">
          <h2
            id="parents-credibility-heading"
            className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Who leads the programme
          </h2>
          <p className="mt-4 font-serif text-xl font-medium text-foreground">Dr Richard Hogan</p>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
            Family Psychotherapist, author of Parenting the Screenager and Co-Founder of the
            Parenting and Technology Institute.
          </p>
        </div>
        {featured ? (
          <figure className="min-w-0 max-w-xl">
            <blockquote className="text-lg leading-relaxed text-foreground">“{featured.quote}”</blockquote>
            <figcaption className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              <span className="block font-medium text-foreground">{featured.name}</span>
              <span className="mt-1 block">{featured.school}</span>
              <span className="mt-1 block">Parent feedback from a PATI programme</span>
            </figcaption>
          </figure>
        ) : null}
      </div>
    </section>
  )
}
