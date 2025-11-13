import { useRouter } from "next/router"

import { Typography } from "@/components/Typography"
import FeedbackLayout from "@/components/layouts/FeedbackLayout"

export default function EmailSentFeedback() {
  const router = useRouter()
  const { email, id } = router.query
  return (
    <FeedbackLayout
      linkText="Continue"
      linkPath={`/change-password?email=${encodeURIComponent(
        email as string
      )}&id=${id}`}
    >
      <Typography className="text-center leading-[26px]" variant="muted">
        If the email doesn&apos;t show up, check your spam folder. The email is
        from no-reply@cafeone.dev.
      </Typography>
    </FeedbackLayout>
  )
}
