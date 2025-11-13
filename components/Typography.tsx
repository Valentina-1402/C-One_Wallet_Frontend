import * as React from "react"
import { VariantProps, cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

const typographyVariants = cva("text-primary-foreground", {
  variants: {
    variant: {
      h1: "font-bold text-[32px]",
      h2: "font-semibold text-[24px]",
      h3: "font-semibold text-[18px]",
      "sub-header": "font-semibold text-[16px] leading-[26px]",
      p: "font-medium text-[13px] !leading-[26px]",
      muted: "font-medium text-grey-alternate text-[14px]",
    },
  },
  defaultVariants: {
    variant: "p",
  },
})

export interface TypographyProps
  extends React.HtmlHTMLAttributes<HTMLElement>,
    VariantProps<typeof typographyVariants> {}

const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <p
        className={cn(typographyVariants({ variant, className }))}
        {...props}
      ></p>
    )
  }
)

Typography.displayName = "Typography"

export { Typography, typographyVariants }
