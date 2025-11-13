import { useState } from "react"
import { useRouter } from "next/router"
import { createOrganization } from "@/api/organization"
import { yupResolver } from "@hookform/resolvers/yup"
import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"
import Cookies from "js-cookie"
import { SubmitHandler, useForm } from "react-hook-form"
import * as yup from "yup"

import { displayErrorMessage } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import CompanySizeInput from "@/components/CompanySizeInput"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import AuthLayout from "@/components/layouts/AuthLayout"
import useNotification from "@/components/useNotification"

const schema = yup
  .object({
    companyName: yup.string().required("Please enter company name"),
    companyWebsite: yup.string().required("Please enter company website"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>
export type CompanySizeInputTypes = {
  id: number
  size: string
  active: boolean
}
export default function CreateOrganization() {
  const [companySize, setCompanySize] = useState<CompanySizeInputTypes>()
  const router = useRouter()
  const { path, skipped, status } = router.query
  const { errorToast } = useNotification()
  const createOrganizationMutation = useMutation({
    mutationFn: createOrganization,
    onSuccess: async (data) => {
      Cookies.set("c1-orgId", data?.id)
      if (path) {
        router.push(
          `/organization-created?path=${path}&skipped=${skipped}&status=${status}`
        )
        return
      }
      router.push(`/organization-created?status=${status}`)
    },
    onError: (e: AxiosError) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<Inputs>({ resolver: yupResolver(schema), mode: "onBlur" })
  const onSubmit: SubmitHandler<Inputs> = ({ companyName, companyWebsite }) => {
    createOrganizationMutation.mutate({
      name: companyName,
      website: companyWebsite,
      size: companySize?.size ?? "",
    })
  }

  return (
    <AuthLayout step="2">
      <Typography className="mb-[16px]" variant="h2">
        Create an Organisation
      </Typography>
      <Typography className="leading-[26px]" variant="muted">
        We just need some basic company information from you to get started on
        Cafe One.
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-[49px] w-full">
        <Label htmlFor="companyName">Your company name</Label>
        <Input
          id="companyName"
          containerClasses="mb-[25px] mt-[16px]"
          placeholder="e.g. CafeOne"
          type="text"
          {...register("companyName")}
          error={errors?.companyName?.message}
        />
        <Label htmlFor="companyWebsite">Company&apos;s website</Label>
        <Input
          id="companyWebsite"
          containerClasses="mb-[25px] mt-[16px]"
          placeholder="Enter company url"
          type="text"
          {...register("companyWebsite")}
          error={errors?.companyWebsite?.message}
        />
        <Label htmlFor="email">Company Size</Label>
        <CompanySizeInput setCompanySize={setCompanySize} />
        <Button
          className="mt-[40px] w-full"
          variant="secondary"
          size="lg"
          type="submit"
          loading={createOrganizationMutation.isLoading}
          disabled={!isValid}
        >
          Create Organization
        </Button>
      </form>
      {createOrganizationMutation.isLoading && (
        <Spinner text="Creating Organization" />
      )}
    </AuthLayout>
  )
}
