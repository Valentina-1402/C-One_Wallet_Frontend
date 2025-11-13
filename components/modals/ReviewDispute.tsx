import { AdminWalletTransaction, GeneralModalPropTypes } from "@/types/types"

import { Typography } from "../Typography"
import { DetailsDocument } from "../admin/organization/ReviewAndVerifyKycDetailsContent"
import { Button } from "../ui/button"
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"

interface ReviewDisputePropTypes extends GeneralModalPropTypes {
  transaction: AdminWalletTransaction
}

const ReviewDispute = ({ close, transaction }: ReviewDisputePropTypes) => {
  function onClose() {
    close()
  }
  return (
    <DialogContent className="sm:max-w-[592px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Review Dispute
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <div className="mb-8">
        <Typography className="mb-4 font-semibold">
          Did user authorize transaction?
        </Typography>
        <Typography className="text-grey-alternate">No</Typography>
      </div>
      <div className="mb-8">
        <Typography className="mb-4 font-semibold">More details</Typography>
        <Typography className="text-grey-alternate">
          Morbi congue suspendisse amet fringilla lectus lobortis aliquam.
          Maecenas amet mattis a lorem aliquet aliquam sit egestas iaculis. Sit
          viverra cras ornare dolor cursus purus rhoncus morbi commodo. Morbi
        </Typography>
      </div>
      <div className="mb-8">
        <Typography className="mb-4 font-semibold">Attachments</Typography>
        <DetailsDocument documentName="Supermarket Receipt" documentPath="#" />
      </div>
      <DialogFooter className="mt-14 grid grid-cols-4">
        <Button onClick={onClose} size="lg" variant="grey" type="button">
          Cancel
        </Button>
        <Button
          className="col-span-3"
          size="lg"
          variant="secondary"
          type="submit"
        >
          Dispute Reviewed
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}

export default ReviewDispute
