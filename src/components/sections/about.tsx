import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/section-heading"
import { profile } from "@/lib/data"

const stats = [
  { label: "Years of experience", value: "5+" },
  { label: "Client & production projects", value: "15+" },
  { label: "Sectors delivered in", value: "Fintech, Gov, EdTech" },
  { label: "Role", value: "Full Stack + UI/UX" },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="About" title="Professional overview" />

        <div className="grid gap-10 lg:grid-cols-5">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base leading-relaxed text-muted-foreground lg:col-span-3"
          >
            {profile.overview}
          </motion.p>

          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
              >
                <Card className="h-full justify-center">
                  <CardContent className="text-center">
                    <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {stat.label}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
