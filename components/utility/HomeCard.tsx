import { HTMLAttributes } from "react"

import { addCommasToNumber, convertCurrency, formatAmount } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"

interface HomeCard extends HTMLAttributes<HTMLDivElement> {
  label: string
  value: number
  tooltipMessage?: string
  isBalance?: boolean
}
export const HomeCard = ({
  label,
  value,
  tooltipMessage,
  isBalance,
  ...props
}: HomeCard) => (
  <Card {...props}>
    <CardContent className={"space-y-[30px] p-6"}>
      <div className="flex items-center gap-2">
        <Typography className="text-sm">{label}</Typography>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div>
                <Icons.circleInfo className="h-4 w-4 text-primary-alternate" />
              </div>
            </TooltipTrigger>
            <TooltipContent>{tooltipMessage}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <Typography variant="h3">
        {value
          ? isBalance
            ? convertCurrency(value)
            : addCommasToNumber(value)
          : 0}
      </Typography>
    </CardContent>
  </Card>
)
