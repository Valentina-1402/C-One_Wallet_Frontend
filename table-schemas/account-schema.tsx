import { ColumnDef } from "@tanstack/react-table"

import { Wallet } from "@/types/types"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Typography } from "@/components/Typography"
import AccountSchemaDropdown from "@/components/dropdown-menus/AccountSchemaDropdown"
import { Icons } from "@/components/icons"
import { convertCurrency } from "@/lib/utils"

export const account_columns: ColumnDef<Wallet>[] = [
  {
    header: "Account Name",
    accessorFn: (row) => row.accountName ?? "-",
  },
  {
    header: "Account Type",
    cell: ({ row }) => {
      const account = row.original
      return (
        <span className="flex items-center gap-3">
          Tier {account.customer.tier}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button className="h-4 p-0" variant="ghost">
                  <Icons.circleInfo className="h-4 w-4 cursor-pointer" />
                </Button>
              </TooltipTrigger>
              <TooltipContent
                className="border-l-0"
                side="right"
                avoidCollisions
              >
                <Typography className="text-[13px] text-primary-white">
                  This account type allows you receive up to <br />
                  <span className="font-semibold">N50,000.00</span> daily limit.
                  Upgrade account to <br /> Tier 2 to increase daily limits on
                  transactions.
                </Typography>
                <TooltipArrow />
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </span>
      )
    },
  },
  {
    header: "Bank Name",
    accessorFn: (row) => row.walletProviders?.[0]?.providerBankName,
  },
  {
    header: "Account Number",
    accessorFn: (row) => row.walletProviders?.[0]?.accountNumber,
  },
  {
    header: "Account Balance",
    accessorFn: (row) => convertCurrency(+row?.balance),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const account = row.original

      return <AccountSchemaDropdown account={account} />
    },
  },
]
