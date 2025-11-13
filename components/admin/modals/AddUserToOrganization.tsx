import { useEffect, useState } from "react"
import { useAddOrganizationMember } from "@/api/admin/organization/add-organization-member"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import {
  AdminOrganizations,
  AdminOrganizationsResponse,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { capitalize } from "@/lib/utils"
import { AsyncSelectInput } from "@/components/ui/ReactSelect"
import { ScrollArea } from "@/components/ui/scroll-area"
import useNotification from "@/components/useNotification"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../Form"
import MemberRolesInput, { MemberRolesTypes } from "../../MemberRolesInput"
import { Typography } from "../../Typography"
import { Button } from "../../ui/button"
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../ui/dialog"
import { Input } from "../../ui/input"
import { Label } from "../../ui/label"

const schema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  lastName: yup.string().required("Last name is required"),
  firstName: yup.string().required("First name is required"),
  organization: yup
    .object()
    .shape({
      label: yup.string(),
      value: yup.string().required("Please select an organization"),
    })
    .nullable()
    .required("Please select an organization"),
  role: yup.string().required("Role is required"),
})

type Inputs = yup.InferType<typeof schema>

type InviteMemberPropTypes = {
  close: () => void
  data?: AdminOrganizations
}
const AddUserToOrganization = ({ close, data }: InviteMemberPropTypes) => {
  const { mutateAsync: addOrganizationMember, isLoading } =
    useAddOrganizationMember()
  const { successToast } = useNotification()
  const [activeRole, setActiveRole] = useState<MemberRolesTypes>({
    value: "",
    label: "",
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

  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      lastName: "",
      firstName: "",
      role: "",
    },
  })
  const loadOptions = async (inputValue: string) => {
    const response = await api.get<
      ResponseInterface<AdminOrganizationsResponse>
    >(`${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.ORGANIZATION}`)

    const refinedResponse = response.data.data.data.map((i) => {
      return {
        value: i.id,
        label: i.name,
      }
    })

    return refinedResponse.filter((i) =>
      i.label.toLowerCase().includes(inputValue.toLowerCase())
    )
  }

  async function onSubmit(values: yup.InferType<typeof schema>) {
    try {
      if (!activeRole.value) {
        form.setError("role", {
          type: "manual",
          message: "Role is required",
        })
        return
      }

      // Check if organization is required (no data prop) but not selected
      if (!data && (!values.organization || !values.organization.value)) {
        form.setError("organization", {
          type: "manual",
          message: "Please select an organization",
        })
        return
      }

      await addOrganizationMember({
        organizationId: data
          ? data?.id ?? ""
          : values?.organization?.value ?? "",
        data: {
          email: values.email,
          firstName: capitalize(values.firstName),
          lastName: capitalize(values.lastName),
          role: activeRole.value,
          url: `${process.env.NEXT_PUBLIC_BASE_URL}/accept`,
        },
      })
      successToast("User added to organization")
      clearForm()
    } catch (e) {
      console.error(e)
    }
  }

  const clearForm = () => {
    close()
    form.reset()
    setActiveRole({ ...activeRole, value: "" })
  }

  useEffect(() => {
    form.setValue("role", activeRole.value, { shouldValidate: true })
  }, [activeRole, form])

  return (
    <DialogContent className="sm:max-w-[700px]">
      <ScrollArea className="h-[600px]">
        <div className="pr-3">
          <DialogHeader>
            <DialogTitle>
              <Typography className="mb-[27px] text-lg" variant="p">
                Add a new user
              </Typography>
            </DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              {!data ? (
                <div className="mb-8">
                  <FormField
                    control={form.control}
                    name="organization"
                    render={({ field: { ref, ...rest } }) => (
                      <FormItem className="mb-10">
                        <FormLabel className="font-semibold">
                          Select Organization
                        </FormLabel>
                        <AsyncSelectInput
                          placeholder="Search or type organization"
                          loadOptions={loadOptions}
                          getOptionLabel={(i) => i.label}
                          getOptionValue={(i) => i.value}
                          {...rest}
                        />
                        <p className="text-sm font-medium text-destructive mt-1">
                          {form.formState.errors.organization?.message ||
                            form.formState.errors.organization?.value?.message}
                        </p>
                      </FormItem>
                    )}
                  />
                </div>
              ) : null}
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
              <div className="mb-6 mt-8">
                <Label>Set Role</Label>
                <MemberRolesInput
                  roles={roles}
                  setRoles={setRoles}
                  setActiveRole={setActiveRole}
                />
                {form.formState.errors.role && (
                  <p className="text-sm font-medium text-destructive mt-1">
                    {form.formState.errors.role.message}
                  </p>
                )}
              </div>
              <Typography className="text-grey-alternate">
                Best for people integrating CafeOne Wallet for your company
              </Typography>
              <DialogFooter className="mt-14 grid grid-cols-4">
                <Button
                  onClick={clearForm}
                  size="lg"
                  variant="grey"
                  type="button"
                >
                  Cancel
                </Button>
                <Button
                  className="col-span-3"
                  size="lg"
                  variant="secondary"
                  type="submit"
                  loading={isLoading}
                >
                  Send Invite
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </ScrollArea>
    </DialogContent>
  )
}

export { AddUserToOrganization }
