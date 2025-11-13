import { HTMLAttributes } from "react"

import { cn } from "@/lib/utils"
import { Typography } from "@/components/Typography"

interface DebitCardHeaderPropsType extends HTMLAttributes<HTMLDivElement> {}

const DebitCardHeader = ({ className, ...props }: DebitCardHeaderPropsType) => {
  return (
    <section
      className={cn("flex items-center justify-between", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-[108px]">
        <div>
          <Typography className="text-grey-alternate">Requested By</Typography>
          <Typography variant="h3">Oluwafemi Fashikun</Typography>
        </div>
        <div>
          <Typography className="text-grey-alternate">Request Date</Typography>
          <Typography variant="h3">29 Mar, 2023</Typography>
        </div>
      </div>
      <div className="flex items-center justify-between gap-[108px]">
        <div>
          <Typography className="text-grey-alternate">
            Available to spend
          </Typography>
          <Typography variant="h3">N800,000.00</Typography>
        </div>
        <div>
          <Typography className="text-grey-alternate">
            Spent this month
          </Typography>
          <Typography variant="h3">- N50,000.00</Typography>
        </div>
      </div>
    </section>
  )
}

export { DebitCardHeader }
