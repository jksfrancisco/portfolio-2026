import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Check, Copy, FileDown, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { profile } from "@/lib/data"

const onPanel =
  "border-white/40 bg-transparent text-white hover:bg-white/15 hover:text-white dark:border-white/40 dark:bg-transparent dark:hover:bg-white/15"

function CopyEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")

  useEffect(() => {
    if (status === "idle") return
    const timer = setTimeout(() => setStatus("idle"), 2500)
    return () => clearTimeout(timer)
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <Button variant="outline" size="xl" className={onPanel} onClick={copy}>
      {status === "copied" ? <Check /> : <Copy />}
      <span aria-live="polite">
        {status === "copied"
          ? "Email copied"
          : status === "failed"
            ? "Select the address above"
            : "Copy email"}
      </span>
    </Button>
  )
}

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 px-4 pt-20 sm:px-6 sm:pt-28 lg:px-8">
      <motion.div
        initial={{ clipPath: "inset(12% 8% 12% 8% round 24px)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 24px)" }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-6xl bg-[#2a49c8] px-6 py-16 text-white sm:px-12 sm:py-24"
      >
        <h2 className="max-w-3xl font-heading text-4xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-6xl">
          Have a system to build or a role to fill?
        </h2>
        <p className="mt-6 max-w-xl text-lg text-white/85">
          Business owners, describe the problem in your own words, no technical
          terms needed. Hiring teams, I'm open to remote and onsite roles. Write
          to me at{" "}
          <span className="font-medium break-words text-white select-all">
            {profile.email}
          </span>
          .
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="cta" size="xl" asChild>
            <a href={`mailto:${profile.email}`}>
              <Mail /> Email me
            </a>
          </Button>
          <CopyEmail />
          <Button variant="outline" size="xl" className={onPanel} asChild>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
              <FileDown /> Resume
            </a>
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
