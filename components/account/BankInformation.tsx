import { useState } from "react"
import { useRouter } from "next/router"

import { Customer, Wallet } from "@/types/types"
import { cn } from "@/lib/utils"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"
import DisabledInput from "@/components/utility/DisabledInput"

import CreateWalletAccount from "../modals/CreateWalletAccount"
import { Dialog } from "../ui/dialog"
import { Separator } from "../ui/separator"

type BankInformationTypes = {
  customer?: Customer
  wallet: Wallet
}
type BankInformationPropTypes = {
  data: BankInformationTypes
  kind?: "admin" | "user"
}
export const BankInformation = ({
  data: { wallet, customer },
  kind,
}: BankInformationPropTypes) => {
  const router = useRouter()
  const [isCreateWalletOpen, setIsCreateWalletOpen] = useState(false)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-medium text-grey-alternate">
          Bank Information
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Typography className="text-primary-forground text-lg">
          {wallet?.walletProviders[0]?.providerAccountName}
        </Typography>
        <div className="mb-3 mt-8 flex items-center justify-between">
          <Typography className="text-base text-primary-foreground">
            Bank Name
          </Typography>
          <DisabledInput
            value={wallet?.walletProviders[0]?.providerBankName}
            buttonContent={<Icons.copy className="h-4 w-4 text-grey" />}
          />
        </div>
        <div className="flex items-center justify-between">
          <Typography className="text-base text-primary-foreground">
            Account Number
          </Typography>
          <DisabledInput
            value={wallet?.walletProviders[0]?.accountNumber}
            buttonContent={<Icons.copy className="h-4 w-4 text-grey" />}
          />
        </div>
      </CardContent>
      <CardFooter
        className={cn(
          "border-t border-input",
          kind === "admin" ? "hidden" : "flex"
        )}
      >
        {kind === "admin" ? (
          <div className="mt-6 flex justify-between">
            <div className="flex cursor-pointer items-center">
              <Icons.penToSquare className="mr-4 h-4 w-4 text-grey" />
              <Typography className="text-sm text-primary-foreground">
                Edit Account Information
              </Typography>
            </div>
            <Separator
              orientation="vertical"
              className="h-8 border-input bg-input"
            />
            <div
              onClick={() =>
                router.push(`/admin/wallets/${wallet.walletId}/transactions`)
              }
              className="flex cursor-pointer items-center"
            >
              <Icons.transactions className="mr-4 h-4 w-4 text-grey" />
              <Typography className="text-sm text-primary-foreground">
                View Transactions
              </Typography>
            </div>
          </div>
        ) : (
          <div
            onClick={() =>
              wallet?.status !== "blocked" ? setIsCreateWalletOpen(true) : null
            }
            className={cn(
              "mt-6 flex items-center",
              wallet?.status === "blocked"
                ? "cursor-not-allowed"
                : "cursor-pointer"
            )}
          >
            <Icons.penToSquare className="mr-4 h-4 w-4 text-grey" />
            <Typography className="text-sm text-primary-foreground">
              Edit Account Information
            </Typography>
          </div>
        )}
      </CardFooter>
      <Dialog open={isCreateWalletOpen} onOpenChange={setIsCreateWalletOpen}>
        <CreateWalletAccount
          customer={customer}
          wallet={wallet}
          close={() => setIsCreateWalletOpen(false)}
        />
      </Dialog>
    </Card>
  )
}
