import { useCallback, useEffect, useRef, useState } from "react"
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type PanInfo,
} from "framer-motion"
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react"
import { ScreenshotViewer } from "@/components/screenshot-viewer"
import { cn } from "@/lib/utils"

type Screenshot = { src: string; alt: string; caption: string }

const arrow =
  "absolute top-1/2 z-10 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-marigold text-marigold-ink opacity-0 shadow-lg transition-opacity outline-none focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring group-hover:opacity-100 disabled:pointer-events-none disabled:opacity-0! [@media(hover:none)]:hidden"

/** Small or touch screens, where the screenshots are too small to read. */
const MOBILE = "(max-width: 767px), (hover: none)"

/** Swipe, drag, use the arrows or dots, or press the left and right keys. */
export function ScreenshotCarousel({
  label,
  screenshots,
}: {
  label: string
  screenshots: Screenshot[]
}) {
  const frameRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const indexRef = useRef(0)
  const [index, setIndex] = useState(0)
  const [limit, setLimit] = useState(0)
  const [viewing, setViewing] = useState(false)
  const dragged = useRef(false)
  const reduceMotion = useReducedMotion()
  const x = useMotionValue(0)
  const last = screenshots.length - 1

  /** Each slide starts at the left edge, except the last, which ends at the right. */
  const offsetOf = useCallback((i: number) => {
    const slide = trackRef.current!.children[i] as HTMLElement
    const max = trackRef.current!.scrollWidth - frameRef.current!.clientWidth
    return -Math.min(slide.offsetLeft, max)
  }, [])

  const goTo = (target: number) => {
    const next = Math.max(0, Math.min(last, target))
    indexRef.current = next
    setIndex(next)
    if (reduceMotion) x.set(offsetOf(next))
    else animate(x, offsetOf(next), { type: "spring", bounce: 0.12, duration: 0.6 })
  }

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      setLimit(offsetOf(last))
      x.set(offsetOf(indexRef.current))
    })
    observer.observe(frameRef.current!)
    return () => observer.disconnect()
  }, [last, offsetOf, x])

  const onDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    // A quick flick counts as much as a long drag.
    const travel = offset.x + velocity.x * 0.2
    const enough = frameRef.current!.clientWidth * 0.15
    goTo(index + (travel < -enough ? 1 : travel > enough ? -1 : 0))
  }

  const onSlideClick = (i: number) => {
    if (dragged.current || !window.matchMedia(MOBILE).matches) return
    if (i === index) setViewing(true)
    else goTo(i)
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goTo(index + 1)
        if (e.key === "ArrowLeft") goTo(index - 1)
      }}
    >
      <div className="group relative">
        <div ref={frameRef} className="overflow-hidden rounded-xl">
          <motion.ul
            ref={trackRef}
            drag="x"
            dragConstraints={{ left: limit, right: 0 }}
            dragElastic={0.12}
            dragMomentum={false}
            onPointerDownCapture={() => {
              dragged.current = false
            }}
            onDragStart={() => {
              dragged.current = true
            }}
            onDragEnd={onDragEnd}
            style={{ x }}
            className="relative flex w-full cursor-grab gap-3 select-none active:cursor-grabbing sm:gap-5"
          >
            {screenshots.map((shot, i) => (
              <li
                key={shot.src}
                aria-hidden={i !== index}
                onClick={() => onSlideClick(i)}
                className={cn(
                  "relative w-[90%] shrink-0 transition-opacity duration-500",
                  i !== index && "opacity-40"
                )}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={1600}
                  height={867}
                  draggable={false}
                  className="h-auto w-full rounded-xl border border-input bg-[#05070f]"
                />
                {/* Its click is handled by the slide around it. */}
                {i === index && (
                  <button
                    type="button"
                    aria-label={`Open ${shot.caption} full width`}
                    className="absolute right-2 bottom-2 hidden size-11 place-items-center rounded-full bg-marigold text-marigold-ink shadow-lg outline-none focus-visible:ring-3 focus-visible:ring-ring max-md:grid [@media(hover:none)]:grid"
                  >
                    <Maximize2 aria-hidden className="size-5" />
                  </button>
                )}
              </li>
            ))}
          </motion.ul>
        </div>

        <button
          type="button"
          aria-label="Previous screenshot"
          disabled={index === 0}
          onClick={() => goTo(index - 1)}
          className={cn(arrow, "left-4")}
        >
          <ChevronLeft className="size-6" />
        </button>
        <button
          type="button"
          aria-label="Next screenshot"
          disabled={index === last}
          onClick={() => goTo(index + 1)}
          className={cn(arrow, "right-4")}
        >
          <ChevronRight className="size-6" />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <p aria-live="polite" className="font-medium">
          {screenshots[index].caption}
        </p>
        <div className="flex">
          {screenshots.map((shot, i) => (
            <button
              key={shot.src}
              type="button"
              aria-label={`Show ${shot.caption}`}
              aria-current={i === index || undefined}
              onClick={() => goTo(i)}
              className="group/dot rounded-full px-1 py-3 outline-none focus-visible:ring-3 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  "block h-2 rounded-full transition-all duration-300",
                  i === index
                    ? "w-9 bg-marigold"
                    : "w-4 bg-input group-hover/dot:bg-muted-foreground"
                )}
              />
            </button>
          ))}
        </div>
      </div>

      <ScreenshotViewer
        open={viewing}
        onOpenChange={setViewing}
        screenshots={screenshots}
        index={index}
        onIndexChange={goTo}
      />
    </div>
  )
}
