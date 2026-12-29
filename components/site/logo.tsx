import { cn } from "@/lib/utils"

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-7", className)}
    >
      <rect x="1" y="1" width="30" height="30" rx="8" className="fill-card stroke-border" strokeWidth="1.5" />
      <path d="M9 22 16 8l7 14" className="stroke-primary" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.5 17h9" className="stroke-foreground" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-lg font-semibold tracking-tight text-foreground">
        Adbin<span className="text-primary">Pay</span>
      </span>
    </span>
  )
}
