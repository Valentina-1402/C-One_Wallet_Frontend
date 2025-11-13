import { Typography } from "@/components/Typography"
import FeedbackLayout from "@/components/layouts/FeedbackLayout"

export default function PasswordResetFeedback() {
  return (
    <FeedbackLayout title="Password Reset Successfully">
      <Typography className="text-center leading-[26px]" variant="muted">
        You have changed your pasword to a new one
      </Typography>
    </FeedbackLayout>
  )
}
