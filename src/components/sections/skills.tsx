import { motion } from "framer-motion"
import { SectionHeading } from "@/components/section-heading"
import { skills } from "@/lib/data"

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="What I work with"
          description="The tools behind the work, and what each group is for." />

        <dl>
          {skills.map((group) => (
            <motion.div
              key={group.category}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ staggerChildren: 0.035 }}
              className="grid gap-3 border-t border-input py-5 sm:grid-cols-[17rem_1fr] sm:gap-8"
            >
              <dt className="flex gap-3">
                <group.icon
                  aria-hidden
                  className="mt-1 size-5 shrink-0 text-primary"
                />
                <span>
                  <span className="font-heading text-lg font-semibold">
                    {group.category}
                  </span>
                  <span className="mt-0.5 block text-sm text-pretty text-muted-foreground">
                    {group.plain}
                  </span>
                </span>
              </dt>
              <dd className="flex flex-wrap content-start items-start gap-2">
                {group.items.map((item) => (
                  <motion.span
                    key={item}
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      show: { opacity: 1, x: 0 },
                    }}
                    className="rounded-md bg-secondary px-3 py-1.5"
                  >
                    {item}
                  </motion.span>
                ))}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}
