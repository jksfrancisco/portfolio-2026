import { motion } from "framer-motion"

/** Section title that rises out of a mask the first time it is seen. */
export function SectionHeading({
  title,
  description,
}: {
  title: string
  description?: string
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="mb-12 max-w-2xl"
    >
      <h2 className="overflow-hidden pb-1 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        <motion.span
          className="block"
          variants={{ hidden: { y: "110%" }, show: { y: 0 } }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.span>
      </h2>
      {description && (
        <p className="mt-3 text-lg text-muted-foreground">{description}</p>
      )}
    </motion.div>
  )
}
