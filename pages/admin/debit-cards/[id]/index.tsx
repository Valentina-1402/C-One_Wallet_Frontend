import { useState } from "react"
import { useRouter } from "next/router"
import { useGetCard } from "@/api/admin/debit-cards/get-card"
import { useUnblockCard } from "@/api/admin/debit-cards/unblock-card"
import { card_transaction_columns } from "@/table-schemas/card-transactions-schema"

import { GetCardsInterface } from "@/types/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import BasicDataTable from "@/components/ui/data-table/basic-data-table"
import { Dialog } from "@/components/ui/dialog"
import Spinner from "@/components/Spinner"
import { DebitCardFrame } from "@/components/admin/debit-card/DebitCardFrame"
import { DebitCardHeader } from "@/components/admin/debit-card/DebitCardHeader"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import BlockCard from "@/components/admin/modals/BlockCard"
import FreezeCard from "@/components/admin/modals/FreezeCard"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function DebitCard() {
  const router = useRouter()
  const { id } = router.query
  const { data, isLoading } = useGetCard(id as string)
  const { mutate, isLoading: unblockingcard } = useUnblockCard()
  const [isBlockCardOpen, setIsBlockCardOpen] = useState(false)
  const [isFreezeCardOpen, setIsFreezeCardOpen] = useState(false)
  const handleUnblockCard = () => {
    mutate({ cardId: id as string })
  }
  return (
    <AdminDashboardLayout>
      {isLoading ? <Spinner /> : null}
      <section className="my-11">
        <PageHeaderWithLink
          href={`/admin/debit-cards`}
          title="Back to all Debit Cards"
        />
      </section>
      <DebitCardHeader className="mb-14" />
      <section className="flex items-center justify-between">
        <DebitCardFrame card={data?.data as GetCardsInterface} />
        {data?.data?.status !== "CANCELLED_CARD_STATUS" ? (
          <div className="flex items-center justify-between gap-4">
            <Button variant="grey">Card Details</Button>
            {data?.data?.status !== "BLOCKED_CARD_STATUS" ? (
              <Button onClick={() => setIsFreezeCardOpen(true)} variant="grey">
                Freeze Card
              </Button>
            ) : (
              <Button
                loading={unblockingcard}
                onClick={handleUnblockCard}
                variant="grey"
              >
                Unfreeze Card
              </Button>
            )}
            <Button
              onClick={() => setIsBlockCardOpen(true)}
              variant="secondary"
            >
              Block Card
            </Button>
          </div>
        ) : null}
      </section>
      <section className="mt-12">
        <Card className="pt-8">
          <CardHeader className="px-10 pb-6 pt-0">
            <CardTitle>Card Transactions</CardTitle>
          </CardHeader>
          <CardContent className="p-0 pb-12">
            <BasicDataTable
              kind="card-transaction"
              data={[]}
              columns={card_transaction_columns}
            />
          </CardContent>
        </Card>
      </section>
      <Dialog open={isBlockCardOpen} onOpenChange={setIsBlockCardOpen}>
        <BlockCard
          close={() => setIsBlockCardOpen(false)}
          card={data?.data as GetCardsInterface}
          onAdmin
        />
      </Dialog>
      <Dialog open={isFreezeCardOpen} onOpenChange={setIsFreezeCardOpen}>
        <FreezeCard
          close={() => setIsFreezeCardOpen(false)}
          card={data?.data as GetCardsInterface}
          onAdmin
        />
      </Dialog>
    </AdminDashboardLayout>
  )
}
