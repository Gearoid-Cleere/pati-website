import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const portraitClass =
  "aspect-[4/5] w-full max-w-sm rounded-2xl object-cover object-center shadow-sm"

export function AboutFounders() {
  return (
    <section
      id="founders"
      aria-labelledby="about-founders-heading"
      className="scroll-mt-24 bg-background py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <p className="text-center text-sm font-medium tracking-[0.16em] text-primary sm:tracking-[0.18em]">
          THE PEOPLE BEHIND PATI
        </p>
        <h2
          id="about-founders-heading"
          className="mx-auto mt-4 max-w-3xl text-balance text-center font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl"
        >
          Founded through complementary expertise
        </h2>

        <div className="mx-auto mt-12 grid max-w-5xl gap-10 md:grid-cols-2 md:gap-8 lg:gap-12">
          <article className="flex flex-col items-center text-center md:items-stretch md:text-left">
            <div className="w-full max-w-sm">
              <Image
                src="/richard-hogan.jpg"
                alt="Portrait of Dr Richard Hogan, Family Psychotherapist and Co-Founder of PATI"
                width={414}
                height={415}
                className={portraitClass}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <h3 className="mt-6 font-serif text-2xl text-foreground">Dr Richard Hogan</h3>
            <p className="mt-2 text-base text-muted-foreground">
              Family Psychotherapist and Co-Founder of the Parenting and Technology Institute (PATI).
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Richard is a family psychotherapist whose work with parents, young people and family
              systems informs PATI&apos;s programme direction—keeping guidance practical, credible and
              grounded in professional experience and lived family life.
            </p>
          </article>

          <article className="flex flex-col items-center text-center md:items-stretch md:text-left">
            <div className="w-full max-w-sm">
              <Image
                src="/garry-cleere.jpg"
                alt="Portrait of Garry Cleere, specialist in end-user computing and learning design"
                width={800}
                height={800}
                className={portraitClass}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <h3 className="mt-6 font-serif text-2xl text-foreground">Garry Cleere</h3>
            <p className="mt-2 text-base text-muted-foreground">
              Programme Manager and Co-Founder of the Parenting and Technology Institute (PATI).
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Garry studied computer science at Trinity College Dublin and holds a Bachelor of
              Science. That technical foundation informs his work in learning design, programme
              architecture and digital delivery—making complex technology issues and research
              understandable, practical and capable of being adopted at scale.
            </p>
          </article>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/leadership"
            className="inline-flex min-h-11 items-center justify-center rounded-md px-3 text-[15px] font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            More about PATI leadership
            <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}