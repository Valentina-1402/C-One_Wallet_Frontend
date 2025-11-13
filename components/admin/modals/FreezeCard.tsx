import { useRouter } from "next/router"
import { useBlockCard } from "@/api/admin/debit-cards/block-card"

import { GeneralModalPropTypes, GetCardsInterface } from "@/types/types"
import { Button } from "@/components/ui/button"
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Typography } from "@/components/Typography"

interface FreezeCardProps extends GeneralModalPropTypes {
  card: GetCardsInterface
  onAdmin?: boolean
}

const FreezeCard = ({ close, card, onAdmin = false }: FreezeCardProps) => {
  const router = useRouter()
  const { mutateAsync, isLoading: blockingCard } = useBlockCard()
  const handleBlock = async () => {
    try {
      if (onAdmin) {
        await mutateAsync({
          cardId: card.id,
        })
        close()
      }
    } catch (e) {
      console.error(e)
    }
  }
  return (
    <DialogContent className="sm:max-w-[548px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Freeze Card
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <DialogDescription className="text-base font-medium leading-[26px]">
        You are about to freeze your wallet account, you won’t be able to
        perform transactions while account is frozen until you unfreeze.
      </DialogDescription>
      <DialogFooter className="mt-10 space-y-3 sm:flex-col sm:space-x-0">
        <Button
          className="w-full"
          loading={blockingCard}
          size="lg"
          variant="primary"
          onClick={handleBlock}
        >
          Freeze Card
        </Button>
        <Button
          className="w-full"
          onClick={close}
          size="lg"
          variant="ghost"
          type="button"
        >
          Cancel
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}

export default FreezeCard
