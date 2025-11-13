import { useContext, useState } from "react"
import { useEditOrganzationMutation } from "@/api/organization/edit-organization"
import { OrganizationContext } from "@/context/OrganizationContext"
import { yupResolver } from "@hookform/resolvers/yup"
import Cookies from "js-cookie"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import CompanySizeInput from "@/components/CompanySizeInput"

import { CompanySizeInputTypes } from "../../pages/create-organization"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../Form"
import { Typography } from "../Typography"
import { DeleteOrganization } from "../modals/DeleteOrganization"
import { Card } from "../ui/card"
import { Input } from "../ui/input"
import { Label } from "../ui/label"

const schema = yup
  .object({
    name: yup.string().required("Please enter company name"),
    website: yup.string().required("Please enter company website"),
    size: yup.string().required("Please select a company size"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>

interface PropTypes {
  access: boolean
}
export default function OrganizationSettings({ access }: PropTypes) {
  const { currentOrganization } = useContext(OrganizationContext)
  const [companySize, setCompanySize] = useState<CompanySizeInputTypes>()
  const [isOpen, setIsOpen] = useState(false)
  const { mutate: editOrganization, isLoading } = useEditOrganzationMutation()

  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    values: {
      name: currentOrganization?.name ?? "",
      website: currentOrganization?.website ?? "",
      size: companySize?.size ?? "",
    },
  })

  function onSubmit(values: yup.InferType<typeof schema>) {
    const inputs: Inputs = {
      name: values.name,
      website: values.website,
      size: companySize?.size ?? "",
    }
    editOrganization({
      data: inputs,
      organizationId: currentOrganization?.id ?? Cookies.get("c1-orgId") ?? "",
    })
  }

  return (
    <section>
      {!access && (
        <div className="z-4 absolute h-full w-full bg-white opacity-60"></div>
      )}
      <div className="h-full pt-4">
        <div>
          <div className="pb-4 pt-0">
            <div>
              <Typography className="text-lg" variant="h2">
                Organisation Details
              </Typography>
            </div>
          </div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="mb-5 grid grid-cols-2 gap-x-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your company name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter company name"
                          className="disabled:bg-muted"
                          disabled
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="mb-5 grid grid-cols-2 gap-x-6">
                <FormField
                  control={form.control}
                  name="website"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company’s Website</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter company website"
                          disabled={!access ? true : false}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="mb-5 grid grid-cols-2 gap-x-6">
                <div>
                  <Label>Company Size</Label>
                  <CompanySizeInput
                    setCompanySize={setCompanySize}
                    activeSize={currentOrganization?.size}
                  />
                </div>
              </div>

              <div className="my-10 grid grid-cols-2 gap-x-6">
                <Button
                  disabled={!access ? true : false}
                  className="w-full text-white"
                  size="lg"
                  loading={isLoading}
                  variant="secondary"
                  type="submit"
                >
                  Save Changes
                </Button>
              </div>

              <div className="mb-10 h-1 w-full border-t-[1.5px] border-input"></div>
            </form>
          </Form>
        </div>

        <div>
          <Card className="flex items-center justify-between px-8 py-10">
            <div>
              <div>
                <Typography className="mb-1 text-lg" variant="h3">
                  Delete organization
                </Typography>
              </div>
              <div>
                <Typography className="text-lg text-grey-alternate" variant="p">
                  Delete this organisation and all of the associated data.
                </Typography>
              </div>
            </div>

            <div>
              <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    variant="red"
                    type="button"
                    rounded="lg"
                    disabled={!access ? true : false}
                  >
                    Delete Organization
                  </Button>
                </DialogTrigger>
                <DeleteOrganization close={() => setIsOpen(false)} />
              </Dialog>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
