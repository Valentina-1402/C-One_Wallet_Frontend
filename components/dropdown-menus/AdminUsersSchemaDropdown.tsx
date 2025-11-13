import { useState } from "react"

import { GetAdminUsersResponse } from "@/types/types"
import { Dialog } from "@/components/ui/dialog"
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import DeactivateUser from "@/components/admin/modals/DeactivateUser"
import DisableTwoFa from "@/components/admin/modals/DisableTwoFa"
import ResetPassword from "@/components/admin/modals/ResetPassword"
import UpdateEmailAddress from "@/components/admin/modals/UpdateEmailAddress"
import { UserDetails } from "@/components/admin/modals/UserDetails"
import { EditRole } from "@/components/modals/EditRole"
import { UpdateAdminStatus } from "@/components/modals/UpdateAdminStatus"
import { SchemaDropdownMenu } from "@/components/utility/SchemaDropdownMenu"

interface PropTypes {
  user: GetAdminUsersResponse
}

export default function AdminUsersSchemaDropdown({ user }: PropTypes) {
  const [isUserDetailsOpen, setIsUserDetailsOpen] = useState(false)
  const [isEditRoleOpen, setIsEditRoleOpen] = useState(false)
  const [isDisableTwoFaOpen, setIsDisableTwoFaOpen] = useState(false)
  const [isUpdateEmailOpen, setIsUpdateEmailOpen] = useState(false)
  const [isResetPasswordOpen, setIsResetPasswordOpen] = useState(false)
  const [isDeactivateUser, setIsDeactivateUser] = useState(false)
  const [isUpdateUserStatus, setIsUpdateUserStatus] = useState(false)
  return (
    <>
      <SchemaDropdownMenu modal={false}>
        <DropdownMenuItem onClick={() => setIsUserDetailsOpen(true)}>
          View user details
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => {
            setIsUpdateUserStatus(true)
          }}
        >
          Update User Status
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => {
            setIsEditRoleOpen(true)
          }}
          disabled
        >
          Change Role
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setIsDisableTwoFaOpen(true)} disabled>
          Enable / Disable 2FA
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => setIsResetPasswordOpen(true)} disabled>
          Reset Password
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setIsUpdateEmailOpen(true)} disabled>
          Update Email
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setIsDeactivateUser(true)}
          className="text-red-foreground focus:bg-secondary-lighter focus:text-red-foreground"
          disabled
        >
          Deactivate User
        </DropdownMenuItem>
      </SchemaDropdownMenu>
      <Dialog open={isUserDetailsOpen} onOpenChange={setIsUserDetailsOpen}>
        <UserDetails data={user} />
      </Dialog>
      <Dialog open={isEditRoleOpen} onOpenChange={setIsEditRoleOpen}>
        <EditRole close={() => setIsEditRoleOpen(false)} data={user} />
      </Dialog>
      <Dialog open={isUpdateUserStatus} onOpenChange={setIsUpdateUserStatus}>
        <UpdateAdminStatus
          close={() => setIsUpdateUserStatus(false)}
          data={user}
        />
      </Dialog>
      <Dialog open={isDisableTwoFaOpen} onOpenChange={setIsDisableTwoFaOpen}>
        <DisableTwoFa close={() => setIsDisableTwoFaOpen(false)} data={user} />
      </Dialog>
      <Dialog open={isUpdateEmailOpen} onOpenChange={setIsUpdateEmailOpen}>
        <UpdateEmailAddress
          close={() => setIsUpdateEmailOpen(false)}
          data={user}
        />
      </Dialog>
      <Dialog open={isResetPasswordOpen} onOpenChange={setIsResetPasswordOpen}>
        <ResetPassword
          close={() => setIsResetPasswordOpen(false)}
          data={user}
        />
      </Dialog>
      <Dialog open={isDeactivateUser} onOpenChange={setIsDeactivateUser}>
        <DeactivateUser close={() => setIsDeactivateUser(false)} data={user} />
      </Dialog>
    </>
  )
}
