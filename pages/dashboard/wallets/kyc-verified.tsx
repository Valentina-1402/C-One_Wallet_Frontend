import { useRouter } from "next/router"

import { Button } from "@/components/ui/button"
import {
  Feedback,
  FeedbackDescription,
  FeedbackFooter,
  FeedbackIcon,
  FeedbackTitle,
} from "@/components/Feedback"
import { Icons } from "@/components/icons"

export default function KycVerified() {
  const router = useRouter()
  const { tier } = router.query
  return (
    <Feedback>
      <FeedbackIcon>
        <Icons.success className="h-16 w-16 text-success-light" />
      </FeedbackIcon>
      <FeedbackTitle>Success!</FeedbackTitle>
      <FeedbackDescription>
        Your KYC is under review, and you&apos;ll be notified upon approval.
      </FeedbackDescription>
      <FeedbackFooter className="mt-12">
        <Button
          onClick={() => router.push("/dashboard/wallets")}
          variant="secondary"
          size="lg"
        >
          Okay, got it!
        </Button>
      </FeedbackFooter>
    </Feedback>
  )
}
