import React, { HTMLAttributes } from "react"

import { cn } from "@/lib/utils"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface ComingSoonTooltipProps extends HTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  tooltipMessage?: string
}
const ComingSoonTooltip = ({
  children,
  className,
  tooltipMessage = "Coming Soon",
  ...props
}: ComingSoonTooltipProps) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          className={cn("cursor-not-allowed opacity-40", className)}
          asChild
          {...props}
        >
          <div>{children}</div>
        </TooltipTrigger>
        <TooltipContent>{tooltipMessage}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export default ComingSoonTooltip
