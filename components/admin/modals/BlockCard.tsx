import { useCancelcard } from "@/api/admin/debit-cards/cancel-card"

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

interface BlockCardProps extends GeneralModalPropTypes {
  card: GetCardsInterface
  onAdmin?: boolean
}

const BlockCard = ({ close, card, onAdmin = false }: BlockCardProps) => {
  const { mutateAsync, isLoading: cancellingCard } = useCancelcard()
  const handleCancel = async () => {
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
            Block Card
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <DialogDescription className="text-base font-medium leading-[26px]">
        Are you sure you want to block this card, this action cannot be undone
        if you continue.
      </DialogDescription>
      <DialogFooter className="mt-10 space-y-3 sm:flex-col sm:space-x-0">
        <Button
          className="w-full"
          loading={cancellingCard}
          size="lg"
          variant="secondary"
          onClick={handleCancel}
        >
          Block Card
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

export default BlockCard
