import { useState } from "react"

import { Wallet } from "@/types/types"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"

import CreateAccountLimit from "../modals/CreateAccountLimit"
import { Dialog } from "../ui/dialog"
import { convertCurrency } from "@/lib/utils"

type AccountBalance = {
  data: Wallet
}

type TierData = {
  maxAvailableBalance: number | string;
  maxSingleDeposit: number | string;
  maxSingleWithdrawal: number | string;
  maxDailyCumulativeDebit: number | string; 
}
const returnTierData = (tier: string): TierData | undefined => {
  switch (tier) {
    case "1":
      return {
        maxAvailableBalance: convertCurrency(300000),
        maxSingleDeposit: convertCurrency(50000),
        maxSingleWithdrawal: convertCurrency(50000),
        maxDailyCumulativeDebit: convertCurrency(150000)
      };
    case "2":
      return {
        maxAvailableBalance: convertCurrency(500000),
        maxSingleDeposit: convertCurrency(100000),
        maxSingleWithdrawal: convertCurrency(100000),
        maxDailyCumulativeDebit: convertCurrency(250000)
      };
    case "3":
      return {
        maxAvailableBalance: "No Limits",
        maxSingleDeposit: convertCurrency(5000000),
        maxSingleWithdrawal: convertCurrency(1000000),
        maxDailyCumulativeDebit: convertCurrency(5000000)
      }
    default:
      break;
  }
}

export const AccountBalance = ({ data: wallet }: AccountBalance) => {
  const [isCreateLimitOpen, setIsCreateLimitOpen] = useState(false)
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between border-b border-input pb-4">
        <div>
          <CardTitle className="mb-1 font-medium text-grey-alternate">
            Account Balance
          </CardTitle>
          <Typography className="text-[28px] font-semibold">
            {convertCurrency(+wallet?.balance)}
          </Typography>
        </div>
        <div>
          <Typography className="text-base">{convertCurrency(+wallet?.balance)}</Typography>
          <Typography className="text-sm text-grey-alternate">
            Book Balance
          </Typography>
        </div>
      </CardHeader>
      <CardContent className="space-y-5 py-[65px]">
        <div className="grid grid-cols-2">
          <div>
            <Typography className="text-grey-alternate">
              Maximum Available Balance
            </Typography>
            <Typography variant="h2" className="font-medium">
              {returnTierData(wallet?.customer?.tier)?.maxAvailableBalance}
            </Typography>
          </div>
          <div>
            <Typography className="text-grey-alternate">
              Max Single Deposit
            </Typography>
            <Typography variant="h2" className="font-medium">
            {returnTierData(wallet?.customer?.tier)?.maxSingleDeposit}
            </Typography>
          </div>
        </div>
        <div className="grid grid-cols-2">
          <div>
            <Typography className="text-grey-alternate">
              Max Single Withdrawal
            </Typography>
            <Typography variant="h2" className="font-medium">
            {returnTierData(wallet?.customer?.tier)?.maxSingleWithdrawal}
            </Typography>
          </div>
          <div>
            <Typography className="text-grey-alternate">
              Max Daily Cumulative Debit
            </Typography>
            <Typography variant="h2" className="font-medium">
              {returnTierData(wallet?.customer?.tier)?.maxDailyCumulativeDebit}
            </Typography>
          </div>
        </div>
      </CardContent>
      <CardFooter className="hidden border-t border-input">
        <div className="mt-6 flex cursor-not-allowed items-center opacity-40">
          <Icons.penToSquare className="mr-4 h-4 w-4 text-grey" />
          <Typography className="text-sm text-primary-foreground">
            Change Account Limits
          </Typography>
        </div>
      </CardFooter>
      <Dialog open={isCreateLimitOpen} onOpenChange={setIsCreateLimitOpen}>
        <CreateAccountLimit />
      </Dialog>
    </Card>
  )
}
