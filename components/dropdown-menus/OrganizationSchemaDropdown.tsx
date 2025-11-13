import { useState } from "react"
import { useRouter } from "next/router"
import { Dialog } from "@radix-ui/react-dialog"

import { AdminOrganizations } from "@/types/types"
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { AddUserToOrganization } from "@/components/admin/modals/AddUserToOrganization"
import DeleteOrganization from "@/components/admin/modals/DeleteOrganization"
import EditOrganization from "@/components/admin/modals/EditOrganization"
import { Icons } from "@/components/icons"
import { SchemaDropdownMenu } from "@/components/utility/SchemaDropdownMenu"

interface OrganizationSchemaDropdownProps {
  organization: AdminOrganizations
}

export default function OrganizationSchemaDropdown({
  organization,
}: OrganizationSchemaDropdownProps) {
  const router = useRouter()
  const [isAddUserOpen, setIsAddUserOpen] = useState(false)
  const [isEditOrganizationOpen, setIsEditOrganizationOpen] = useState(false)
  const [isDeleteOrganizationOpen, setIsDeleteOrganizationOpen] =
    useState(false)
  return (
    <>
      <SchemaDropdownMenu modal={false}>
        <DropdownMenuItem
          onClick={() => router.push(`/admin/organizations/${organization.id}`)}
        >
          View Information
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {organization?.verificationStatus === "under review" ||
        organization?.verificationStatus === "pending" ? (
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/admin/organizations/${organization.id}/review-and-verify-kyc`
              )
            }
          >
            <Icons.checkedBadge className="mr-3 h-4 w-4 text-accent hover:text-blue" />{" "}
            Review / Verify KYC
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuItem
          onClick={() => {
            setIsAddUserOpen(true)
          }}
        >
          <Icons.userPlus className="mr-3 h-4 w-4 text-grey-alternate" /> Add a
          User
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => setIsEditOrganizationOpen(true)}>
          Edit Organization
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => setIsDeleteOrganizationOpen(true)}
          className="rounded-lg text-red-foreground focus:bg-secondary-lighter focus:text-red-foreground"
        >
          Delete Organization
        </DropdownMenuItem>
      </SchemaDropdownMenu>
      <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
        <AddUserToOrganization close={() => setIsAddUserOpen(false)} />
      </Dialog>
      <Dialog
        open={isEditOrganizationOpen}
        onOpenChange={setIsEditOrganizationOpen}
      >
        <EditOrganization
          organization={organization}
          close={() => setIsEditOrganizationOpen(false)}
        />
      </Dialog>
      <Dialog
        open={isDeleteOrganizationOpen}
        onOpenChange={setIsDeleteOrganizationOpen}
      >
        <DeleteOrganization
          organization={organization}
          close={() => setIsDeleteOrganizationOpen(false)}
        />
      </Dialog>
    </>
  )
}
