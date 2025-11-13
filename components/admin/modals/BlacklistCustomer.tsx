import { useBlacklistCustomer } from "@/api/admin/customer/blacklist-customer"

import { AdminCustomer, GeneralModalPropTypes } from "@/types/types"
import { Button } from "@/components/ui/button"
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Typography } from "@/components/Typography"

interface BlacklistCustomerPropsType extends GeneralModalPropTypes {
  customer: AdminCustomer
}

const BlacklistCustomer = ({ close, customer }: BlacklistCustomerPropsType) => {
  const { mutateAsync, isLoading } = useBlacklistCustomer()
  const handleBlacklist = async () => {
    try {
      await mutateAsync({
        customerId: customer?.id,
        organizationId: customer?.organizationId,
        type: "blacklist",
      })
      close()
    } catch (e) {
      console.error(e)
    }
  }
  return (
    <DialogContent className="sm:max-w-[662px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Blacklist Customer
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Typography>Are you sure you want to blacklist this customer?</Typography>
      <DialogFooter className="mt-14 grid grid-cols-4 gap-4">
        <Button
          onClick={() => {
            close()
          }}
          size="lg"
          variant="grey"
          type="button"
        >
          Cancel
        </Button>
        <Button
          className="col-span-3"
          size="lg"
          variant="secondary"
          loading={isLoading}
          disabled={isLoading}
          type="button"
          onClick={handleBlacklist}
        >
          Blacklist Customer
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}

export default BlacklistCustomer
