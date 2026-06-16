// ============================================================
// Avatar — User Avatar with Initials Fallback
// ============================================================
// Displays initials when no image URL is provided.
// Supports multiple sizes.
// ============================================================

import type { HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

const sizeMap = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
} as const

type AvatarSize = keyof typeof sizeMap

// --- Avatar Root ---
interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  size?: AvatarSize
}
function Avatar({ className, size = "md", ...props }: AvatarProps) {
  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full",
        sizeMap[size],
        className
      )}
      {...props}
    />
  )
}

// --- Avatar Image ---
interface AvatarImageProps extends HTMLAttributes<HTMLImageElement> {
  src?: string
  alt: string
}
function AvatarImage({ className, src, alt, ...props }: AvatarImageProps) {
  if (!src) return null
  return (
    <img
      src={src}
      alt={alt}
      className={cn("h-full w-full object-cover", className)}
      {...props}
    />
  )
}

// --- Avatar Fallback (initials) ---
interface AvatarFallbackProps extends HTMLAttributes<HTMLDivElement> {
  initials: string
}
function AvatarFallback({
  className,
  initials,
  ...props
}: AvatarFallbackProps) {
  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center bg-indigo-100 font-medium text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300",
        className
      )}
      {...props}
    >
      {initials}
    </div>
  )
}

export { Avatar, AvatarImage, AvatarFallback }
