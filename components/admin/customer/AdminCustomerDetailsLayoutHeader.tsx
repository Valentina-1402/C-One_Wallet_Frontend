import { useState } from "react"
import Link from "next/link"
import { useBlacklistCustomer } from "@/api/admin/customer/blacklist-customer"

import { AdminCustomer } from "@/types/types"
import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { Dialog } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Typography } from "@/components/Typography"
import BlacklistCustomer from "@/components/admin/modals/BlacklistCustomer"
import { Icons } from "@/components/icons"
import {
  DetailsHeader,
  DetailsLeft,
  DetailsLeftIcon,
  DetailsLeftTexts,
  DetailsRight,
} from "@/components/layouts/DetailsHeader"
import DeleteCustomer from "@/components/modals/DeleteCustomer"

type AdminCustomerDetailsLayoutHeaderPropsType = {
  data: AdminCustomer
  className?: string
}
const AdminCustomerDetailsLayoutHeader = ({
  data,
  className,
}: AdminCustomerDetailsLayoutHeaderPropsType) => {
  const [isBlacklistCustomerOpen, setIsBlacklistCustomer] = useState(false)
  const [isDeleteCustomerOpen, setIsDeleteCustomerOpen] = useState(false)
  const { mutate, isLoading } = useBlacklistCustomer()
  const handleWhitelist = () => {
    mutate({
      customerId: data?.id,
      organizationId: data?.organizationId,
      type: "whiltelist",
    })
  }
  return (
    <DetailsHeader className={cn("mb-[58px] mt-12", className)}>
      <DetailsLeft>
        <DetailsLeftIcon className="rounded-full">
          <Icons.wallets className="h-6 w-6 text-red" />
        </DetailsLeftIcon>
        <DetailsLeftTexts>
          <div className="flex items-center">
            <Typography variant="h2">
              {data?.firstName} {data?.lastName}
            </Typography>
            <Separator
              orientation="vertical"
              className="mx-4 h-8 border border-input"
            />
            <div className="flex items-center gap-2">
              <div
                style={{ backgroundColor: "#F2F2F2" }}
                className="flex h-7 w-7 items-center justify-center rounded-full"
              >
                <Icons.buildings className="h-3 w-3 text-grey" />
              </div>
              <Typography className="text-grey-alternate">
                Test Organization
              </Typography>
            </div>
          </div>
          <Typography className="mt-1 flex items-center text-grey-alternate">
            KYC Status
            <span className="ml-2 text-primary-alternate">
              Tier {data?.tier}
            </span>
          </Typography>
        </DetailsLeftTexts>
      </DetailsLeft>
      <DetailsRight className="items-center gap-3">
        {data?.blacklisted ? (
          <Typography className="text-xs font-semibold text-red">
            Blacklisted
          </Typography>
        ) : null}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={
                  data?.blacklisted
                    ? handleWhitelist
                    : () => setIsBlacklistCustomer(true)
                }
                variant="outline"
                loading={isLoading}
              >
                {data?.blacklisted ? (
                  <Icons.check className="h-4 w-4 text-primary-alternate" />
                ) : (
                  <Icons.ban className="h-4 w-4 text-primary-alternate hover:text-red" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {data?.blacklisted ? "Whitelist" : "Blacklist"} Customer
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={() => setIsDeleteCustomerOpen(true)}
                variant="outline"
              >
                <Icons.trash className="h-4 w-4 text-red hover:text-red" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Delete Customer</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </DetailsRight>
      <Dialog
        open={isBlacklistCustomerOpen}
        onOpenChange={setIsBlacklistCustomer}
      >
        <BlacklistCustomer
          close={() => setIsBlacklistCustomer(false)}
          customer={data as AdminCustomer}
        />
      </Dialog>
      <Dialog
        open={isDeleteCustomerOpen}
        onOpenChange={setIsDeleteCustomerOpen}
      >
        <DeleteCustomer
          onAdmin
          close={() => setIsDeleteCustomerOpen(false)}
          customer={data as AdminCustomer}
        />
      </Dialog>
    </DetailsHeader>
  )
}

export { AdminCustomerDetailsLayoutHeader }
