import { cn } from "@/lib/utils"

type CupMarkProps = {
  className?: string
  compact?: boolean
}

export function CupMark({ className, compact = false }: CupMarkProps) {
  return (
    <span className={cn("cup-mark", compact && "cup-mark--compact", className)}>
      <span className="cup-mark__name">DIH</span>
      <span className="cup-mark__meta" aria-hidden="true">
        CUP / 26
      </span>
    </span>
  )
}
