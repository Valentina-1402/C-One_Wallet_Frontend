import { useRouter } from "next/router"

import { GetAdminWallet } from "@/types/types"
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Icons } from "@/components/icons"
import { SchemaDropdownMenu } from "@/components/utility/SchemaDropdownMenu"

type PropTypes = {
  wallet: GetAdminWallet
}

export default function AdminWalletSchemaDropdown({ wallet }: PropTypes) {
  const router = useRouter()
  return (
    <SchemaDropdownMenu modal={false}>
      <DropdownMenuItem
        onClick={() => router.push(`/admin/wallets/${wallet?.walletId}`)}
      >
        <Icons.eye className="mr-3 h-4 w-4 text-grey-alternate" />
        View account details
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        onClick={() =>
          router.push(`/admin/wallets/${wallet?.walletId}/transactions`)
        }
      >
        <Icons.transactions className="mr-3 h-4 w-4 text-grey-alternate" /> View
        Transactions
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem>
        <Icons.freeze className="mr-3 h-4 w-4 text-grey-alternate" /> Debit
        Unfreeze/Freeze
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem className="text-red-foreground focus:bg-secondary-lighter focus:text-red-foreground">
        <Icons.trash className="mr-3 h-4 w-4 text-red" /> Delete Account
      </DropdownMenuItem>
    </SchemaDropdownMenu>
  )
}
