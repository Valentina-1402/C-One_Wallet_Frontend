import { useState } from "react"
import { useGetWalletsQuery } from "@/api/wallet/get-wallets"
import { account_columns } from "@/table-schemas/account-schema"
import { Dialog, DialogTrigger } from "@radix-ui/react-dialog"

import { Customer } from "@/types/types"
import { cn } from "@/lib/utils"

import Spinner from "../Spinner"
import { Typography } from "../Typography"
import { Icons } from "../icons"
import CreateWalletAccount from "../modals/CreateWalletAccount"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import BasicDataTable from "../ui/data-table/basic-data-table"
import EmptyState from "../utility/EmptyState"

interface PropTypes {
  data: Customer
}

export default function CustomerAssociatedAccounts({
  data: customer,
}: PropTypes) {
  const [isOpen, setIsOpen] = useState(false)
  const { data, isLoading, isFetching } = useGetWalletsQuery(
    customer?.userId as string
  )
  const returnLoadingStatus = () => {
    if (isLoading || isFetching) {
      return true
    }
    return false
  }
  return (
    <section>
      <Card className="pt-8">
        {data?.wallets?.length ? (
          <CardHeader className="pb-6 pt-0">
            <CardTitle>Accounts ({data?.wallets?.length})</CardTitle>
          </CardHeader>
        ) : null}
        <CardContent
          className={cn("pb-12", data?.wallets.length ? "px-0" : "px-10")}
        >
          {data?.wallets.length ? (
            <BasicDataTable
              kind="account"
              data={data?.wallets}
              columns={account_columns}
            />
          ) : (
            <EmptyState kind="account" />
          )}
          {data?.wallets.length ? (
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <div className="mt-6 flex cursor-pointer items-center px-10">
                  <div className="mr-3 flex h-7 w-7 items-center justify-center rounded-full bg-stepper p-[9px]">
                    <Icons.plus className="h-3 w-3 text-primary-alternate" />
                  </div>
                  <Typography className="text-sm text-grey-alternate">
                    Add a New Account
                  </Typography>
                </div>
              </DialogTrigger>
              <CreateWalletAccount
                customer={customer}
                close={() => setIsOpen(false)}
              />
            </Dialog>
          ) : null}
        </CardContent>
      </Card>
      {returnLoadingStatus() && <Spinner />}
    </section>
  )
}
