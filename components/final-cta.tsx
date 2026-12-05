import { Button } from "@/components/ui/button"

export function FinalCta() {
  return (
    <section aria-labelledby="registration-open" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl min-w-0 flex-col items-start gap-8 px-6 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-12">
        <div className="min-w-0 max-w-3xl">
          <p className="text-sm font-medium tracking-[0.22em] text-primary-foreground/80">
            REGISTRATION IS OPEN
          </p>
          <h2
            id="registration-open"
            className="mt-3 font-serif text-[2rem] font-normal tracking-tight sm:text-4xl"
          >
            Join Parenting in the Age of AI
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-primary-foreground/90">
            Choose the route that applies to you—register independently, through a participating
            school, or through your workplace.
          </p>
        </div>
        <Button
          asChild
          variant="secondary"
          className="h-12 w-full shrink-0 bg-primary-foreground px-8 text-[15px] text-primary hover:bg-primary-foreground/90 sm:w-auto"
        >
          <a href="#access">Choose how to join</a>
        </Button>
      </div>
    </section>
  )
}
