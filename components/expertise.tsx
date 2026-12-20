import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Expertise() {
  return (
    <section aria-labelledby="expertise-heading" className="bg-secondary/20 py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-center gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
          <div className="relative mx-auto w-full max-w-[16rem] md:mx-0 md:max-w-sm">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-secondary">
              <Image
                src="/richard-hogan.jpg"
                alt="Dr Richard Hogan"
                fill
                className="object-cover object-center"
                sizes="(min-width: 768px) 320px, 256px"
              />
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
              EXPERT PARENT EDUCATION
            </p>
            <h2
              id="expertise-heading"
              className="mt-3 text-balance font-serif text-[1.75rem] font-normal tracking-tight text-foreground sm:text-4xl"
            >
              Practical guidance grounded in family life
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg lg:mt-4">
              PATI combines family psychotherapy, learning design and practical parent education to
              help families respond to technology with greater understanding and confidence.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg lg:mt-4">
              Founded by Dr Richard Hogan and Garry Cleere, PATI works directly with parents and
              through schools and organisations.
            </p>
            <p className="mt-4 font-medium text-foreground">Dr Richard Hogan</p>
            <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
              Family Psychotherapist and Co-Founder of the Parenting and Technology Institute (PATI).
            </p>
            <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Button asChild variant="outline" className="h-12 px-6 text-[15px]">
                <Link href="/about">About the Institute</Link>
              </Button>
              <Link
                href="/leadership"
                className="inline-flex min-h-11 items-center rounded-md text-[15px] font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Meet PATI’s leadership
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
