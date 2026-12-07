import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const councilRoles = [
  {
    title: "Emerging issues",
    text: "Advise on developments affecting children, parents, schools and family life.",
  },
  {
    title: "Programme relevance",
    text: "Provide constructive perspective on programme themes, priorities and learning needs.",
  },
  {
    title: "Research and evidence",
    text: "Help PATI engage thoughtfully with research, professional practice and emerging knowledge.",
  },
  {
    title: "Technology and society",
    text: "Consider the wider implications of AI, digital platforms and technological change.",
  },
  {
    title: "Parent and community perspectives",
    text: "Keep the concerns and lived experiences of families visible in PATI’s development.",
  },
  {
    title: "Partnerships and public engagement",
    text: "Identify opportunities for meaningful research, collaboration and wider public contribution.",
  },
]

const perspectives = [
  "Child and family wellbeing",
  "Education and school leadership",
  "Parent and community engagement",
  "Digital wellbeing and online safety",
  "AI and emerging technology",
  "Academic research",
  "Public policy",
  "Ethics",
  "Workplace wellbeing",
]

export default function AdvisoryCouncilPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <section className="bg-secondary/30 py-20 md:py-24">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
              Advisory Council
            </p>
            <h1 className="mb-6 font-serif text-4xl font-medium text-primary md:text-5xl">
              International Advisory Council
            </h1>
            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                The Parenting and Technology Institute is establishing an International Advisory Council bringing together independent expertise from across family wellbeing, education, research, technology and public policy.
              </p>
              <p>
                The Council will provide informed challenge, practical perspective and multidisciplinary advice as PATI develops programmes, research and support for parents, schools and organisations.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="mb-6 font-serif text-3xl font-medium text-primary">
              Why the Council exists
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Technology is changing childhood, education and family life rapidly. PATI’s International Advisory Council will help the Institute consider these changes from multiple professional and lived perspectives, keeping its work relevant, responsible and grounded in the realities facing families and communities.
            </p>
          </div>
        </section>

        <section className="bg-secondary/20 py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="mb-8 text-center font-serif text-3xl font-medium text-primary">
              The role of the Council
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {councilRoles.map((role) => (
                <li
                  key={role.title}
                  className="rounded-2xl border border-border bg-white p-6"
                >
                  <h3 className="font-serif text-xl font-medium text-primary">
                    {role.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                    {role.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="mb-6 font-serif text-3xl font-medium text-primary">
              A multidisciplinary perspective
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              The Council is being developed to include perspectives from child and family wellbeing, education and school leadership, parent and community engagement, digital wellbeing and online safety, AI and emerging technology, academic research, public policy, ethics and workplace wellbeing.
            </p>
            <ul className="mt-8 flex flex-wrap justify-center gap-2">
              {perspectives.map((perspective) => (
                <li
                  key={perspective}
                  className="rounded-full border border-border bg-secondary/40 px-3 py-1.5 text-sm text-foreground"
                >
                  {perspective}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pb-16 md:pb-20">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="mb-8 text-center font-serif text-3xl font-medium text-primary">
              Advisory Council members
            </h2>
            <article className="grid items-center gap-8 rounded-2xl border border-border bg-white p-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:p-8">
              <Image
                src="/james-trimble.jpg"
                alt="Dr James Trimble"
                width={176}
                height={176}
                className="mx-auto h-36 w-36 rounded-2xl object-cover"
              />
              <div className="min-w-0 text-center sm:text-left">
                <h3 className="font-serif text-2xl font-medium text-primary">
                  Dr James Trimble
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Education Leader & Advisory Contributor
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                  James is an experienced education leader and Principal of a community college in Wexford, bringing valuable perspective on school leadership, student wellbeing, and the practical challenges facing school communities in the digital age.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="bg-secondary/20 py-12 md:py-16">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="mb-4 font-serif text-2xl font-medium text-primary">
              Working with Institute leadership
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              The Advisory Council will provide independent perspective to the Institute’s leadership as PATI develops its programmes, research and partnerships.
            </p>
            <Link
              href="/leadership"
              className="mt-6 inline-flex rounded-md text-[15px] font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Meet the PATI leadership
            </Link>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              The International Advisory Council is being developed progressively. Confirmed members will be published as appointments are completed. Members advise PATI in their individual professional capacities; membership does not imply endorsement by their employing organisations.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
