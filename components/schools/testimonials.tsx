import { parentTestimonials } from "@/lib/parent-testimonials"

const featured = parentTestimonials.find((testimonial) => testimonial.name === "Fionnuala")

export function SchoolsTestimonials() {
  if (!featured) return null

  return (
    <section aria-labelledby="school-testimonials" className="bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <figure className="max-w-3xl">
          <h2
            id="school-testimonials"
            className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            What parents say
          </h2>
          <blockquote className="mt-5 text-lg leading-relaxed text-foreground sm:text-xl">
            “{featured.quote}”
          </blockquote>
          <figcaption className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            <span className="font-medium text-foreground">{featured.name}</span>
            <span>, {featured.school}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
