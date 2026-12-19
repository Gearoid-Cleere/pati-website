export function OrganisationsPrivacy() {
  return (
    <section aria-labelledby="organisation-privacy-heading" className="bg-background py-8 lg:py-10">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="rounded-2xl border border-primary/25 bg-card px-5 py-5 sm:px-8 sm:py-6">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            PRIVATE AND EMPLOYEE-LED
          </p>
          <h2
            id="organisation-privacy-heading"
            className="mt-3 max-w-3xl text-balance font-serif text-[1.65rem] font-normal tracking-tight text-foreground sm:text-3xl"
          >
            Participation stays with the individual employee
          </h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-foreground sm:text-base">
            Participation is voluntary. Employees who choose to join use the private organisation
            route, register directly with PATI and pay PATI directly. PATI manages the participant
            journey.
          </p>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-foreground sm:text-base">
            PATI collects each participant’s name and email so it can provide access and programme
            communications. The organisation registration does not send the employer a list of who
            registered or what they paid.
          </p>
        </div>
      </div>
    </section>
  )
}
