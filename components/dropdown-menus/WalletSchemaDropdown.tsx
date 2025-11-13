import { useState } from "react"
import { useRouter } from "next/router"
import { Dialog } from "@radix-ui/react-dialog"

import { Customer } from "@/types/types"
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Icons } from "@/components/icons"
import CreateWalletAccount from "@/components/modals/CreateWalletAccount"
import DeleteCustomer from "@/components/modals/DeleteCustomer"
import UpdateCustomer from "@/components/modals/UpdateCustomer"
import { SchemaDropdownMenu } from "@/components/utility/SchemaDropdownMenu"

interface PropTypes {
  customer: Customer
}

export default function WalletSchemaDropdown({ customer }: PropTypes) {
  const router = useRouter()
  const [isCreateWalletOpen, setIsCreateWalletOpen] = useState(false)
  const [isUpdateCustomerOpen, setIsUpdateCustomerOpen] = useState(false)
  const [isDeleteCustomerOpen, setIsDeleteCustomerOpen] = useState(false)
  return (
    <>
      <SchemaDropdownMenu modal={false}>
        <DropdownMenuItem
          onClick={() => router.push(`/dashboard/wallets/${customer.id}`)}
        >
          View Details
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => {
            setIsCreateWalletOpen(true)
          }}
        >
          <Icons.buildingColumns className="mr-3 h-4 w-4 text-grey-alternate" />{" "}
          Create an Account
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            router.push(`/dashboard/wallets/${customer.id}/transactions`)
          }
        >
          <Icons.transactions className="mr-3 h-4 w-4 text-grey-alternate" />{" "}
          View Transactions
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => setIsUpdateCustomerOpen(true)}>
          Edit Customer Details
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => setIsDeleteCustomerOpen(true)}
          className="text-red-foreground focus:bg-secondary-lighter focus:text-red-foreground"
        >
          Delete Customer
        </DropdownMenuItem>
      </SchemaDropdownMenu>
      <Dialog open={isCreateWalletOpen} onOpenChange={setIsCreateWalletOpen}>
        <CreateWalletAccount
          customer={customer}
          close={() => setIsCreateWalletOpen(false)}
        />
      </Dialog>
      <Dialog
        open={isUpdateCustomerOpen}
        onOpenChange={setIsUpdateCustomerOpen}
      >
        <UpdateCustomer
          customer={customer}
          close={() => setIsUpdateCustomerOpen(false)}
        />
      </Dialog>
      <Dialog
        open={isDeleteCustomerOpen}
        onOpenChange={setIsDeleteCustomerOpen}
      >
        <DeleteCustomer
          customer={customer}
          close={() => setIsDeleteCustomerOpen(false)}
        />
      </Dialog>
    </>
  )
}
