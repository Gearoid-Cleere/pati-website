import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { cn } from "@/lib/utils"

export function RegisterShell({
  eyebrow,
  title,
  year,
  price,
  description,
  balanceTitle = false,
  children,
}: {
  eyebrow?: string
  title: string
  year?: string
  price?: string
  description: string
  balanceTitle?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-xl">
            {eyebrow ? (
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.22em] text-accent">
                {eyebrow}
              </p>
            ) : null}
            <h1
              className={cn(
                "font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl",
                balanceTitle && "text-balance",
              )}
            >
              {title}
            </h1>
            {year ? (
              <p className="mt-5 text-sm font-medium tracking-[0.16em] text-accent sm:tracking-[0.18em]">
                {year}
              </p>
            ) : null}
            {price ? (
              <p className="mt-2 font-serif text-5xl font-normal tracking-tight text-foreground">{price}</p>
            ) : null}
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
            <div className="mt-10">{children}</div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
