import { useState } from "react"
import { useRouter } from "next/router"
import { useBlacklistCustomer } from "@/api/admin/customer/blacklist-customer"
import { Dialog } from "@radix-ui/react-dialog"
import { Loader2 } from "lucide-react"

import { AdminCustomer } from "@/types/types"
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import BlacklistCustomer from "@/components/admin/modals/BlacklistCustomer"
import { Icons } from "@/components/icons"
import DeleteCustomer from "@/components/modals/DeleteCustomer"
import { SchemaDropdownMenu } from "@/components/utility/SchemaDropdownMenu"

interface PropTypes {
  customer: AdminCustomer
}

export default function CustomerSchemaDropdown({ customer }: PropTypes) {
  const router = useRouter()
  const [isBlacklistCustomerOpen, setIsBlacklistCustomer] = useState(false)
  const [isDeleteCustomerOpen, setIsDeleteCustomerOpen] = useState(false)

  const { mutate, isLoading } = useBlacklistCustomer()
  const handleWhitelist = () => {
    mutate({
      customerId: customer?.id,
      organizationId: customer?.organizationId,
      type: "whiltelist",
    })
  }
  return (
    <>
      <SchemaDropdownMenu modal={false}>
        <DropdownMenuItem
          onClick={() => router.push(`/admin/customers/${customer.id}`)}
        >
          View Information
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {customer?.tier === "0" && (
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/admin/customers/${customer?.id}/review-and-verify-customer-kyc`
              )
            }
          >
            <Icons.checkedBadge className="mr-3 h-4 w-4 text-accent hover:text-blue" />{" "}
            Review / Verify KYC
          </DropdownMenuItem>
        )}
        {customer?.blacklisted ? (
          <DropdownMenuItem onClick={handleWhitelist}>
            {isLoading ? (
              <Loader2 className="mr-3 h-4 w-4 animate-spin" />
            ) : (
              <Icons.check className="mr-3 h-4 w-4 text-accent" />
            )}{" "}
            Whitelist Customer
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem
            onClick={() => {
              setIsBlacklistCustomer(true)
            }}
          >
            <Icons.ban className="mr-3 h-4 w-4 text-accent" /> Blacklist
            Customer
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="hidden">Edit Customer</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => setIsDeleteCustomerOpen(true)}
          className="text-red-foreground focus:bg-secondary-lighter focus:text-red-foreground"
        >
          Delete Customer
        </DropdownMenuItem>
      </SchemaDropdownMenu>
      <Dialog
        open={isBlacklistCustomerOpen}
        onOpenChange={setIsBlacklistCustomer}
      >
        <BlacklistCustomer
          close={() => setIsBlacklistCustomer(false)}
          customer={customer as AdminCustomer}
        />
      </Dialog>
      <Dialog
        open={isDeleteCustomerOpen}
        onOpenChange={setIsDeleteCustomerOpen}
      >
        <DeleteCustomer
          onAdmin
          customer={customer}
          close={() => setIsDeleteCustomerOpen(false)}
        />
      </Dialog>
    </>
  )
}
