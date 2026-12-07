const included = [
  "Autumn Parenting the Tech-Savvy Child recordings",
  "Four live Parenting in the Age of AI evenings",
  "Spring programme recordings",
  "Relevant programme access until 30 June 2027",
]

export function ParentsEntitlement() {
  return (
    <section aria-labelledby="parents-entitlement-heading" className="bg-secondary/20 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <h2
            id="parents-entitlement-heading"
            className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            What your registration includes
          </h2>
          <ul className="mt-6 space-y-2">
            {included.map((item) => (
              <li key={item} className="text-[15px] leading-relaxed text-foreground">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
            The registration method and price depend on the route selected above. The workplace
            price is available only through the organisation-specific invitation supplied by your
            workplace.
          </p>
        </div>
      </div>
    </section>
  )
}
