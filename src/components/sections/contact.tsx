import { motion } from "framer-motion"
import { Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/section-heading"
import { LinkedinIcon } from "@/components/icons"
import { profile } from "@/lib/data"

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: profile.linkedin,
    href: profile.linkedinUrl,
  },
  {
    icon: MapPin,
    label: "Location",
    value: profile.location,
    href: undefined,
  },
]

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Open to remote and onsite roles. Reach out and I'll get back to you as soon as possible."
        />

        <div className="grid gap-4 sm:grid-cols-3">
          {channels.map((channel, i) => {
            const Icon = channel.icon
            const content = (
              <Card className="h-full transition-colors hover:bg-card/80">
                <CardContent className="flex flex-col items-start gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-4.5" />
                  </span>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {channel.label}
                    </p>
                    <p className="mt-0.5 text-sm font-medium break-words text-foreground">
                      {channel.value}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )

            return (
              <motion.div
                key={channel.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                {channel.href ? (
                  <a
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                    className="block h-full"
                  >
                    {content}
                  </a>
                ) : (
                  content
                )}
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex justify-center"
        >
          <Button size="lg" asChild>
            <a href={`mailto:${profile.email}`}>
              <Mail data-icon="inline-start" />
              Send me an email
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
