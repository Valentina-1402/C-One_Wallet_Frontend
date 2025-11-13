import { useRouter } from "next/router"
import { useStoreFormProgress } from "@/api/form-progress/store-form-progress"
import { useGeneralContext } from "@/context/GeneralContext"
import { yupResolver } from "@hookform/resolvers/yup"
import { SubmitHandler, useForm } from "react-hook-form"
import * as yup from "yup"

import { fileSchema } from "@/lib/reusable-schemas"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import FileUpload from "@/components/FileUpload"
import SimpleSteps from "@/components/SimpleSteps"
import { Typography } from "@/components/Typography"
import ClientOnly from "@/components/layouts/ClientOnly"
import VerifyOrganizationLayout from "@/components/layouts/VerifyOrganizationLayout"
import useNotification from "@/components/useNotification"

const schema = yup.object({
  cacNumber: yup.string().required("Please enter number"),
  tin: yup
    .string()
    .matches(
      /^[\d-]*$/,
      "Invalid TIN format. Please enter numbers and hyphens only."
    )
    .required("Please enter TIN"),
  memart: fileSchema,
  cacDocument: fileSchema,
})

type Inputs = yup.InferType<typeof schema>

const defaultFile = { name: "", url: "", size: 0 }
export default function OrganizationDocuments() {
  const { existingData, mediaData } = useGeneralContext()
  const { mutate: storeFormProgress, isLoading } = useStoreFormProgress()
  const { errorToast } = useNotification()
  const router = useRouter()
  const { path, skipped, status, from } = router.query
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
  } = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    values: {
      cacNumber: existingData?.cacNumber ?? "",
      tin: existingData?.tin ?? "",
      memart: existingData?.memart ?? defaultFile,
      cacDocument: existingData?.cacDocument ?? defaultFile,
    },
  })

  const onSubmit: SubmitHandler<Inputs> = async (formValues) => {
    if (!formValues?.memart?.url || !formValues?.cacDocument?.url) {
      errorToast("Plese select files to upload")
      return
    }

    console.log("formvalues: ", formValues)

    storeFormProgress({
      formName: "kyc_verification",
      progress: 2,
      media: mediaData,
      data: { ...existingData, ...formValues },
    })
    if (path) {
      if (from) {
        router.push(
          `/verify-organization/review-details?path=${path}&skipped=${skipped}&status=${status}`,
          undefined,
          { shallow: true }
        )
      } else {
        router.push(
          `/verify-organization/organization-representatives?path=${path}&skipped=${skipped}&status=${status}`,
          undefined,
          { shallow: true }
        )
      }
      return
    } else {
      if (from) {
        router.push(`/verify-organization/review-details?status=${status}`)
      } else {
        router.push(
          `/verify-organization/organization-representatives?status=${status}`
        )
      }
    }
  }

  return (
    <ClientOnly>
      <VerifyOrganizationLayout step="2">
        <section className="mt-[34px] px-[48px]">
          <section className="mt-[26px] flex items-center justify-center">
            <div className="flex max-w-[430px] flex-col items-start">
              <Typography className="mb-[16px]" variant="h2">
                Organization Document
              </Typography>
              <Typography className="leading-[26px]" variant="muted">
                The Information CafeOne collects about your organisation helps
                us meet requirements from regulators, financial partners, and
                our Services Agreement
              </Typography>
              <div className="mb-[40px] mt-[50px]">
                <SimpleSteps />
              </div>
              <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
                <Label required htmlFor="cac">
                  CAC (RC Number)
                </Label>
                <Input
                  containerClasses="mt-[17px] mb-[40px]"
                  className="w-full"
                  type="text"
                  placeholder="Enter number"
                  {...register("cacNumber")}
                  error={errors.cacNumber?.message}
                />
                <Label required htmlFor="cac">
                  TIN
                </Label>
                <Input
                  containerClasses="mt-[17px] mb-[40px]"
                  className="w-full"
                  type="text"
                  placeholder="Enter number"
                  {...register("tin")}
                  error={errors.tin?.message}
                />
                <Label required htmlFor="cacDocument">
                  CAC Document
                </Label>
                <div className="mb-[40px] mt-[16px]">
                  <FileUpload
                    file={getValues("cacDocument")}
                    fileUploadkey="cacDocument"
                    onFileUpload={(file, url) =>
                      !url
                        ? undefined
                        : setValue("cacDocument", {
                            name: file[0]?.name,
                            url,
                            size: file[0]?.size,
                          })
                    }
                    fileTypes={{ "image/*": [], "application/pdf": [] }}
                  />
                </div>
                <Label required htmlFor="memart">
                  Memart
                </Label>
                <div className="mb-[40px] mt-[16px]">
                  <FileUpload
                    file={getValues("memart")}
                    fileUploadkey="memart"
                    onFileUpload={(file, url) =>
                      !url
                        ? undefined
                        : setValue("memart", {
                            name: file[0]?.name,
                            url,
                            size: file[0]?.size,
                          })
                    }
                    fileTypes={{ "image/*": [], "application/pdf": [] }}
                  />
                </div>
                <div className="mt-[40px] flex justify-between">
                  <Button
                    className="basis-[154px]"
                    size="lg"
                    type="button"
                    variant="grey"
                    onClick={() => router.back()}
                  >
                    Go Back
                  </Button>
                  <Button
                    className="basis-[154px]"
                    size="lg"
                    type="submit"
                    variant="secondary"
                    loading={isLoading}
                  >
                    Next
                  </Button>
                </div>
              </form>
            </div>
          </section>
        </section>
      </VerifyOrganizationLayout>
    </ClientOnly>
  )
}
