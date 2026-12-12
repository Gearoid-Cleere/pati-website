import { AboutSystemsMap } from "@/components/about/systems-map"

export function AboutSystemsApproach() {
  return (
    <section
      id="our-approach"
      aria-labelledby="about-systems-heading"
      className="scroll-mt-24 bg-secondary/20 py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          OUR SYSTEMS-BASED APPROACH
        </p>
        <h2
          id="about-systems-heading"
          className="mt-4 max-w-3xl text-balance font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl"
        >
          Families do not experience technology in isolation
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          <p>
            Technology, social media and AI influence children through the connected systems around
            them—their families, schools, communities and wider society. Parents are also supported,
            or left unsupported, through their workplaces and the institutions around them.
          </p>
          <p>
            PATI works through these systems to build shared understanding, practical capability and
            a more consistent response. We work directly with parents and through schools,
            workplaces and organisations because meaningful change is more likely when families are
            supported by the wider systems of which they are part.
          </p>
        </div>
        <AboutSystemsMap />
        <p className="mx-auto mt-10 max-w-3xl text-center text-base font-medium leading-relaxed text-foreground sm:text-lg">
          The systems that shape the challenge are also the systems through which we can respond.
        </p>
      </div>
    </section>
  )
}