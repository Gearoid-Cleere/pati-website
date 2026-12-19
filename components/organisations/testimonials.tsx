import { parentTestimonials } from "@/lib/parent-testimonials"

const featured = parentTestimonials.find((testimonial) => testimonial.name === "Fionnuala")

export function OrganisationsProof() {
  return (
    <section aria-labelledby="organisation-credibility-heading" className="bg-background py-10 lg:py-12">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:px-8 lg:grid-cols-2 lg:items-stretch lg:gap-10 lg:px-12">
        <div className="min-w-0">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            EXPERT-LED PARENT EDUCATION
          </p>
          <h2
            id="organisation-credibility-heading"
            className="mt-3 font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Dr Richard Hogan
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Family Psychotherapist and Co-Founder of the Parenting and Technology Institute (PATI).
          </p>
        </div>
        {featured ? (
          <figure className="min-w-0 rounded-2xl bg-primary px-6 py-6 text-primary-foreground sm:px-8">
            <p className="text-sm font-medium tracking-[0.16em] text-primary-foreground sm:tracking-[0.18em]">
              FROM PATI PARENTS
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-primary-foreground/85">
              A parent’s experience of a PATI programme.
            </p>
            <blockquote className="mt-4 font-serif text-[1.45rem] font-normal leading-snug tracking-tight text-primary-foreground sm:text-[1.65rem]">
              “{featured.quote}”
            </blockquote>
            <figcaption className="mt-5 border-t border-primary-foreground/30 pt-4 text-[15px] leading-relaxed">
              <span className="block font-medium text-primary-foreground">{featured.name}</span>
              <span className="mt-1 block text-primary-foreground/85">{featured.school}</span>
            </figcaption>
          </figure>
        ) : null}
      </div>
    </section>
  )
}
