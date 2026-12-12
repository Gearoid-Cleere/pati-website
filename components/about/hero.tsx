import Link from "next/link"
import { Button } from "@/components/ui/button"

export function AboutHero() {
  return (
    <section aria-labelledby="about-hero-heading" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-12 sm:px-8 lg:px-12 lg:pb-10 lg:pt-16">
        <div className="mx-auto max-w-3xl text-center lg:max-w-4xl">
          <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
            ABOUT THE INSTITUTE
          </p>
          <h1
            id="about-hero-heading"
            className="mt-4 text-balance font-serif text-[2rem] font-normal leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Helping families navigate a changing digital world
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            PATI provides accessible, practical and current parent education on technology and AI.
            We help parents move beyond overwhelm, understand what they are dealing with and make
            informed decisions for their own families.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild className="h-11 w-full px-6 text-[15px] sm:w-auto">
              <Link href="#our-approach">Our approach</Link>
            </Button>
            <Button asChild variant="outline" className="h-11 w-full px-6 text-[15px] sm:w-auto">
              <Link href="#founders">Meet the founders</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}