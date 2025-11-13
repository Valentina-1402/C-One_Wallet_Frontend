import { useRouter } from "next/router"
import { useAdminDeleteCustomer } from "@/api/admin/customer/delete-customer"
import { useDeleteCustomer } from "@/api/customer/delete-customer"

import { AdminCustomer, Customer, GeneralModalPropTypes } from "@/types/types"
import { Button } from "@/components/ui/button"
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Typography } from "@/components/Typography"

interface DeleteOrganizationProps extends GeneralModalPropTypes {
  customer: Customer | AdminCustomer
  onAdmin?: boolean
}

const DeleteCustomer = ({
  close,
  customer,
  onAdmin = false,
}: DeleteOrganizationProps) => {
  const router = useRouter()
  const { mutateAsync, isLoading } = useDeleteCustomer()
  const { mutateAsync: adminDeleteCustomer, isLoading: adminDeletingCustomer } =
    useAdminDeleteCustomer()
  const handleDelete = async () => {
    try {
      if (!onAdmin) {
        await mutateAsync({
          id: customer.id as string,
        })
        close()
        router.push("/dashboard/wallets")
      } else {
        await adminDeleteCustomer({
          id: customer.id as string,
        })
        close()
        router.push("/admin/customers")
      }
    } catch (e) {
      console.error(e)
    }
  }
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
        By deleting this customer, this customer will be removed from the
        platform.
      </DialogDescription>
      <DialogFooter className="mt-14 grid grid-cols-4 gap-4">
        <Button onClick={close} size="lg" variant="grey" type="button">
          Cancel
        </Button>
        <Button
          loading={isLoading || adminDeletingCustomer}
          className="col-span-3"
          size="lg"
          variant="secondary"
          onClick={handleDelete}
        >
          Delete
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}

export default DeleteCustomer
