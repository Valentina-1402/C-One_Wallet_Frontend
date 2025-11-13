import { ColumnDef } from "@tanstack/react-table"

import { Customer } from "@/types/types"
import WalletSchemaDropdown from "@/components/dropdown-menus/WalletSchemaDropdown"
import { cn, findLatestCreatedAt } from "@/lib/utils"
import { statusColors } from "./kyc-verification-schema"

export const wallet_columns: ColumnDef<Customer>[] = [
  {
    accessorKey: "firstName",
    header: "Customer Name",
    accessorFn: (row) => `${row?.firstName} ${row.lastName}`,
  },
  {
    accessorKey: "phoneNumber",
    header: "Phone Number",
    accessorFn: (row) => row?.phoneNumber ?? "-",
  },
  {
    accessorKey: "associatedAccounts",
    header: "Total Wallets",
    accessorFn: (row) => row.associatedAccounts,
  },
  {
    accessorKey: "tier",
    header: "KYC Status",

    cell: ({ row }) => {
      const customer = row.original
      if (!customer?.kycs) return;

      const currentKyc = findLatestCreatedAt(customer?.kycs)
      
      if (!currentKyc) {
        return <span className="text-grey-dull">Not Submitted</span>
      }

      return (
        <span
          className={cn(
            "capitalize",
            statusColors({ color: currentKyc.status })
          )}
        >
          {currentKyc.status === "pending"
            ? `Tier ${currentKyc?.upgradeTo} - Pending...`
            : `Tier ${currentKyc?.upgradeTo} - ${currentKyc.status}`}
        </span>
      )
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const customer = row.original

      return <WalletSchemaDropdown customer={customer} />
    },
  },
]
