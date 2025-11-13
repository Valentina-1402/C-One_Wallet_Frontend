import Link from "next/link"
import { ColumnDef } from "@tanstack/react-table"

import { AdminCustomer, VerificationStatus } from "@/types/types"
import CustomerSchemaDropdown from "@/components/dropdown-menus/CustomerSchemaDropdown"
import { Icons } from "@/components/icons"
import { Badge } from "@/components/ui/badge"

export const renderOrganizationStatus = (status: VerificationStatus) => {
  switch (status) {
    case "approved":
      return (
        <span className="flex items-center text-primary-alternate">
          <Icons.verified className="mr-2 h-4 w-4" /> Verified
        </span>
      )
    case "under review":
      return (
        <span className="flex items-center text-primary-alternate">
          <Icons.awaiting className="mr-2 h-4 w-4" /> Pending...
        </span>
      )
    case "awaiting":
      return (
        <span className="flex items-center text-primary-alternate">
          Unverified
        </span>
      )
    default:
      return <span className="text-red">Rejected</span>
  }
}

export const customer_columns: ColumnDef<AdminCustomer>[] = [
  {
    accessorKey: "firstName",
    header: "Customer Name",
    accessorFn: (row) => `${row?.firstName} ${row?.lastName}`,
  },
  {
    header: "Associated Organiztion",
    cell: ({ row }) => {
      const customer = row.original
      return (
        <Link
          href={`/admin/organizations/${customer?.organization?.id}`}
          className="underline"
        >
          {customer?.organization?.name}
        </Link>
      )
    },
  },
  {
    accessorKey: "email",
    header: "Customer Email",
    accessorFn: (row) => row.email,
  },
  {
    accessorKey: "phoneNumber",
    header: "Phone Number",
    accessorFn: (row) => row.phoneNumber,
  },
  {
    header: "Tier",
    cell: ({row}) => {
      const customer = row.original
      return (
        <Badge>{`Tier ${customer?.tier}`}</Badge>
      )
    }
  },

  {
    id: "actions",
    cell: ({ row }) => {
      const customer = row.original

      return <CustomerSchemaDropdown customer={customer} />
    },
  },
]
