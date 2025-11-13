import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva("h-1.5 w-1.5", {
  variants: {
    variant: {
      default: "fill-grey-dull",
      secondary: "fill-grey-dull",
      destructive: "fill-red-500",
      outline: "text-foreground",
      info: "fill-blue-500",
      warning: "fill-yellow-500",
      danger: "fill-secondary-lighter",
      success: "fill-green-500",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  noIcon?: boolean
}

function Badge({
  className,
  variant,
  children,
  noIcon = false,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-x-1.5 rounded-md px-2 py-1 text-xs font-medium capitalize text-gray-900 ring-1 ring-inset ring-gray-200",
        className
      )}
      {...props}
    >
      {!noIcon && (
        <svg
          className={cn(badgeVariants({ variant }))}
          viewBox="0 0 6 6"
          aria-hidden="true"
        >
          <circle cx={3} cy={3} r={3} />
        </svg>
      )}
      {children}
    </span>
  )
}

export { Badge, badgeVariants }
