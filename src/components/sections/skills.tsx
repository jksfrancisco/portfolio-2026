import { motion } from "framer-motion"
import {
  Code2,
  LayoutTemplate,
  Server,
  PenTool,
  Database,
  Wrench,
  Workflow,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SectionHeading } from "@/components/section-heading"
import { skills } from "@/lib/data"

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  Languages: Code2,
  "Front-End": LayoutTemplate,
  "Back-End": Server,
  "UI/UX Design": PenTool,
  Databases: Database,
  "DevOps & Tools": Wrench,
  Methods: Workflow,
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 bg-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Technical skill set"
          description="A full-stack toolkit spanning front-end craftsmanship, back-end architecture, and the UI/UX process that ties them together."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => {
            const Icon = icons[group.category] ?? Code2
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              >
                <Card className="h-full transition-colors hover:bg-card/80">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-sm">
                      <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="size-4" />
                      </span>
                      {group.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <Badge key={item} variant="secondary">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
