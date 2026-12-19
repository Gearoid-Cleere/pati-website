import Image from "next/image"
import { parentTestimonials } from "@/lib/parent-testimonials"

const featured = parentTestimonials.find((testimonial) => testimonial.name === "Fionnuala")

export function ProgrammeDelivery() {
  return (
    <section aria-labelledby="tech-savvy-presenter-heading" className="bg-secondary/20 py-8 lg:py-14 xl:py-[4.5rem]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-stretch gap-0 overflow-hidden rounded-2xl border border-primary/15 bg-card lg:grid-cols-2">
          <div className="flex min-w-0 flex-col justify-center gap-5 p-4 sm:flex-row sm:items-center sm:p-6">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[10.5rem] overflow-hidden rounded-2xl bg-secondary sm:mx-0">
              <Image
                src="/richard-hogan.jpg"
                alt="Dr Richard Hogan"
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>
            <div className="min-w-0 max-w-xl">
              <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
                PROGRAMME PRESENTER
              </p>
              <h2
                id="tech-savvy-presenter-heading"
                className="mt-2 font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
              >
                Dr Richard Hogan
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                Family Psychotherapist and Co-Founder of the Parenting and Technology Institute (PATI).
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground">
                He led Parenting the Tech-Savvy Child.
              </p>
            </div>
          </div>
          {featured ? (
            <figure className="flex min-w-0 flex-col justify-center border-t border-primary/15 bg-primary px-5 py-5 text-primary-foreground sm:px-7 lg:border-l lg:border-t-0">
              <p className="text-sm font-medium tracking-[0.16em] text-primary-foreground sm:tracking-[0.18em]">
                FROM PATI PARENTS
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-primary-foreground/85">
                A parent’s experience of a PATI programme.
              </p>
              <blockquote className="mt-3 font-serif text-[1.3rem] font-normal leading-snug tracking-tight text-primary-foreground sm:text-[1.55rem]">
                “{featured.quote}”
              </blockquote>
              <figcaption className="mt-4 border-t border-primary-foreground/30 pt-3 text-[15px] leading-relaxed">
                <span className="block font-medium text-primary-foreground">{featured.name}</span>
                <span className="mt-1 block text-primary-foreground/85">{featured.school}</span>
              </figcaption>
            </figure>
          ) : null}
        </div>
      </div>
    </section>
  )
}
