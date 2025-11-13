import { ColumnDef } from "@tanstack/react-table"

import { AdminOrganizations, VerificationStatus } from "@/types/types"
import { AvatarComp } from "@/components/ui/AvatarComp"
import OrganizationSchemaDropdown from "@/components/dropdown-menus/OrganizationSchemaDropdown"
import { Icons } from "@/components/icons"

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
    case "pending":
      return (
        <span className="flex items-center text-primary-alternate">
          {status === "awaiting" ? "Unverified" : "Pending"}
        </span>
      )
    default:
      return <span className="text-red">Rejected</span>
  }
}

export const organization_columns: ColumnDef<AdminOrganizations>[] = [
  {
    id: "icon",
    header: () => (
      <div
        style={{ backgroundColor: "#F2F2F2" }}
        className="flex h-7 w-7 items-center justify-center rounded-full"
      >
        <Icons.buildings className="h-3 w-3 text-grey" />
      </div>
    ),
    cell: ({ row }) => {
      const organization = row.original
      return (
        <AvatarComp
          name={organization.name}
          color="#F2F2F2"
          size="28"
          fgColor="#626262"
          maxInitials={1}
        />
      )
    },
  },
  {
    accessorKey: "name",
    header: "Organization Name",
    accessorFn: (row) => `${row?.name}`,
  },
  {
    header: "Total Users",
    accessorFn: (row) => row.totalOrgMembers,
  },
  {
    header: "Total Customers",
    accessorFn: (row) => row.totalCustomers,
  },
  {
    header: "KYC Status",

    cell: ({ row }) => {
      const organization = row.original

      return renderOrganizationStatus(organization.verificationStatus)
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const organization = row.original

      return <OrganizationSchemaDropdown organization={organization} />
    },
  },
]
