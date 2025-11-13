import { useState } from "react"
import { useAddAdmin } from "@/api/admin/user/add-admin"
import { useInviteOrganizationMemberMutation } from "@/api/organization-member/invite-organization-member"
import { yupResolver } from "@hookform/resolvers/yup"
import { useQueryClient } from "@tanstack/react-query"
import Cookies from "js-cookie"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { stringSchema } from "@/lib/data"
import useNotification from "@/components/useNotification"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../Form"
import MemberRolesInput, { MemberRolesTypes } from "../MemberRolesInput"
import { Typography } from "../Typography"
import { Button } from "../ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"
import { Input } from "../ui/input"
import { Label } from "../ui/label"

const schema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  lastName: stringSchema("Last Name"),
  firstName: stringSchema("First Name"),
})

type Inputs = yup.InferType<typeof schema>

type InviteMemberPropTypes = {
  close: () => void
  inviteType?: "admin" | "user"
}
const InviteMember = ({
  close,
  inviteType = "user",
}: InviteMemberPropTypes) => {
  const [activeRole, setActiveRole] = useState<MemberRolesTypes>({
    value: "",
    label: "",
    active: false,
  })
  const { mutateAsync: inviteMember, isLoading } =
    useInviteOrganizationMemberMutation()
  const { mutateAsync: addAdmin, isLoading: addingAdmin } = useAddAdmin()
  const { errorToast } = useNotification()
  const queryClient = useQueryClient()

  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    values: {
      email: "",
      lastName: "",
      firstName: "",
    },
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

  async function onSubmit(values: yup.InferType<typeof schema>) {
    const baseUrl = window.location.origin

    try {
      if (inviteType === "admin") {
        await addAdmin({
          email: values?.email,
          firstName: values?.firstName,
          lastName: values?.lastName,
          role: "admin",
          loginUrl: `${process.env.NEXT_PUBLIC_CLIENT_URL ?? baseUrl}/login`,
        })
        clearForm(values)
        return
      }
      const inputs = {
        email: values.email,
        firstName: values.firstName,
        lastName: values.lastName,
        role: activeRole?.value ?? "",
        url: `${process.env.NEXT_PUBLIC_CLIENT_URL ?? baseUrl}/accept`,
      }
      if (activeRole?.value) {
        await inviteMember({
          payload: inputs,
        })
        Cookies.remove("c1-inviteToken")
        clearForm(values)
      } else {
        errorToast("Please select a role")
      }

      queryClient.refetchQueries(["orgMembers"], { exact: true })
    } catch (e) {
      console.error(e)
    }
  }

  const clearForm = (values: yup.InferType<typeof schema>) => {
    close()
    values.email = ""
    values.firstName = ""
    values.lastName = ""
    setActiveRole({ ...activeRole, value: "" })
  }

  return (
    <DialogContent className="sm:max-w-[700px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Invite Team Member
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="mb-8 grid grid-cols-2 gap-x-6">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter first name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter last name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                  <Input placeholder="Enter email address" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {inviteType === "user" && (
            <>
              <div className="mb-6 mt-8">
                <Label>Set Role</Label>
                <MemberRolesInput
                  roles={roles}
                  setRoles={setRoles}
                  setActiveRole={setActiveRole}
                />
              </div>
              <Typography className="text-grey-alternate">
                Best for people integrating CafeOne Wallet for your company
              </Typography>
            </>
          )}
          <DialogFooter className="mt-14 grid grid-cols-4">
            <Button onClick={close} size="lg" variant="grey" type="button">
              Cancel
            </Button>
            <Button
              loading={inviteType === "user" ? isLoading : addingAdmin}
              className="col-span-3"
              size="lg"
              variant="secondary"
              type="submit"
            >
              Send Invite
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export { Dialog, InviteMember }
