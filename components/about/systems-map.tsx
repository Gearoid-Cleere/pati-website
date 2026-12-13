import Image from "next/image"

const frameworkAlt =
  "Concentric systems framework with children and teens at the centre, surrounded by parents and family; school, workplace and community; society, culture and policy; and technology, social media and artificial intelligence."

export function AboutSystemsMap() {
  return (
    <div className="mt-10 overflow-x-hidden">
      <figure className="mx-auto w-full">
        <div className="rounded-2xl bg-[rgb(253,246,237)] p-2 sm:p-3">
          <Image
            src="/images/about/pati-systems-framework.png"
            alt={frameworkAlt}
            width={1254}
            height={1254}
            sizes="(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) calc(100vw - 4rem), min(1184px, calc(100vw - 6rem))"
            className="mx-auto h-auto w-full"
          />
        </div>
        <div className="mt-1 flex justify-center md:hidden">
          <a
            href="/images/about/pati-systems-framework.png"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center px-3 text-sm text-primary underline decoration-primary/50 underline-offset-4 hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            View framework full size
            <span className="sr-only"> Opens the systems framework image in a new tab.</span>
          </a>
        </div>
        <figcaption className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">
          PATI builds informed, practical support across the systems closest to families.
        </figcaption>
      </figure>
    </div>
  )
}
