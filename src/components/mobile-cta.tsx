import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FileDown, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { profile } from "@/lib/data"

/** Keeps the two main actions in thumb reach between the hero and contact. */
export function MobileCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScreen = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target)
        else onScreen.delete(entry.target)
      }
      setVisible(onScreen.size === 0)
    })
    for (const id of ["top", "contact"]) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-border bg-background p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
        >
          <Button variant="cta" size="xl" className="flex-1" asChild>
            <a href={`mailto:${profile.email}`}>
              <Mail /> Email me
            </a>
          </Button>
          <Button variant="outline" size="xl" className="flex-1" asChild>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
              <FileDown /> Resume
            </a>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
