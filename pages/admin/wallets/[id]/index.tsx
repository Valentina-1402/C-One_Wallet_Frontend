import Link from "next/link"
import { useRouter } from "next/router"
import { useGetWallet } from "@/api/admin/wallet/get-wallet"
import {
  GetAdminWalletTransactionsResponse,
  useGetAdminWalletTransactions,
} from "@/api/admin/wallet/get-wallet-transactions"
import { admin_wallet_transaction_columns } from "@/table-schemas/admin-wallet-transactions-schema"

import { Wallet as WalletType } from "@/types/types"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import BasicDataTable from "@/components/ui/data-table/basic-data-table"
import { Separator } from "@/components/ui/separator"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import { AccountBalance } from "@/components/account/AccountBalance"
import { BankInformation } from "@/components/account/BankInformation"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { SingleWalletHeader } from "@/components/admin/wallet/SingleWalletHeader"
import { Icons } from "@/components/icons"
import ComingSoonTooltip from "@/components/utility/ComingSoonTooltip"
import EmptyState from "@/components/utility/EmptyState"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function Wallet() {
  const router = useRouter()
  const { id } = router.query
  const { data: wallet, isLoading } = useGetWallet(id as string)
  const { data: transactions, isLoading: fetchingTransactions } =
    useGetAdminWalletTransactions(id as string, {
      page: 1,
      limit: 4,
    })
  return (
    <AdminDashboardLayout>
      {isLoading && <Spinner />}
      <section className="my-11">
        <PageHeaderWithLink
          href="/admin/wallets"
          title="Back to Accounts/Wallets"
        />
      </section>
      <SingleWalletHeader wallet={wallet?.data as WalletType} />
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <BankInformation
          kind="admin"
          data={{ wallet: wallet?.data as WalletType }}
        />
        <AccountBalance data={wallet?.data as WalletType} />
        <Card className="col-span-2 pt-8">
          {transactions?.data?.data?.length ? (
            <CardHeader className="pb-6 pt-0">
              <CardTitle>Transactions</CardTitle>
            </CardHeader>
          ) : null}
          <CardContent
            className={cn(
              "pb-6",
              transactions?.data?.data?.length ? "px-0" : "px-10"
            )}
          >
            {fetchingTransactions ? (
              <Spinner />
            ) : transactions?.data?.data?.length ? (
              <BasicDataTable
                kind="wallet-transaction"
                data={
                  transactions?.data
                    .data as GetAdminWalletTransactionsResponse[]
                }
                columns={admin_wallet_transaction_columns}
              />
            ) : (
              <EmptyState kind="wallet-transaction" />
            )}
          </CardContent>
          {!transactions?.data?.data?.length ? null : (
            <Link
              className="float-right flex items-center gap-1 px-10 pb-5 text-[13px] font-medium text-grey-alternate"
              href={`/admin/wallets/${id}/transactions`}
            >
              View Transactions
              <Icons.chevronRight className="h-3 w-3" />
            </Link>
          )}
        </Card>
      </section>
      <Separator className="my-10 bg-input" />
      <section>
        <ComingSoonTooltip>
          <Card>
            <CardContent className="flex items-center justify-between px-6 py-8">
              <div>
                <Typography className="text-base font-semibold">
                  Wallet Overdraft
                </Typography>
                <Typography variant="muted" className="text-[15px]">
                  This wallet will be able to access more money than it has at
                  an interest rate per annum
                </Typography>
              </div>
              <Button rounded="md" variant="secondary">
                Enable
              </Button>
            </CardContent>
          </Card>
        </ComingSoonTooltip>
      </section>
    </AdminDashboardLayout>
  )
}
