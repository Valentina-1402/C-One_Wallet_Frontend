import { useState } from "react"
import { useUpdateAdmin } from "@/api/admin/user/update-admin"
import { useQueryClient } from "@tanstack/react-query"

import { GetAdminUsersResponse } from "@/types/types"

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
import { notify } from "../ui/toast"

type UpdateAdminStatusPropTypes = {
  close: () => void
  data: GetAdminUsersResponse
}
const UpdateAdminStatus = ({ close, data }: UpdateAdminStatusPropTypes) => {
  const { mutateAsync: updateAdmin, isLoading } = useUpdateAdmin()
  const [activeRole, setActiveRole] = useState<MemberRolesTypes>({
    label: "",
    value: "",
    active: false,
  })

  const queryClient = useQueryClient()

  const [roles, setRoles] = useState([
    {
      value: "active",
      label: "Active",
      active: false,
    },
    {
      value: "inactive",
      label: "Inactive",
      active: false,
    },
  ])

  async function onSubmit() {
    if (activeRole.value === "") {
      notify.error("Please select a role")
      return
    }
    try {
      await updateAdmin({
        userId: data?.id,
        activate: activeRole?.value === "active" ? true : false,
      })
      queryClient.invalidateQueries(["admin", "users"])
      close()
    } catch (e) {
      console.error(e)
    }
  }
  return (
    <DialogContent className="sm:max-w-[700px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Update Status
          </Typography>
        </DialogTitle>
        <DialogDescription className="font-medium text-black-alternate">
          Update status of {data?.emailAddress}
        </DialogDescription>
      </DialogHeader>
      <div className="mb-6 mt-2">
        <MemberRolesInput
          roles={roles}
          setRoles={setRoles}
          activeRole={data?.isActive ? "active" : "inactive"}
          setActiveRole={setActiveRole}
        />
      </div>
      <DialogFooter className="mt-14 grid grid-cols-4">
        <Button onClick={() => close()} size="lg" variant="grey" type="button">
          Cancel
        </Button>
        <Button
          className="col-span-3"
          size="lg"
          variant="secondary"
          loading={isLoading}
          type="button"
          onClick={onSubmit}
          disabled={activeRole?.value === ""}
        >
          Save Changes
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}

export { Dialog, UpdateAdminStatus }

UpdateAdminStatus.displayName = "UpdateAdminStatus"
