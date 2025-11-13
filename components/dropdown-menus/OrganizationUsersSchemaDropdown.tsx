import { useState } from "react"

import { OrganizationMember } from "@/types/types"
import { Dialog } from "@/components/ui/dialog"
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { EditRole } from "@/components/modals/EditRole"
import { RemoveUser } from "@/components/modals/RemoveUser"
import { SchemaDropdownMenu } from "@/components/utility/SchemaDropdownMenu"

interface PropTypes {
  user: OrganizationMember
}

export default function OrgUsersSchemaDropdown({ user }: PropTypes) {
  const [isRemoveUserOpen, setIsRemoveUserOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  return (
    <>
      <SchemaDropdownMenu modal={false}>
        <DropdownMenuItem onClick={() => setIsEditOpen(true)}>
          Edit
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => setIsRemoveUserOpen(true)}
          className="rounded-lg text-red-foreground focus:bg-accent-foreground focus:text-red-foreground"
        >
          Remove User
        </DropdownMenuItem>
      </SchemaDropdownMenu>
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <EditRole
          type="org-member"
          close={() => setIsEditOpen(false)}
          data={user}
        />
      </Dialog>
      <Dialog open={isRemoveUserOpen} onOpenChange={setIsRemoveUserOpen}>
        <RemoveUser
          type="org-member"
          close={() => setIsRemoveUserOpen(false)}
          data={user}
        />
      </Dialog>
    </>
  )
}
