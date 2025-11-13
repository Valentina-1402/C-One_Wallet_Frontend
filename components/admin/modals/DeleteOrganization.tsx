import { useRouter } from "next/router"
import { useDeleteOrganization } from "@/api/admin/organization/delete-organization"

import { AdminOrganizations, GeneralModalPropTypes } from "@/types/types"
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
  organization: AdminOrganizations
}

const DeleteOrganization = ({
  close,
  organization,
}: DeleteOrganizationProps) => {
  const router = useRouter()
  const { mutateAsync, isLoading } = useDeleteOrganization()
  const handleDelete = async () => {
    try {
      await mutateAsync({
        organizationId: organization.id,
      })
      close()
      router.push("/admin/organizations")
    } catch (e) {
      console.error(e)
    }
  }
  return (
    <DialogContent className="sm:max-w-[584px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Delete Organization
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <DialogDescription className="text-base font-medium leading-[26px]">
        By deleting Organization, you will lose access to all of the associated
        data and immediately log everyone out from CafeOne Wallet.
      </DialogDescription>
      <DialogFooter className="mt-14 grid grid-cols-4 gap-4">
        <Button onClick={close} size="lg" variant="grey" type="button">
          Cancel
        </Button>
        <Button
          loading={isLoading}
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

export default DeleteOrganization
