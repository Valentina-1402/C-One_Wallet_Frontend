import { ColumnDef } from "@tanstack/react-table"

import { GetAdminWallet } from "@/types/types"
import AdminWalletSchemaDropdown from "@/components/dropdown-menus/AdminWalletSchemaDropdown"
import { Badge } from "@/components/ui/badge"
import { convertCurrency } from "@/lib/utils"

export const admin_wallet_columns: ColumnDef<GetAdminWallet>[] = [
  {
    accessorKey: "accountName",
    header: "Account Name",
    accessorFn: (row) => row.accountName ?? "-",
  },
  {
    header: "Customer Name",
    accessorFn: (row) => row?.customer?.name || "-",
  },
  {
    header: "Associated Organization",
    accessorFn: (row) => row.organization?.name,
  },
  {
    header: "Account Type",
    cell: ({ row }) => {
      const account = row.original
      return (
        <Badge>
          Tier {account.customer?.tier}
        </Badge>
      )
    },
  },
  {
    header: "Bank Name",
    accessorFn: (row) => row.walletProviders?.[0]?.providerBankName ?? "-",
  },
  {
    header: "Account Balance",
    accessorFn: (row) => convertCurrency(+row.balance),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const wallet = row.original

      return <AdminWalletSchemaDropdown wallet={wallet} />
    },
  },
]
