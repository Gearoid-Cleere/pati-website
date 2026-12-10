export function ParentsPresenter() {
  return (
    <section aria-labelledby="parents-presenter-heading" className="bg-secondary py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0 max-w-xl">
            <p className="text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
              MEET YOUR PRESENTER
            </p>
            <h2
              id="parents-presenter-heading"
              className="mt-3 text-balance font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
            >
              A message for parents from Dr Richard Hogan
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Richard explains why parenting around technology has become more complex, and how
              PATI helps parents respond with greater clarity and confidence.
            </p>
            <p className="mt-6 font-serif text-xl font-medium tracking-tight text-foreground">
              Dr Richard Hogan
            </p>
            <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
              Family Psychotherapist and Co-Founder of the Parenting and Technology Institute (PATI)
            </p>
          </div>
          <div className="min-w-0 overflow-hidden rounded-2xl border border-primary/15 bg-card shadow-sm">
            <div className="aspect-video w-full">
              <iframe
                src="https://www.youtube-nocookie.com/embed/psmd2WOLVSA"
                title="A message for parents from Dr Richard Hogan"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
