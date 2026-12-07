import Image from "next/image"

export function ProgrammeDelivery() {
  return (
    <section aria-labelledby="tech-savvy-presenter-heading" className="bg-background py-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 sm:px-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12 lg:px-12">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[12rem] overflow-hidden rounded-2xl bg-secondary lg:mx-0">
          <Image
            src="/richard-hogan.jpg"
            alt="Dr Richard Hogan, Family Psychotherapist and Co-Founder of the Parenting and Technology Institute"
            fill
            className="object-cover"
            sizes="192px"
          />
        </div>
        <div className="min-w-0 max-w-xl">
          <h2
            id="tech-savvy-presenter-heading"
            className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Dr Richard Hogan
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            Family Psychotherapist, author of Parenting the Screenager and Co-Founder of the
            Parenting and Technology Institute.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-foreground">
            He led Parenting the Tech-Savvy Child.
          </p>
        </div>
      </div>
    </section>
  )
}
