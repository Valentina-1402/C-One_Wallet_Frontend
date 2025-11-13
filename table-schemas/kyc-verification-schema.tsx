import { ColumnDef } from "@tanstack/react-table"
import { cva } from "class-variance-authority"
import { format } from "date-fns"

import { GetKycVerification } from "@/types/types"
import { cn } from "@/lib/utils"
import KycVerificationSchemaDropdown from "@/components/dropdown-menus/KycVerificationSchemaDropdown"
import { Badge } from "@/components/ui/badge"

export const statusColors = cva("", {
  variants: {
    color: {
      pending: "text-grey-alternate",
      approved: "text-black-alternate",
      rejected: "text-red",
    },
  },
})

export const kyc_verification_columns: ColumnDef<GetKycVerification>[] = [
  {
    header: "Date Submitted",
    accessorFn: (row) => format(new Date(+row.createdAt), "PPP"),
  },
  {
    header: "Customer Name",
    accessorFn: (row) =>
      `${row.customer?.firstName ?? "-"} ${row.customer?.lastName ?? "-"}`,
  },
  {
    header: "Current Account Tier",
    cell: ({row: { original: customer }}) => (
      <Badge>{`Tier ${customer?.currentTier}`}</Badge>
    ),
  },
  {
    header: "Upgrade Request",
    cell: ({row: { original: customer }}) => (
      <Badge>{`Tier ${customer?.upgradeTo}`}</Badge>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const kycVerification = row.original
      return (
        <span
          className={cn(
            "capitalize",
            statusColors({ color: kycVerification.status })
          )}
        >
          {kycVerification.status === "pending"
            ? "Pending..."
            : kycVerification.status}
        </span>
      )
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const kycVerification = row.original
      return <KycVerificationSchemaDropdown kycVerfication={kycVerification} />
    },
  },
]
