import { useState } from "react"

import { AdminGetOrganizationMembers } from "@/types/types"
import { Dialog } from "@/components/ui/dialog"
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { EditRole } from "@/components/modals/EditRole"
import { RemoveUser } from "@/components/modals/RemoveUser"
import { SchemaDropdownMenu } from "@/components/utility/SchemaDropdownMenu"

interface AdminOrganizationMemberSchemaDropdownProps {
  member: AdminGetOrganizationMembers
}

export default function AdminOrganizationMemberSchemaDropdown({
  member,
}: AdminOrganizationMemberSchemaDropdownProps) {
  const [isRemoveUserOpen, setIsRemoveUserOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  return (
    <>
      <SchemaDropdownMenu modal={false}>
        <DropdownMenuItem onClick={() => setIsEditOpen(true)}>
          Change Role
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled>Enable / Disable 2FA</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => setIsRemoveUserOpen(true)}
          className="text-red-foreground focus:bg-secondary-lighter focus:text-red-foreground"
        >
          Remove User
        </DropdownMenuItem>
      </SchemaDropdownMenu>
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <EditRole
          close={() => setIsEditOpen(false)}
          type="admin-org-member"
          data={member}
        />
      </Dialog>
      <Dialog open={isRemoveUserOpen} onOpenChange={setIsRemoveUserOpen}>
        <RemoveUser
          type="admin-org-member"
          close={() => setIsRemoveUserOpen(false)}
          data={member}
        />
      </Dialog>
    </>
  )
}
