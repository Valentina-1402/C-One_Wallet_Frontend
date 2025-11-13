import React, { useContext, useEffect, useState } from "react"
import { useRouter } from "next/router"
import { GeneralContext } from "@/context/GeneralContext"

import { cn } from "@/lib/utils"

import { Typography } from "../Typography"
import { Icons } from "../icons"
import CreateCustomer from "../modals/CreateCustomer"
import CreateWalletAccount from "../modals/CreateWalletAccount"
import { Button } from "../ui/button"
import { Dialog, DialogTrigger } from "../ui/dialog"

interface EmptyState {
  kind?: string
}
export default function EmptyState({ kind }: EmptyState) {
  const router = useRouter()
  const onAdmin = router.pathname.startsWith("/admin")
  const { customer } = useContext(GeneralContext)
  const [isOpen, setIsOpen] = useState(false)
  const [header, setHeader] = useState("")
  const [text, setText] = useState("")
  const RenderStateContent = () => {
    switch (kind) {
      case "customer":
        return (
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button
                className="flex items-center text-sm"
                variant="secondary"
                rounded="lg"
              >
                <Icons.plus className="mr-3 h-3 w-3" />
                New Customer
              </Button>
            </DialogTrigger>
            <CreateCustomer close={() => setIsOpen(false)} />
          </Dialog>
        )
      case "account":
        return (
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="text-sm" variant="secondary" rounded="lg">
                Create Account
              </Button>
            </DialogTrigger>
            <CreateWalletAccount
              customer={customer}
              close={() => setIsOpen(false)}
            />
          </Dialog>
        )

      default:
        return null
    }
  }

  useEffect(() => {
    switch (kind) {
      case "customer":
        setText("Try creating a customer account to see them here")
        setHeader("Nothing to see here at the moment")
        break
      case "account":
        setText("Create a wallet account for customer")
        setHeader("No accounts created yet")
        break
      case "audit":
        setHeader("There are no logs yet")
      case "organization-transaction":
      case "wallet-transaction":
        setText("Start spending to view all transactions here")
        setHeader("Nothing to see here yet")
        break
      case "admin-customers":
        setText("You’ll find all customers of an organization here")
        setHeader("Nothing to see here at the moment")
        break
      case "admin-wallets":
        setText(
          "You’ll find all customer wallets accross all organizations here"
        )
        setHeader("Nothing to see here at the moment")
        break
      case "admin-transactions":
        setText("You’ll find all transactions across all organizations here")
        setHeader("Nothing to see here at the moment")
        break
      case "admin-pos-terminals":
        setText("You’ll find all POS Terminals here")
        setHeader("Nothing to see here at the moment")
        break
      case "admin-terminal-requests":
        setText("You’ll find all POS Terminal requests here")
        setHeader("Nothing to see here at the moment")
        break
      case "admin-nuban":
        setText(
          "You’ll find All customer bank transfers initiated across all organizations on CafeOne here"
        )
        setHeader("Nothing to see here at the moment")
        break
      case "admin-bill-payments":
        setText("You’ll find all bill payments here")
        setHeader("Nothing to see here at the moment")
        break
      case "admin-bill-payment-requests":
        setText("You’ll find all bill payment requests here")
        setHeader("Nothing to see here at the moment")
        break
      case "admin-kyc-verification":
        setText("You’ll find all customer KYC verification here")
        setHeader("Nothing to see here at the moment")
        break
      case "admin-users":
        setText("You’ll find all users here")
        setHeader("Nothing to see here at the moment")
        break
      default:
        setHeader("Nothing to see here at the moment")
        break
    }
  }, [kind])
  return (
    <div
      className={cn(
        onAdmin ? "flex h-[250px] items-center justify-center text-center" : ""
      )}
    >
      <div>
        <Typography
          className={`mb-3 text-primary-foreground ${
            kind === "orgMembers" ? "px-10" : ""
          }`}
          variant="h3"
        >
          {header}
        </Typography>
        <Typography
          className={cn(
            "text-base text-grey-alternate",
            kind === "wallet-transaction" ? "mb-0" : "mb-10"
          )}
        >
          {text}
        </Typography>
        <RenderStateContent />
      </div>
    </div>
  )
}
