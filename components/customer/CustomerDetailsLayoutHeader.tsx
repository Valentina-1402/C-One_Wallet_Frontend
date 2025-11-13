import { useState } from "react"
import dynamic from "next/dynamic"

import { AdminCustomer, Customer } from "@/types/types"
import { cn } from "@/lib/utils"

import Spinner from "../Spinner"
import { Typography } from "../Typography"
import { Icons } from "../icons"
import {
  DetailsHeader,
  DetailsLeft,
  DetailsLeftIcon,
  DetailsLeftTexts,
  DetailsRight,
} from "../layouts/DetailsHeader"
import DeleteCustomer from "../modals/DeleteCustomer"
import { Button } from "../ui/button"
import { Dialog, DialogTrigger } from "../ui/dialog"

type CustomerDetailsLayoutHeaderPropsType = {
  data: Customer | AdminCustomer
  className?: string
}
const CustomerDetailsLayoutHeader = ({
  data,
  className,
}: CustomerDetailsLayoutHeaderPropsType) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isDeleteCustomerOpen, setIsDeleteCustomerOpen] = useState(false)
  const DynamicUpdateCustomer = dynamic(
    () => import("../modals/UpdateCustomer"),
    {
      loading: () => <Spinner text="Loading create customer" />,
    }
  )
  return (
    <DetailsHeader className={cn("mb-[58px] mt-12", className)}>
      <DetailsLeft>
        <DetailsLeftIcon className="rounded-full">
          <Icons.wallets className="h-6 w-6 text-red" />
        </DetailsLeftIcon>
        <DetailsLeftTexts>
          <Typography variant="h2">
            {data?.firstName} {data?.lastName}
          </Typography>
          <Typography className="mt-1 text-sm text-grey-alternate">
            {data?.phone?.phoneNumber ?? "N/A"}
            <span className="ml-3 border-l border-input pl-3">
              {data?.email ?? "N/A"}
            </span>
          </Typography>
        </DetailsLeftTexts>
      </DetailsLeft>
      <DetailsRight>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="mr-3 text-sm" variant="outline">
              Edit Details
            </Button>
          </DialogTrigger>
          <DynamicUpdateCustomer
            close={() => setIsOpen(false)}
            customer={data as Customer}
          />
        </Dialog>
        <Button onClick={() => setIsDeleteCustomerOpen(true)} variant="outline">
          <Icons.trash className="h-4 w-4 text-grey hover:text-red" />
        </Button>
      </DetailsRight>
      <Dialog
        open={isDeleteCustomerOpen}
        onOpenChange={setIsDeleteCustomerOpen}
      >
        <DeleteCustomer
          customer={data as Customer}
          close={() => setIsDeleteCustomerOpen(false)}
        />
      </Dialog>
    </DetailsHeader>
  )
}

export { CustomerDetailsLayoutHeader }
