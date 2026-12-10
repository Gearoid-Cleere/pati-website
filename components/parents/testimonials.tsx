import { parentTestimonials } from "@/lib/parent-testimonials"

const featured = parentTestimonials.find((testimonial) => testimonial.name === "Fionnuala")

export function ParentsCredibility() {
  if (!featured) return null

  return (
    <section aria-labelledby="parents-testimonial-heading" className="bg-background py-12">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <h2
          id="parents-testimonial-heading"
          className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]"
        >
          FROM PATI PARENTS
        </h2>
        <figure className="mt-6 rounded-2xl border border-primary/20 bg-card px-6 py-7 shadow-sm sm:px-10 sm:py-9">
          <p className="font-serif text-6xl leading-none text-primary/25" aria-hidden="true">
            “
          </p>
          <blockquote className="mt-2 font-serif text-[1.65rem] font-normal leading-snug tracking-tight text-foreground sm:text-[1.85rem]">
            “{featured.quote}”
          </blockquote>
          <figcaption className="mt-6 border-t border-border/70 pt-5 text-[15px] leading-relaxed">
            <span className="block font-medium text-foreground">{featured.name}</span>
            <span className="mt-1 block text-muted-foreground">{featured.school}</span>
            <span className="mt-1 block text-muted-foreground">
              Parent feedback from a PATI programme
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
