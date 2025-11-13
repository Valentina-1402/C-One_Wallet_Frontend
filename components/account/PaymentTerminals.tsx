import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"
import { HTMLAttributes } from "react"

interface PaymentTerminalsProps extends HTMLAttributes<HTMLDivElement> {}

export const PaymentTerminals = ({ className, ...props }: PaymentTerminalsProps) => {
  return (
    <Card className={className} {...props}>
      <CardHeader>
        <CardTitle className="font-medium text-grey-alternate">
          Payment Terminals
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 border-b border-input pb-6">
          <div className="flex items-center">
            <Icons.terminal className="mr-4 h-6 w-6 text-grey" />
            <Typography className="text-base">Terminal Name 1</Typography>
          </div>

          <div className="flex items-center justify-end">
            <Icons.chevronRight className="h-3 w-3 text-grey" />
          </div>
        </div>
        <div className="grid grid-cols-2 border-b border-input py-6">
          <div className="flex items-center">
            <Icons.terminal className="mr-4 h-6 w-6 text-grey" />
            <Typography className="text-base">Terminal Name 2</Typography>
          </div>
          <div className="flex items-center justify-end">
            <Icons.chevronRight className="h-3 w-3 text-grey" />
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex cursor-pointer items-center">
          <div className="mr-3 flex h-7 w-7 items-center justify-center rounded-full bg-stepper p-[9px]">
            <Icons.plus className="h-3 w-3 text-primary-alternate" />
          </div>
          <Typography className="text-sm">Request a new terminal</Typography>
        </div>
      </CardFooter>
    </Card>
  )
}
