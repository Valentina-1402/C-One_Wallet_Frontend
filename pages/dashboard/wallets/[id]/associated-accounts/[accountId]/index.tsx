import { useRouter } from "next/router"
import { useCustomerQuery } from "@/api/customer/get-customer"
import { useGetWalletQuery } from "@/api/wallet/get-wallet"
import { useUnblockWalletMutation } from "@/api/wallet/unblock-wallet"

import { Customer, Wallet } from "@/types/types"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import { AccountBalance } from "@/components/account/AccountBalance"
import { BankInformation } from "@/components/account/BankInformation"
import { DebitCards } from "@/components/account/DebitCards"
import { PaymentTerminals } from "@/components/account/PaymentTerminals"
import { TransferFundsDropdown } from "@/components/dropdown-menus/TransferFundsDropdown"
import { Icons } from "@/components/icons"
import DashboardLayout from "@/components/layouts/DashboardLayout"
import {
  DetailsHeader,
  DetailsLeft,
  DetailsLeftIcon,
  DetailsLeftTexts,
  DetailsRight,
} from "@/components/layouts/DetailsHeader"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"
import ComingSoonTooltip from "@/components/utility/ComingSoonTooltip"

export default function AssociatedAccount() {
  const router = useRouter()
  const { id, accountId } = router.query
  const { data: customer } = useCustomerQuery(id as string)
  const { data: wallet, isLoading: fetchingWallet } = useGetWalletQuery(
    accountId as string
  )
  const { mutate: unblockWallet, isLoading: unblockingWallet } =
    useUnblockWalletMutation()
  const handleUnblockWallet = () => {
    unblockWallet({ accountNumber: wallet?.internalAccountId as string })
  }
  return (
    <DashboardLayout
      header={
        <PageHeaderWithLink
          href={`/dashboard/wallets/${id}/associated-accounts`}
          title="Back to Associated Accounts"
        />
      }
    >
      {fetchingWallet && <Spinner />}
      <DetailsHeader className="mb-[58px]">
        <DetailsLeft>
          <DetailsLeftIcon className="rounded-full bg-accent-foreground">
            <Icons.buildingColumns className="h-6 w-6 text-primary-alternate" />
          </DetailsLeftIcon>
          <DetailsLeftTexts>
            <Typography variant="h2">{wallet?.accountName}</Typography>
            <Typography className="mt-1 text-sm text-grey-alternate">
              Account Tier {customer?.tier}
            </Typography>
          </DetailsLeftTexts>
        </DetailsLeft>
        <DetailsRight className="items-center">
          {wallet?.status !== "blocked" ? (
            <>
              <TransferFundsDropdown data={wallet as Wallet} />
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      onClick={() =>
                        router.push(
                          `/dashboard/wallets/${id}/associated-accounts/${wallet?.walletId}/freeze-wallet?wallet=${wallet?.internalAccountId}`
                        )
                      }
                      className="ml-4 h-11 py-[12.5px]"
                      variant="outline"
                    >
                      <Icons.freeze className="h-5 w-5 text-grey hover:text-blue" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <Typography className="text-[12px] text-primary-white">
                      Freeze Wallet
                    </Typography>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </>
          ) : (
            <Button
              className="text-sm"
              rounded="lg"
              variant="secondary"
              size="lg"
              loading={unblockingWallet}
              onClick={handleUnblockWallet}
            >
              Unfreeze Wallet
            </Button>
          )}
        </DetailsRight>
      </DetailsHeader>
      <section
        className={cn(
          "grid grid-cols-1 gap-6 lg:grid-cols-2",
          wallet?.status === "blocked" ? "opacity-40" : ""
        )}
      >
        <BankInformation
          data={{
            customer: customer as Customer,
            wallet: wallet as Wallet,
          }}
        />
        <AccountBalance data={wallet as Wallet} />
        <ComingSoonTooltip>
          <DebitCards />
        </ComingSoonTooltip>
        <ComingSoonTooltip>
          <PaymentTerminals />
        </ComingSoonTooltip>
        
      </section>
      {unblockingWallet && <Spinner text="Unfreezing Account..." />}
    </DashboardLayout>
  )
}
