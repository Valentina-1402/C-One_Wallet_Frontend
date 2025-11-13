import { GetAdminUsersResponse } from "@/types/types"
import { removeUnderscore } from "@/lib/utils"
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RolePill } from "@/components/MemberRolesInput"
import { Typography } from "@/components/Typography"

type UserDetailsPropTypes = {
  data: GetAdminUsersResponse
}
const UserDetails = ({ data }: UserDetailsPropTypes) => {
  return (
    <DialogContent className="sm:max-w-[592px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg">User Details</Typography>
        </DialogTitle>
      </DialogHeader>
      <div className="space-y-7">
        <div className="mb-8 grid grid-cols-2 gap-x-6">
          <div className="space-y-4">
            <Label>First Name</Label>
            <Input
              defaultValue={data?.firstName ?? ""}
              placeholder="Enter first name"
              disabled
            />
          </div>
          <div className="space-y-4">
            <Label>Last Name</Label>
            <Input
              defaultValue={data?.lastName ?? ""}
              placeholder="Enter last name"
              disabled
            />
          </div>
        </div>
        <div className="space-y-4">
          <Label>Email Address</Label>
          <Input
            className="bg-accent-foreground text-black-alternate !opacity-100"
            defaultValue={data?.emailAddress ?? ""}
            placeholder="Enter email address"
            disabled
          />
        </div>
      </div>

      <div className="mb-6 mt-8 space-y-4">
        <Label>Set Role</Label>
        <div className="flex gap-3">
          <RolePill
            itemRole={{
              value: data?.type,
              label: removeUnderscore(data?.type),
              active: true,
            }}
          />
        </div>
      </div>
    </DialogContent>
  )
}

export { UserDetails }
