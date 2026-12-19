import {
  Cpu,
  Shield,
  Gamepad2,
  MessageCircle,
  Users,
  Smartphone,
  MonitorSmartphone,
  HouseHeart,
} from "lucide-react"

const modules = [
  {
    number: "01",
    title: "The Age of Technology",
    description:
      "Understanding the world our children are growing up in, and how technology is shaping childhood. This module sets the context parents need before making everyday decisions.",
    icon: Cpu,
  },
  {
    number: "02",
    title: "Boundaries",
    description:
      "Creating practical and sustainable boundaries at home. How to set limits around technology that families can understand and keep to.",
    icon: Shield,
  },
  {
    number: "03",
    title: "Gaming",
    description:
      "Understanding gaming and developing a balanced approach — including how to think about time, content and family limits.",
    icon: Gamepad2,
  },
  {
    number: "04",
    title: "Pornography",
    description:
      "Helping parents navigate difficult conversations and online exposure, with practical ways to approach one of the most challenging topics in modern parenting.",
    icon: MessageCircle,
  },
  {
    number: "05",
    title: "Bullying",
    description:
      "Understanding and responding to bullying in a connected world. How it can show up online, how it differs from traditional bullying, and how parents can support their child.",
    icon: Users,
  },
  {
    number: "06",
    title: "Social Media & Anxiety",
    description:
      "Exploring the relationship between social media, pressure and wellbeing, and how online life can shape confidence, comparison and everyday mood.",
    icon: Smartphone,
  },
  {
    number: "07",
    title: "Technology & Devices",
    description:
      "Making informed decisions about devices and their use — including when to introduce them, how they are used at home, and the choices that matter most.",
    icon: MonitorSmartphone,
  },
  {
    number: "08",
    title: "Thriving as a Family",
    description:
      "Bringing the learning together to support healthier family life, with practical approaches that support connection, wellbeing and a more balanced relationship with technology.",
    icon: HouseHeart,
  },
]

export function ProgrammeModules() {
  return (
    <section
      id="modules"
      aria-labelledby="tech-savvy-modules-heading"
      className="scroll-mt-24 bg-secondary/20 py-10"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto mb-6 max-w-3xl text-center">
          <h2
            id="tech-savvy-modules-heading"
            className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
          >
            Eight Modules
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            A practical programme covering the technology issues parents are navigating in everyday
            family life.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:gap-6">
          {modules.map((module) => {
            const Icon = module.icon

            return (
              <article
                key={module.number}
                className="rounded-xl border border-border/60 bg-card p-4 sm:p-5 lg:p-6"
              >
                <div className="mb-2 flex items-center gap-3 sm:mb-0 sm:block">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-muted/60 sm:mb-4"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary sm:mb-2">
                    {module.number}
                  </p>
                </div>
                <h3 className="mb-2 font-serif text-xl font-medium tracking-tight text-foreground">
                  {module.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {module.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
