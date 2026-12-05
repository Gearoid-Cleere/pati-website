import { parentTestimonials } from "@/lib/parent-testimonials"

export function SchoolsTestimonials() {
  return (
    <section className="bg-background py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto mb-16 max-w-3xl text-center lg:mb-20">
          <h2 className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            What Parents in School Communities Say
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3 lg:gap-10">
          {parentTestimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="flex flex-col rounded-2xl border border-border/60 bg-card p-8 lg:p-10"
            >
              <blockquote className="flex-grow text-[15px] leading-relaxed text-foreground">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="mt-8 border-t border-border/60 pt-5">
                <p className="font-medium text-foreground">{testimonial.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{testimonial.school}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
