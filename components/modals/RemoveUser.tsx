import { useRemoveOrganizationMember } from "@/api/admin/organization/remove-organization-member"
import { useRemoveOrganizationMemberMutation } from "@/api/organization-member/remove-organization-member"

import { AdminGetOrganizationMembers, OrganizationMember } from "@/types/types"

import { Typography } from "../Typography"
import { Icons } from "../icons"
import { Button } from "../ui/button"
import { Dialog, DialogContent } from "../ui/dialog"
import useNotification from "../useNotification"

type RemoveUserPropTypes = {
  close: () => void
  data: OrganizationMember | AdminGetOrganizationMembers
  type: "admin-org-member" | "org-member"
}
const RemoveUser = ({ close, data, type }: RemoveUserPropTypes) => {
  const { mutateAsync: removeOrgMember, isLoading } =
    useRemoveOrganizationMemberMutation()
  const {
    mutateAsync: adminRemoveOrgMember,
    isLoading: removingOrgMemberAdmin,
  } = useRemoveOrganizationMember()
  const { successToast } = useNotification()
  const removeUser = async () => {
    if (!data) return
    try {
      if (type === "org-member") {
        await removeOrgMember({ id: data.id })
        successToast("Member removed from organization")
        close()
      }

      if (type === "admin-org-member") {
        await adminRemoveOrgMember({
          organizationId: data.organizationId,
          memberId: data.id,
        })
        successToast("Member removed from organization")
        close()
      }
    } catch (e) {
      console.error(e)
    }
  }
  const getEmailAddress = () => {
    if ("email" in data) {
      return data.email
    }
  }
  return (
    <DialogContent className="text-center sm:max-w-[502px]">
      <div className="flex items-center justify-center">
        <Icons.ban className="h-10 w-10 text-red" />
      </div>
      <Typography variant="h3">Remove User</Typography>

      <Typography className="mb-8 text-grey">
        You are about to remove {getEmailAddress()} from this organisation. They
        will lose access immediately.
      </Typography>

      <div>
        <Button
          onClick={removeUser}
          loading={isLoading || removingOrgMemberAdmin}
          className="w-72"
          size="lg"
          variant="secondary"
          type="submit"
        >
          Remove
        </Button>
      </div>
      <div>
        <Button
          onClick={() => close()}
          size="lg"
          className="w-72"
          variant="ghost"
        >
          Cancel
        </Button>
      </div>
    </DialogContent>
  )
}

export { Dialog, RemoveUser }

RemoveUser.displayName = "RemoveUser"
