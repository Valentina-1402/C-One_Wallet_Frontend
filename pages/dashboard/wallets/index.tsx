import React, { useState } from "react"
import { getCustomers } from "@/api/customer/get-customers"
import { wallet_columns } from "@/table-schemas/wallet-schema"

import useCheckOrgVerification from "@/hooks/useCheckOrgVerification"
import { useFilterOptions } from "@/hooks/useFilterOptions"
import { Button } from "@/components/ui/button"
import DataTable from "@/components/ui/data-table/DataTable"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"
import DashboardLayout from "@/components/layouts/DashboardLayout"
import CreateCustomer from "@/components/modals/CreateCustomer"
import { PageHeader } from "@/components/utility/PageHeaderContent"

export default function Wallets() {
  const [isOpen, setIsOpen] = useState(false)
  const { customerFilterOptions, setCustomerFilterOptions } = useFilterOptions()

  useCheckOrgVerification()
  return (
    <DashboardLayout header={<PageHeader title="Customer Wallets" />}>
      <section className="mb-10">
        <Typography variant="h2" className="mb-3 text-primary-foreground">
          Customers
        </Typography>
        <Typography className="text-base text-primary-alternate">
          All existing customer wallet will be displayed here, you can also
          create new customers.
        </Typography>
      </section>
      <DataTable
        kind="customer"
        columns={wallet_columns}
        filterOptions={customerFilterOptions}
        setFilterOptions={setCustomerFilterOptions}
        fetchData={getCustomers}
        queryKey={["customers"]}
        searchKey="firstName"
      >
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button
              className="ml-3 flex items-center text-sm"
              variant="secondary"
              rounded="lg"
            >
              <Icons.plus className="mr-3 h-3 w-3" />
              New Customer
            </Button>
          </DialogTrigger>
          <CreateCustomer close={() => setIsOpen(false)} />
        </Dialog>
      </DataTable>
    </DashboardLayout>
  )
}
