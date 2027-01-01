import { motion } from "framer-motion"
import { SectionHeading } from "@/components/section-heading"
import { services } from "@/lib/data"

export function Services() {
  return (
    <section id="services" className="scroll-mt-16 bg-muted/80 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="What I can build for your business"
          description="In plain words, with work I have already done."
        />

        <ul className="grid gap-x-16 gap-y-12 md:grid-cols-2">
          {services.map((service) => (
            <motion.li
              key={service.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.span
                aria-hidden
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="mb-5 block h-1 origin-left bg-marigold"
              />
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden
                  className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground"
                >
                  <service.icon className="size-5.5" />
                </span>
                <h3 className="font-heading text-xl font-bold">
                  {service.title}
                </h3>
              </div>
              <p className="mt-4 text-lg text-pretty">{service.benefit}</p>
              <p className="mt-3 text-muted-foreground">{service.proof}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                Built with {service.tools}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
