import { GeneralModalPropTypes, GetAdminUsersResponse } from "@/types/types"
import { Button } from "@/components/ui/button"
import { DialogContent } from "@/components/ui/dialog"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"

interface DeactivateUserPropsType extends GeneralModalPropTypes {
  data: GetAdminUsersResponse
}

const DeactivateUser = ({ close, data }: DeactivateUserPropsType) => {
  function onClose() {
    close()
  }

  return (
    <DialogContent className="sm:max-w-[502px]">
      <div className="flex flex-col items-center justify-center">
        <Icons.ban className="h-10 w-10 text-red-foreground" />
        <div className="mt-6 space-y-2 text-center">
          <Typography variant="h3">Deactivate User</Typography>
          <Typography className="text-grey-alternate">
            You are about to remove {data?.emailAddress} from this organisation.
            They will lose access immediately.
          </Typography>
        </div>
        <div className="mt-12 flex w-full flex-col gap-y-2 px-3">
          <Button size="lg" variant="secondary" type="submit">
            Remove
          </Button>
          <Button onClick={onClose} size="lg" variant="ghost" type="button">
            Cancel
          </Button>
        </div>
      </div>
    </DialogContent>
  )
}

export default DeactivateUser
