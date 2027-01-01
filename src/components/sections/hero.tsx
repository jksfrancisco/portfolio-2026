import { motion } from "framer-motion"
import { FileDown, Mail, MapPin } from "lucide-react"
import { IdBadge } from "@/components/id-badge"
import { Button } from "@/components/ui/button"
import { profile } from "@/lib/data"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section
      id="top"
      className="flex min-h-[calc(100svh-2rem)] overflow-x-clip"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 pb-12 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:px-8 lg:pb-0">
        <div className="self-center pt-24 lg:pb-12">
          <h1 className="font-heading text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.95] font-extrabold tracking-[-0.035em]">
            {["James Kheil", "Francisco"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.1em]">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: i * 0.1, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <p className="mt-6 max-w-xl text-xl text-pretty text-muted-foreground sm:text-2xl">
              Software engineer. I build websites and business systems that
              replace paperwork and manual work, from first design to launch.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="cta" size="xl" asChild>
                <a href={`mailto:${profile.email}`}>
                  <Mail /> Email me
                </a>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  <FileDown /> Resume
                </a>
              </Button>
              <Button variant="ghost" size="xl" asChild>
                <a href="#services">What I can build</a>
              </Button>
            </div>

            <p className="mt-8 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              {profile.location}. Open to remote and onsite roles.
            </p>
          </motion.div>
        </div>

        <IdBadge />
      </div>
    </section>
  )
}
