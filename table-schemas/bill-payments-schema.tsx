import { GetBillPayments } from "@/api/admin/bill-payment/get-bill-payments"
import { ColumnDef } from "@tanstack/react-table"
import { cva } from "class-variance-authority"
import { format } from "date-fns"

import { cn, formatAmount } from "@/lib/utils"
import BillPaymemtsSchemaDropdown from "@/components/dropdown-menus/BillPaymentsSchemaDropdown"

const statusColors = cva("", {
  variants: {
    color: {
      completed: "text-black-alternate",
      pending: "text-grey-alternate",
      cancelled: "text-red",
    },
  },
})

export const bill_payment_columns: ColumnDef<GetBillPayments>[] = [
  {
    header: "Date",
    accessorFn: (row) => format(new Date(row.createdAt), "PPP"),
  },
  {
    header: "Payment By",
    accessorFn: (row) => row.paymentBy,
  },
  {
    header: "Associated Wallet",
    accessorFn: (row) => row.associatedWallet,
  },
  {
    header: "Amount",
    accessorFn: (row) => formatAmount(+row.amount),
  },
  {
    header: "Bill Type",
    cell: ({ row: { original } }) => (
      <span className="capitalize">{original.billType}</span>
    ),
  },
  {
    header: "Status",
    cell: ({ row }) => {
      const billPayment = row.original
      return (
        <span
          className={cn(
            "capitalize",
            statusColors({ color: billPayment.status })
          )}
        >
          {billPayment.status}
        </span>
      )
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const billPayments = row.original
      return <BillPaymemtsSchemaDropdown billPayments={billPayments} />
    },
  },
]
