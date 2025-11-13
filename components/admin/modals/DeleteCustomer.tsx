import { AdminCustomer, GeneralModalPropTypes } from "@/types/types"
import { Button } from "@/components/ui/button"
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Typography } from "@/components/Typography"

interface DeleteCustomerProps extends GeneralModalPropTypes {
  customer: AdminCustomer
}

const DeleteCustomer = ({
  close,
  customer,
}: DeleteCustomerProps) => {
  return (
    <DialogContent className="sm:max-w-[584px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Delete Customer
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <DialogDescription className="text-base font-medium leading-[26px]">
        By deleting customer, this customer will be removed from the platform.
      </DialogDescription>
      <DialogFooter className="mt-14 grid grid-cols-4 gap-4">
        <Button onClick={close} size="lg" variant="grey" type="button">
          Cancel
        </Button>
        <Button
          className="col-span-3"
          size="lg"
          variant="secondary"
          type="submit"
        >
          Delete
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}

export default DeleteCustomer
