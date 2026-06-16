// ============================================================
// Card — Reusable Card Component with Sub-Components
// ============================================================
// Flexible card layout using composition pattern.
// Sub-components: Card, CardHeader, CardTitle, CardDescription,
// CardContent, CardFooter
// ============================================================

import type { HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

/**
 * Root card container with border, shadow, and rounded corners.
 */
function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900",
        className
      )}
      {...props}
    />
  )
}

/**
 * Header section of a card. Typically contains CardTitle and CardDescription.
 */
function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col gap-1.5 p-6 pb-0", className)} {...props} />
  )
}

/**
 * Title text inside a card header.
 */
function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-lg font-semibold leading-tight text-zinc-900 dark:text-zinc-50",
        className
      )}
      {...props}
    />
  )
}

/**
 * Subtitle / description text inside a card header.
 */
function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm text-zinc-500 dark:text-zinc-400", className)}
      {...props}
    />
  )
}

/**
 * Main content area of a card.
 */
function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6", className)} {...props} />
}

/**
 * Footer section of a card. Typically for actions/buttons.
 */
function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center gap-2 p-6 pt-0", className)}
      {...props}
    />
  )
}

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }
