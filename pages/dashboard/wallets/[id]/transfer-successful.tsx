import { useRouter } from "next/router"
import Cookies from "js-cookie"

import { Typography } from "@/components/Typography"
import ClientOnly from "@/components/layouts/ClientOnly"
import FeedbackLayout from "@/components/layouts/FeedbackLayout"

export default function TrasferSuccessful() {
  const router = useRouter()
  const { id } = router.query
  const accountName = Cookies.get("accountName")
  const amount = Cookies.get("amount")
  return (
    <ClientOnly>
      <FeedbackLayout
        title="Transfer Successful"
        linkText="Okay, got it!"
        linkPath={`/dashboard/wallets/${id}/associated-accounts`}
      >
        <Typography className="text-center leading-[26px]" variant="muted">
          You have sent the sum of N{amount} to {accountName}. We’ll notify you
          when transaction has been completed.
        </Typography>
      </FeedbackLayout>
    </ClientOnly>
  )
}
