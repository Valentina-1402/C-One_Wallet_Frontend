import { useRouter } from "next/router"
import { card_transaction_columns } from "@/table-schemas/card-transactions-schema"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import DataTable from "@/components/ui/data-table/DataTable"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { PosTerminalHeader } from "@/components/admin/pos-terminal/PosTerminalHeader"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function PosTerminal() {
  const router = useRouter()
  const { id } = router.query
  return (
    <AdminDashboardLayout>
      {/* <section className="my-11">
        <PageHeaderWithLink
          href={`/admin/pos-terminals`}
          title="Back to all POS Terminals"
        />
      </section>
      <PosTerminalHeader className="mb-14" />

      <section className="mt-12">
        <Card className="pt-8">
          <CardHeader className="px-10 pb-6 pt-0">
            <CardTitle>Terminal Transactions</CardTitle>
          </CardHeader>
          <CardContent className="p-0 pb-12">
            <DataTable
              kind="terminal-transaction"
              data={[]}
              columns={card_transaction_columns}
            />
          </CardContent>
        </Card>
      </section> */}
    </AdminDashboardLayout>
  )
}
