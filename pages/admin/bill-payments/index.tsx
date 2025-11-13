import { useGetBillPayments } from "@/api/admin/bill-payment/get-bill-payments"
import { bill_payment_columns } from "@/table-schemas/bill-payments-schema"

import { useFilterOptions } from "@/hooks/useFilterOptions"
import { Button } from "@/components/ui/button"
import DataTable from "@/components/ui/data-table/DataTable"
import Spinner from "@/components/Spinner"
import { Icons } from "@/components/icons"
import BillPaymentsLayout from "@/components/layouts/BillPaymentsLayout"
import Filter from "@/components/utility/Filter"

export default function BillPayments() {
  const { organizationFilterOptions, setOrganizationFilterOptions } =
    useFilterOptions()
  const { data: billPayments, isLoading } = useGetBillPayments()
  return (
    <BillPaymentsLayout>
      {/* <section className="my-12">
        <Filter
          setFilterOptions={setOrganizationFilterOptions}
          filterOptions={organizationFilterOptions}
          kind="bill payments"
        >
          <Button
            className="ml-3 flex items-center text-sm"
            variant="outline"
            rounded="lg"
          >
            <Icons.download className="mr-3 h-3 w-3" />
            Export All
          </Button>
        </Filter>
      </section>
      {isLoading ? (
        <Spinner />
      ) : (
        <DataTable
          kind="admin-bill-payments"
          data={billPayments}
          columns={bill_payment_columns}
        />
      )} */}
    </BillPaymentsLayout>
  )
}
