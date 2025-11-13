import { useRouter } from "next/router"

import { cn, copyContent } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Feedback,
  FeedbackDescription,
  FeedbackFooter,
  FeedbackIcon,
  FeedbackTitle,
} from "@/components/Feedback"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"
import ClientOnly from "@/components/layouts/ClientOnly"

const WalletCreatedRow = ({
  title,
  value,
  className,
}: {
  title: string
  value: string
  className?: string
}) => {
  return (
    <div className={cn("flex items-center justify-between px-10", className)}>
      <div>
        <Typography className="mb-[2px] text-sm leading-[22px] text-grey-alternate">
          {title}
        </Typography>
        <Typography className="text-base leading-[26px] text-primary-foreground">
          {value}
        </Typography>
      </div>
      <Badge
        className="cursor-pointer rounded-lg px-[10px] py-1 text-[13px] font-medium leading-[21.32px] text-blue"
        onClick={() => copyContent(value)}
        variant="info"
      >
        Copy
      </Badge>
    </div>
  )
}
export default function WalletCreatedFeedback() {
  const router = useRouter()
  const { id, accountNumber } = router.query
  return (
    <ClientOnly>
      <Feedback>
        <FeedbackIcon>
          <Icons.success className="h-16 w-16 text-success-light" />
        </FeedbackIcon>
        <FeedbackTitle>Account Created Successfully!</FeedbackTitle>
        <FeedbackDescription className="mb-10">
          We’ve created a wallet account and also provided a NUBAN details for
          customer use.
        </FeedbackDescription>
        <WalletCreatedRow
          className="mb-8"
          title="Account Number"
          value={accountNumber as string}
        />
        <WalletCreatedRow
          className="mb-10"
          title="Bank Name"
          value="Sterling"
        />
        <Typography className="text-center text-[13px] text-accent">
          You can view this anytime on customer details page
        </Typography>
        <FeedbackFooter className="mt-12">
          <Button
            onClick={() =>
              router.push(`/dashboard/wallets/${id}/associated-accounts`)
            }
            variant="secondary"
            size="lg"
          >
            Okay, got it!
          </Button>
        </FeedbackFooter>
      </Feedback>
    </ClientOnly>
  )
}
