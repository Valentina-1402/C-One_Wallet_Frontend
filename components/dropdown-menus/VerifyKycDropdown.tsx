import { useState } from "react"
import { useRouter } from "next/router"

import { AdminOrganizations } from "@/types/types"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

import { AddUserToOrganization } from "../admin/modals/AddUserToOrganization"
import DeleteOrganization from "../admin/modals/DeleteOrganization"
import EditOrganization from "../admin/modals/EditOrganization"
import { Icons } from "../icons"
import RequestPaymentTerminal from "../modals/RequestPaymentTerminal"
import { Dialog } from "../ui/dialog"
import { SchemaDropdownMenu } from "../utility/SchemaDropdownMenu"
import { UtilityDropdownMenuTrigger } from "./UtilityDropdownMenuTrigger"

interface VerifyKycDropdownProps {
  organization: AdminOrganizations
}

export const VerifyKycDropdown = ({ organization }: VerifyKycDropdownProps) => {
  const router = useRouter()
  const [isEditOrganizationOpen, setIsEditOrganizationOpen] = useState(false)
  const [isDeleteOrganizationOpen, setIsDeleteOrganizationOpen] =
    useState(false)
  const [isAddUserOpen, setIsAddUserOpen] = useState(false)
  const [isRequestPaymentTerminalOpen, setIsRequestPaymentTerminalOpen] =
    useState(false)
  return (
    <>
      <SchemaDropdownMenu
        modal={false}
        trigger={<UtilityDropdownMenuTrigger label="Actions" />}
      >
        {organization?.verificationStatus === "under review" ||
        organization?.verificationStatus === "pending" ? (
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/admin/organizations/${organization.id}/review-and-verify-kyc`
              )
            }
          >
            <Icons.checkedBadge className="mr-3 h-4 w-4 text-grey-alternate" />
            Review / Verify KYC
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuItem
          onClick={() => {
            setIsAddUserOpen(true)
          }}
        >
          <Icons.userPlus className="mr-3 h-4 w-4 text-grey-alternate" />
          Add a User
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => {
            setIsEditOrganizationOpen(true)
          }}
        >
          Edit Organization
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => {
            setIsDeleteOrganizationOpen(true)
          }}
          className="text-red-foreground focus:bg-secondary-lighter focus:text-red-foreground"
        >
          Delete Organization
        </DropdownMenuItem>
      </SchemaDropdownMenu>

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
      <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
        <AddUserToOrganization
          data={organization}
          close={() => setIsAddUserOpen(false)}
        />
      </Dialog>
      <Dialog
        open={isRequestPaymentTerminalOpen}
        onOpenChange={setIsRequestPaymentTerminalOpen}
      >
        <RequestPaymentTerminal
          close={() => setIsRequestPaymentTerminalOpen(false)}
        />
      </Dialog>
    </>
  )
}
