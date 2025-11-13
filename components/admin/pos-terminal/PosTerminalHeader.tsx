import { HTMLAttributes } from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Typography } from "@/components/Typography"

interface PosTerminalHeaderPropsType extends HTMLAttributes<HTMLDivElement> {}

const PosTerminalHeader = ({
  className,
  ...props
}: PosTerminalHeaderPropsType) => {
  return (
    <section
      className={cn("flex items-center justify-between", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-[108px]">
        <div>
          <Typography className="text-grey-alternate">Terminal Name</Typography>
          <Typography variant="h3">Payed POS</Typography>
        </div>
        <div>
          <Typography className="text-grey-alternate">
            Total Payments
          </Typography>
          <Typography variant="h3">N800,000.00</Typography>
        </div>
      </div>
      <div className="flex items-center justify-between gap-[108px]">
        <div>
          <Typography className="text-grey-alternate">
            Failed transactions
          </Typography>
          <Typography variant="h3">0</Typography>
        </div>
        <Button rounded="xl" variant="secondary">
          Deactivate POS
        </Button>
      </div>
    </section>
  )
}

export { PosTerminalHeader }
