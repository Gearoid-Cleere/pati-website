import { Button } from "@/components/ui/button"

export function FinalCta() {
  return (
    <section className="border-t border-border/40 bg-muted/30 py-24 lg:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center sm:px-8 lg:px-12">
        <h2 className="font-serif text-[1.9rem] font-normal tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          Ready to join?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Choose how you take part as a parent.
        </p>
        <div className="mt-10">
          <Button asChild className="h-12 px-8 text-[15px]">
            <a href="#access">Join as a parent</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
