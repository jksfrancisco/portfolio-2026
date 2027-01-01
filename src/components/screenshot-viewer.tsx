import { useRef, useState, type MouseEvent, type TouchEvent } from "react"
import { flushSync } from "react-dom"
import { ChevronLeft, ChevronRight, XIcon } from "lucide-react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

type Screenshot = { src: string; alt: string; caption: string }

const control =
  "grid size-12 place-items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-marigold disabled:opacity-30"

/** Full-width view for phones: tap to zoom, swipe or use the arrows to move. */
export function ScreenshotViewer({
  open,
  onOpenChange,
  screenshots,
  index,
  onIndexChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  screenshots: Screenshot[]
  index: number
  onIndexChange: (index: number) => void
}) {
  const areaRef = useRef<HTMLDivElement>(null)
  const touchStart = useRef<number | null>(null)
  const [zoomedSrc, setZoomedSrc] = useState<string | null>(null)
  const shot = screenshots[index]
  const zoomed = zoomedSrc === shot.src
  const last = screenshots.length - 1

  const toggleZoom = (e: MouseEvent<HTMLButtonElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    // A keyboard press has no position, so it zooms to the middle.
    const across = e.detail ? (e.clientX - box.left) / box.width : 0.5
    const down = e.detail ? (e.clientY - box.top) / box.height : 0.5
    flushSync(() => setZoomedSrc(zoomed ? null : shot.src))
    const area = areaRef.current!
    area.scrollLeft = across * area.scrollWidth - area.clientWidth / 2
    area.scrollTop = down * area.scrollHeight - area.clientHeight / 2
  }

  const onTouchEnd = (e: TouchEvent) => {
    if (touchStart.current === null || zoomed) return
    const travel = e.changedTouches[0].clientX - touchStart.current
    touchStart.current = null
    if (travel < -50 && index < last) onIndexChange(index + 1)
    if (travel > 50 && index > 0) onIndexChange(index - 1)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setZoomedSrc(null)
        onOpenChange(next)
      }}
    >
      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        className="top-0 left-0 flex h-dvh max-h-none w-full max-w-none translate-x-0 translate-y-0 flex-col overflow-hidden rounded-none bg-[#05070f] p-0 text-white"
      >
        <div className="flex items-center justify-between py-2 pr-2 pl-4">
          <DialogTitle className="not-sr-only font-medium">
            {shot.caption}
          </DialogTitle>
          <DialogPrimitive.Close aria-label="Close" className={control}>
            <XIcon className="size-6" />
          </DialogPrimitive.Close>
        </div>

        <div
          ref={areaRef}
          className="flex min-h-0 flex-1 overflow-auto overscroll-contain"
          onTouchStart={(e) => {
            // Two fingers means pinch zoom, not a swipe.
            touchStart.current =
              e.touches.length === 1 ? e.touches[0].clientX : null
          }}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            aria-label={zoomed ? "Zoom out" : "Zoom in"}
            onClick={toggleZoom}
            className={cn(
              "m-auto block shrink-0 outline-none focus-visible:ring-3 focus-visible:ring-marigold",
              zoomed ? "w-[250%]" : "w-full"
            )}
          >
            <img
              src={shot.src}
              alt={shot.alt}
              width={1600}
              height={867}
              draggable={false}
              className={cn(
                "h-auto w-full",
                !zoomed && "max-h-[calc(100dvh-8rem)] object-contain"
              )}
            />
          </button>
        </div>

        <div className="flex items-center justify-between p-2">
          <button
            type="button"
            aria-label="Previous screenshot"
            disabled={index === 0}
            onClick={() => onIndexChange(index - 1)}
            className={control}
          >
            <ChevronLeft className="size-6" />
          </button>
          <p className="text-sm text-white/75">
            {zoomed ? "Tap to zoom out" : "Tap the picture to zoom in"}
          </p>
          <button
            type="button"
            aria-label="Next screenshot"
            disabled={index === last}
            onClick={() => onIndexChange(index + 1)}
            className={control}
          >
            <ChevronRight className="size-6" />
          </button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
