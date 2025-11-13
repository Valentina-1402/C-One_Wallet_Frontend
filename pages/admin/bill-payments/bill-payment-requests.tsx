import { useGetBillPaymentRequests } from "@/api/admin/bill-payment/get-bill-payment-requests"
import { bill_payment_columns } from "@/table-schemas/bill-payments-schema"

import { useFilterOptions } from "@/hooks/useFilterOptions"
import { Button } from "@/components/ui/button"
import DataTable from "@/components/ui/data-table/DataTable"
import Spinner from "@/components/Spinner"
import { Icons } from "@/components/icons"
import BillPaymentsLayout from "@/components/layouts/BillPaymentsLayout"
import Filter from "@/components/utility/Filter"

export default function BillPaymentRequests() {
  const { organizationFilterOptions, setOrganizationFilterOptions } =
    useFilterOptions()
  const { data: billPaymentRequests, isLoading } = useGetBillPaymentRequests()
  return (
    <BillPaymentsLayout>
      {/* <section className="my-12">
        <Filter
          setFilterOptions={setOrganizationFilterOptions}
          filterOptions={organizationFilterOptions}
          kind="bill payment requests"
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
          kind="admin-bill-payment-requests"
          data={billPaymentRequests}
          columns={bill_payment_columns}
        />
      )} */}
    </BillPaymentsLayout>
  )
}
