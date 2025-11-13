import { useState } from "react"
import { useUpdateOrganizationMemberRole } from "@/api/admin/organization/update-organization-member-role"
import { useEditOrganizationMemberMutation } from "@/api/organization-member/edit-organization-member"

import {
  AdminGetOrganizationMembers,
  GetAdminUsersResponse,
  OrganizationMember,
} from "@/types/types"
import useNotification from "@/components/useNotification"

import MemberRolesInput, { MemberRolesTypes } from "../MemberRolesInput"
import { Typography } from "../Typography"
import { Button } from "../ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"

type CustomType =
  | OrganizationMember
  | GetAdminUsersResponse
  | AdminGetOrganizationMembers
type EditRolePropTypes = {
  close: () => void
  data: CustomType
  type?: "org-member" | "admin-user" | "admin-org-member"
}
const EditRole = ({ close, data, type }: EditRolePropTypes) => {
  const { mutateAsync: editOrgMember, isLoading } =
    useEditOrganizationMemberMutation()
  const {
    mutateAsync: adminUpdateOrgMemberRole,
    isLoading: updatingOrgMemberRole,
  } = useUpdateOrganizationMemberRole()
  const { errorToast, successToast } = useNotification()
  const [activeRole, setActiveRole] = useState<MemberRolesTypes>({
    label: "",
    value: "",
    active: false,
  })

  const [roles, setRoles] = useState([
    {
      value: "owner",
      label: "Owner",
      active: false,
    },
    {
      value: "admin",
      label: "Admin",
      active: false,
    },
    {
      value: "customer_support",
      label: "Customer Support",
      active: false,
    },
    {
      value: "accountant",
      label: "Accountant",
      active: false,
    },
    {
      value: "developer",
      label: "Developer",
      active: false,
    },
  ])

  const getEmailAddress = (input: CustomType) => {
    if ("user" in input) {
      return input.user?.emailAddress
    }

    if ("emailAddress" in input) {
      return input.emailAddress
    }
  }

  const getMemberRole = (input: CustomType) => {
    if ("memberRole" in input) {
      return input.memberRole
    }
    return input.type
  }

  const getOrganizationId = (input: CustomType) => {
    if ("organizationId" in input) return input.organizationId
    return null
  }

  async function onSubmit() {
    if (activeRole.value === "") {
      errorToast("Please select a role")
      return
    }
    try {
      if (type === "org-member") {
        const inputs = {
          memberRole: activeRole?.value as string,
          status: "active",
        }
        await editOrgMember({ payload: inputs, id: data.id })
        successToast("Role updated successfully")
        close()
      }

      if (type === "admin-org-member") {
        await adminUpdateOrgMemberRole({
          organizationId: getOrganizationId(data) ?? "",
          memberId: data.id,
          memberRole: activeRole?.value,
        })
        successToast("Role updated successfully")
        close()
      }
    } catch (e) {
      console.error(e)
    }
  }
  return (
    <DialogContent className="sm:max-w-[700px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Edit Role
          </Typography>
        </DialogTitle>
        <DialogDescription className="font-medium text-black-alternate">
          Update role of {getEmailAddress(data)}
        </DialogDescription>
      </DialogHeader>
      <div className="mb-6 mt-2">
        <MemberRolesInput
          roles={roles}
          setRoles={setRoles}
          activeRole={getMemberRole(data)}
          setActiveRole={setActiveRole}
        />
      </div>
      <Typography className="text-grey-alternate">
        Best for people integrating CafeOne Wallet for your company
      </Typography>
      <DialogFooter className="mt-14 grid grid-cols-4">
        <Button onClick={() => close()} size="lg" variant="grey" type="button">
          Cancel
        </Button>
        <Button
          className="col-span-3"
          size="lg"
          variant="secondary"
          loading={isLoading || updatingOrgMemberRole}
          type="button"
          onClick={onSubmit}
        >
          Save Changes
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}

export { Dialog, EditRole }

EditRole.displayName = "EditRole"
