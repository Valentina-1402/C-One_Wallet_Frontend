import { HTMLAttributes, useState } from "react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

import NubanTransferFundsForm from "../Forms/NubanTransferFundsForm"
import TransferFundsForm from "../Forms/TransferFundsForm"
import { Icons } from "../icons"
import PayBills from "../modals/PayBills"
import RequestDebitCard from "../modals/RequestDebitCard"
import RequestPaymentTerminal from "../modals/RequestPaymentTerminal"
import TransferFunds from "../modals/TransferFunds"
import UpgradeAccountTier from "../modals/UpgradeAccountTier"
import { Dialog } from "../ui/dialog"
import { UtilityDropdownMenuTrigger } from "./UtilityDropdownMenuTrigger"
import { Wallet } from "@/types/types"

interface TransferFundsDropdownProps extends HTMLAttributes<HTMLDivElement> {
  data: Wallet
}

export const TransferFundsDropdown = ({
  data,
  className,
  ...props
}: TransferFundsDropdownProps) => {
  const [dropdownIsOpen, setDropdownIsopen] = useState(false)
  const [isPayBillsOpen, setIsPayBillsOpen] = useState(false)
  const [isRequestDebitCardOpen, setIsRequestDebitCardOpen] = useState(false)
  const [isRequestPaymentTerminalOpen, setIsRequestPaymentTerminalOpen] =
    useState(false)
  const [isUpgradeTierAccountOpen, setIsUpgradeTierAccountOpen] =
    useState(false)
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className={className} {...props}>
      <DropdownMenu open={dropdownIsOpen} onOpenChange={setDropdownIsopen}>
        <UtilityDropdownMenuTrigger label="Transfer Funds" />
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            onClick={() => {
              setIsOpen(true)
              setDropdownIsopen(false)
            }}
            className="hidden rounded-lg hover:bg-accent-foreground"
          >
            <Icons.transfer className="mr-3 h-4 w-4 text-grey-alternate" />
            Transfer Funds
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              setIsPayBillsOpen(true)
              setDropdownIsopen(false)
            }}
            className="rounded-lg hover:bg-accent-foreground"
          >
            <Icons.receipt className="mr-3 h-4 w-4 text-grey-alternate" />
            Pay Bills
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              setIsRequestDebitCardOpen(true)
              setDropdownIsopen(false)
            }}
            className="rounded-lg hover:bg-accent-foreground"
          >
            <Icons.creditCard className="mr-3 h-4 w-4 text-grey-alternate" />
            Request Debit Card
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              setIsRequestPaymentTerminalOpen(true)
              setDropdownIsopen(false)
            }}
            className="rounded-lg hover:bg-accent-foreground"
          >
            <Icons.terminal className="mr-3 h-4 w-4 text-grey-alternate" />
            Request Payment Terminal
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              setIsUpgradeTierAccountOpen(true)
              setDropdownIsopen(false)
            }}
            className="rounded-lg hover:bg-accent-foreground"
          >
            <Icons.up className="mr-3 h-4 w-4 text-grey-alternate" />
            Upgrade Account Tier
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="rounded-lg hover:bg-accent-foreground">
            <Icons.download className="mr-3 h-4 w-4 text-grey-alternate" />
            Export Account (Excel)
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="rounded-lg text-red-foreground hover:bg-secondary-lighter">
            Delete Account
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={isPayBillsOpen} onOpenChange={setIsPayBillsOpen}>
        <PayBills close={() => setIsPayBillsOpen(false)} />
      </Dialog>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <TransferFunds
          internalTransferForm={
            <TransferFundsForm close={() => setIsOpen(false)} />
          }
          externalTransferForm={
            <NubanTransferFundsForm close={() => setIsOpen(false)} />
          }
          close={() => setIsOpen(false)}
        />
      </Dialog>
      <Dialog
        open={isRequestDebitCardOpen}
        onOpenChange={setIsRequestDebitCardOpen}
      >
        <RequestDebitCard close={() => setIsRequestDebitCardOpen(false)} />
      </Dialog>
      <Dialog
        open={isRequestPaymentTerminalOpen}
        onOpenChange={setIsRequestPaymentTerminalOpen}
      >
        <RequestPaymentTerminal
          close={() => setIsRequestPaymentTerminalOpen(false)}
        />
      </Dialog>
      <Dialog
        open={isUpgradeTierAccountOpen}
        onOpenChange={setIsUpgradeTierAccountOpen}
      >
        <UpgradeAccountTier account={data} close={() => setIsUpgradeTierAccountOpen(false)} />
      </Dialog>
    </div>
  )
}
