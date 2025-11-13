import { useState } from "react"
import { useEditOrganization } from "@/api/admin/organization/edit-organization"
import { CompanySizeInputTypes } from "@/pages/create-organization"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { AdminOrganizations, GeneralModalPropTypes } from "@/types/types"
import { Button } from "@/components/ui/button"
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import CompanySizeInput from "@/components/CompanySizeInput"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/Form"
import { Typography } from "@/components/Typography"

interface EditOrganizationProps extends GeneralModalPropTypes {
  organization: AdminOrganizations
}

const schema = yup.object({
  companyName: yup.string(),
  companyWebsite: yup.string(),
})

type Inputs = yup.InferType<typeof schema>
const EditOrganization = ({ close, organization }: EditOrganizationProps) => {
  const { mutateAsync, isLoading } = useEditOrganization()
  const [companySize, setCompanySize] = useState<CompanySizeInputTypes>()

  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    values: {
      companyName: organization?.name,
      companyWebsite: organization?.website,
    },
  })
  const onSubmit = form.handleSubmit(async (values) => {
    await mutateAsync({
      organizationId: organization?.id,
      data: {
        name: values.companyName as string,
      },
    })
    close()
  })
  return (
    <DialogContent className="sm:max-w-[584px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Edit Organization
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={onSubmit}>
          <div className="mb-8">
            <FormField
              control={form.control}
              name="companyName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company&apos;s Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter company's name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div>
            <FormField
              control={form.control}
              name="companyWebsite"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company&apos;s Website</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter company's website" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="mb-6 mt-8">
            <Label>Company Size</Label>
            <CompanySizeInput
              className="w-96"
              setCompanySize={setCompanySize}
              activeSize={organization?.size}
            />
          </div>
          <DialogFooter className="mt-14 grid grid-cols-4 gap-4">
            <Button onClick={close} size="lg" variant="grey" type="button">
              Cancel
            </Button>
            <Button
              className="col-span-3"
              size="lg"
              variant="secondary"
              type="submit"
              loading={isLoading}
            >
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export default EditOrganization
