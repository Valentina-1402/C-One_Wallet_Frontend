import { HTMLAttributes } from "react"
import Image from "next/image"

import { GetCardsInterface } from "@/types/types"
import { cn, extractLetters } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"
import { Dot } from "@/components/utility/MaskedDots"

interface DebitCardFramePropsType extends HTMLAttributes<HTMLDivElement> {
  card: GetCardsInterface
}

const DebitCardFrame = ({
  className,
  card,
  ...props
}: DebitCardFramePropsType) => {
  const { last4letters } = extractLetters(card?.pan)
  const getCardStatus = (status: string) => {
    switch (status) {
      case "CANCELLED_CARD_STATUS":
        return (
          <div className="flex items-center gap-1">
            <Icons.ban className="h-5 w-5 text-red" />
            <Typography className="text-sm">Card Blocked</Typography>
          </div>
        )
      case "ACTIVE_CARD_STATUS":
        return (
          <div className="flex items-center gap-1">
            <Icons.dot className="h-2 w-2 text-success-light" />
            <Typography className="text-sm">Active</Typography>
          </div>
        )
      case "UNLINKED_CARD_STATUS":
        return (
          <div className="flex items-center gap-1">
            <Icons.dot className="h-2 w-2 text-gray-500" />
            <Typography className="text-sm">Unassigned</Typography>
          </div>
        )
      default:
        return null
    }
  }
  return (
    <Card
      className={cn(
        "basis-[400px] rounded-[14.857px] p-6 shadow-card",
        card?.status === "CANCELLED_CARD_STATUS" ? "opacity-60" : null,
        className
      )}
      {...props}
    >
      <CardContent className="p-0">
        <div className="mb-16 flex items-center justify-between">
          <Image
            src="/Logo-wallet.svg"
            alt="Logo"
            width={113}
            height={15}
            priority
          />
          {getCardStatus(card?.status)}
        </div>
        <div className="mb-12">
          <Typography className="text-base">Oluwafemi Fashikun</Typography>
          <div className="mt-2.5 flex items-center gap-2.5">
            <Dot length={4} />
            <Dot length={4} />
            <Dot length={4} />
            <Typography>{last4letters}</Typography>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-11">
            <div className="flex items-center gap-2">
              <Typography>EXP</Typography>
              <div className="flex items-center">
                <Dot length={2} />
                <Typography className="font-semibold">/</Typography>
                <Dot length={2} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Typography>CVC</Typography>
              <div className="flex items-center">
                <Dot length={3} />
              </div>
            </div>
          </div>
          <Image
            src="/mastercard.svg"
            alt="Logo"
            width={57}
            height={37}
            priority
          />
        </div>
      </CardContent>
    </Card>
  )
}

export { DebitCardFrame }
