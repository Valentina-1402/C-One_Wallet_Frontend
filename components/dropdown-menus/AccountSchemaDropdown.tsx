import { useContext, useState } from "react"
import { useRouter } from "next/router"
import { GeneralContext } from "@/context/GeneralContext"

import { Wallet } from "@/types/types"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Icons } from "@/components/icons"

import UpgradeAccountTier from "../modals/UpgradeAccountTier"
import { Button } from "../ui/button"
import { Dialog } from "../ui/dialog"
import { findLatestCreatedAt } from "@/lib/utils"

interface PropTypes {
  account: Wallet
}

export default function AccountSchemaDropdown({ account }: PropTypes) {
  const router = useRouter()
  const { customer } = useContext(GeneralContext)
  const [isUpgradeTierAccountOpen, setIsUpgradeTierAccountOpen] =
    useState(false)

  const showUpgradeAccountTier = () => {
    if (!customer?.kycs) return false

    const currentKyc = findLatestCreatedAt(customer.kycs);

    if (!currentKyc) return true;
    
    if (currentKyc?.upgradeTo === "3") return false;
    
    if (currentKyc?.status === "pending") return false;
    
    return true
  }
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-8 w-8 rounded-sm border-grey-dropdown p-0"
        >
          <span className="sr-only">Open menu</span>
          <Icons.moreHorizontal className="h-4 w-4 text-primary-alternate" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          className="rounded-lg hover:bg-accent-foreground"
          onClick={() =>
            router.push(
              `/dashboard/wallets/${customer?.id}/associated-accounts/${account.walletId}`
            )
          }
        >
          <Icons.eye className="mr-3 h-4 w-4 text-grey-alternate" />
          View account details
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {showUpgradeAccountTier() && (
          <DropdownMenuItem
            onClick={() => {
              setIsUpgradeTierAccountOpen(true)
            }}
            className="rounded-lg hover:bg-accent-foreground"
          >
            <Icons.up className="mr-3 h-4 w-4 text-accent hover:text-blue" />{" "}
            Upgrade Account Tier
          </DropdownMenuItem>
        )}
        {showUpgradeAccountTier() && <DropdownMenuSeparator />}
        <DropdownMenuItem className="rounded-lg hover:bg-accent-foreground">
          <Icons.transactions className="mr-3 h-4 w-4 text-grey-alternate" />{" "}
          View Transactions
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="rounded-lg text-red-foreground hover:bg-secondary-lighter">
          <Icons.trash className="mr-3 h-4 w-4 text-red" /> Delete Account
        </DropdownMenuItem>
      </DropdownMenuContent>
      <Dialog
        open={isUpgradeTierAccountOpen}
        onOpenChange={setIsUpgradeTierAccountOpen}
      >
        <UpgradeAccountTier account={account} close={() => setIsUpgradeTierAccountOpen(false)} />
      </Dialog>
    </DropdownMenu>
  )
}
