import { parentTestimonials } from "@/lib/parent-testimonials"

const featured = parentTestimonials.find((testimonial) => testimonial.name === "Fionnuala")

export function OrganisationsExpert() {
  return (
    <section aria-labelledby="organisation-credibility-heading" className="bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          EXPERT-LED PARENT EDUCATION
        </p>
        <h2
          id="organisation-credibility-heading"
          className="mt-3 font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
        >
          Dr Richard Hogan
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Family Psychotherapist and Co-Founder of the Parenting and Technology Institute (PATI).
        </p>
      </div>
    </section>
  )
}

export function OrganisationsTestimonials() {
  if (!featured) return null

  return (
    <section aria-labelledby="organisation-testimonials" className="bg-primary py-12 text-primary-foreground lg:py-16">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <h2
          id="organisation-testimonials"
          className="text-sm font-medium tracking-[0.16em] text-primary-foreground sm:tracking-[0.18em]"
        >
          FROM PATI PARENTS
        </h2>
        <figure className="mt-6">
          <p className="font-serif text-6xl leading-none text-primary-foreground/35" aria-hidden="true">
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
