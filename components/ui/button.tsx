import * as React from "react"
import { VariantProps, cva } from "class-variance-authority"
import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-white hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border-[1.75px] border-input shadow-button",
        secondary: "bg-secondary text-primary-white hover:bg-secondary/80",
        ghost: "text-primary-alternate",
        link: "underline-offset-4 hover:underline text-primary",
        primary: "bg-blue text-primary-white",
        grey: "bg-stepper text-primary",
        red: "bg-red-light text-red",
        redOutline: "bg-primary-white border-2 border-red text-red",
        success:
          "bg-success-light text-primary-white border-2 border-success-light",
      },
      size: {
        default: "h-10 py-2 px-4",
        sm: "h-9 px-3 rounded-md",
        lg: "h-11 px-8 rounded-2xl py-[25px]",
      },
      rounded: {
        default: "rounded-2xl",
        lg: "rounded-lg",
        xl: "rounded-xl",
        sm: "rounded-sm",
        md: "rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      rounded: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, rounded, children, loading, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className, rounded }))}
        ref={ref}
        {...props}
      >
        {loading ? <Loader2 className="animate-spin" /> : children}
      </button>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
