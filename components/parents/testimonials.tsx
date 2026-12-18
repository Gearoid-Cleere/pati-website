import { parentTestimonials } from "@/lib/parent-testimonials"

const featured = parentTestimonials.find((testimonial) => testimonial.name === "Fionnuala")

export function ParentsCredibility() {
  if (!featured) return null

  return (
    <section
      aria-labelledby="parents-testimonial-heading"
      className="bg-primary py-12 text-primary-foreground lg:py-16"
    >
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <h2
          id="parents-testimonial-heading"
          className="text-sm font-medium tracking-[0.16em] text-primary-foreground sm:tracking-[0.18em]"
        >
          FROM PATI PARENTS
        </h2>
        <figure className="mt-6">
          <p
            className="font-serif text-6xl leading-none text-primary-foreground/35"
            aria-hidden="true"
          >
            “
          </p>
          <blockquote className="mt-2 font-serif text-[1.65rem] font-normal leading-snug tracking-tight text-primary-foreground sm:text-[1.85rem]">
            “{featured.quote}”
          </blockquote>
          <figcaption className="mt-6 border-t border-primary-foreground/30 pt-5 text-[15px] leading-relaxed">
            <span className="block font-medium text-primary-foreground">{featured.name}</span>
            <span className="mt-1 block text-primary-foreground/85">{featured.school}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
