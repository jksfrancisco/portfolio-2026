import { motion } from "framer-motion"
import { SectionHeading } from "@/components/section-heading"
import { skills } from "@/lib/data"

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="What I work with" />

        <dl>
          {skills.map((group) => (
            <motion.div
              key={group.category}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ staggerChildren: 0.035 }}
              className="grid gap-3 border-t border-input py-5 sm:grid-cols-[12rem_1fr] sm:gap-8"
            >
              <dt className="font-heading text-lg font-semibold">
                {group.category}
              </dt>
              <dd className="flex flex-wrap gap-2">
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
