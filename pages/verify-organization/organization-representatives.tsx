import React from "react"
import { useRouter } from "next/router"
import { useStoreFormProgress } from "@/api/form-progress/store-form-progress"
import { useGeneralContext } from "@/context/GeneralContext"
import { yupResolver } from "@hookform/resolvers/yup"
import { SubmitHandler, useFieldArray, useForm } from "react-hook-form"
import * as yup from "yup"

import { fileSchema } from "@/lib/reusable-schemas"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import FileUpload from "@/components/FileUpload"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/Form"
import SimpleSteps from "@/components/SimpleSteps"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"
import VerifyOrganizationLayout from "@/components/layouts/VerifyOrganizationLayout"
import useNotification from "@/components/useNotification"

const schema = yup.object({
  listOfDirectors: yup
    .array()
    .of(
      yup.object().shape({
        lastName: yup.string().required("Last name is required"),
        firstName: yup.string().required("First name is required"),
        bvn: yup
          .string()
          .matches(
            /^[\d-]*$/,
            "Invalid BVN format. Please enter numbers and hyphens only."
          )
          .matches(
            /^.{11}$/,
            "Invalid BVN format. Please enter not more or less than 11 digits"
          )
          .required("Please enter BVN"),
        nin: yup
          .string()
          .matches(
            /^[\d-]*$/,
            "Invalid NIN format. Please enter numbers and hyphens only."
          )
          .matches(
            /^.{11}$/,
            "Invalid NIN format. Please enter not more or less than 11 digits"
          )
          .required("Please enter NIN"),
        validIdUrl: fileSchema,
      })
    )
    .required("A principal director is required"),
})
const defaultFile = { name: "", url: "", size: 0 }

type Inputs = yup.InferType<typeof schema>
export default function OrganizationRepresentatives() {
  const router = useRouter()
  const { mutateAsync: storeFormProgress, isLoading } = useStoreFormProgress()
  const { path, skipped, status: stepStatus } = router.query
  const { errorToast } = useNotification()
  const { existingData, mediaData } = useGeneralContext()

  const newDirector = () => {
    return {
      firstName: "",
      lastName: "",
      bvn: "",
      nin: "",
      validIdUrl: defaultFile,
    }
  }

  React.useEffect(() => {
    console.log("existingData: ", existingData)
    if (existingData) {
      form.reset({
        listOfDirectors: existingData?.listOfDirectors,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [existingData])
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    values: {
      listOfDirectors: existingData?.listOfDirectors ?? [newDirector()],
    },
  })
  const onSubmit: SubmitHandler<Inputs> = async (formValues) => {
    formValues.listOfDirectors.forEach((dir) => {
      if (!dir.validIdUrl) {
        errorToast("Please upload director ID!")
        return
      }
    })

    console.log("formValues: ", formValues)

    try {
      await storeFormProgress({
        formName: "kyc_verification",
        progress: 3,
        media: mediaData,
        data: { ...existingData, ...formValues },
      })
      if (stepStatus === undefined || stepStatus === "undefined") {
        const urlStatus = ["2-completed"]
        if (path) {
          router.push(
            `/verify-organization/review-details?path=${path}&skipped=${skipped}&status=${encodeURIComponent(
              JSON.stringify(urlStatus)
            )}`,
            undefined,
            { shallow: true }
          )
          return
        } else {
          router.push(
            `/verify-organization/review-details?skipped=${skipped}&status=${encodeURIComponent(
              JSON.stringify(urlStatus)
            )}`,
            undefined,
            { shallow: true }
          )
        }
      } else {
        const parsedStepStatus: string[] = JSON.parse(stepStatus.toString())
        parsedStepStatus.push("2-completed")
        if (path) {
          router.push(
            `/verify-organization/review-details?path=${path}&skipped=${skipped}&status=${JSON.stringify(
              parsedStepStatus
            )}`,
            undefined,
            { shallow: true }
          )
          return
        }
        router.push(
          `/verify-organization/review-details?status=${JSON.stringify(
            parsedStepStatus
          )}`
        )
      }
    } catch (e) {
      console.error
    }
    if (stepStatus === undefined || stepStatus === "undefined") {
      const urlStatus = ["2-completed"]
      if (path) {
        router.push(
          `/verify-organization/review-details?path=${path}&skipped=${skipped}&status=${encodeURIComponent(
            JSON.stringify(urlStatus)
          )}`,
          undefined,
          { shallow: true }
        )
        return
      } else {
        router.push(
          `/verify-organization/review-details?skipped=${skipped}&status=${encodeURIComponent(
            JSON.stringify(urlStatus)
          )}`,
          undefined,
          { shallow: true }
        )
      }
    } else {
      const parsedStepStatus: string[] = JSON.parse(stepStatus.toString())
      parsedStepStatus.push("2-completed")
      if (path) {
        router.push(
          `/verify-organization/review-details?path=${path}&skipped=${skipped}&status=${JSON.stringify(
            parsedStepStatus
          )}`,
          undefined,
          { shallow: true }
        )
        return
      }
      router.push(
        `/verify-organization/review-details?status=${JSON.stringify(
          parsedStepStatus
        )}`
      )
    }
  }

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "listOfDirectors",
  })

  return (
    <VerifyOrganizationLayout className="mt-[50px]" step="2">
      <section className="mt-[34px] px-[48px]">
        <section className="mt-[26px] flex items-center justify-center">
          <div className="flex max-w-[430px] flex-col items-start">
            <Typography className="mb-[16px]" variant="h2">
              Organisation Representatives
            </Typography>
            <Typography className="leading-[26px]" variant="muted">
              Tell us a few details about the business owner and principla
              shareholders. Upload necessary documents.
            </Typography>
            <div className="mb-[40px] mt-[50px]">
              <SimpleSteps />
            </div>
            <Form {...form}>
              <form className="w-full" onSubmit={form.handleSubmit(onSubmit)}>
                <div className="mb-[32px] rounded-lg bg-accent-foreground px-[16px] py-[11px]">
                  <Typography className="text-primary-forground text-[15px] font-semibold">
                    Director’s Information
                  </Typography>
                </div>
                <div className="container">
                  {fields.map((field, index) => (
                    <React.Fragment key={field.id}>
                      {fields.length > 1 && <Separator className="my-6" />}
                      <FormField
                        control={form.control}
                        name={`listOfDirectors.${index}.firstName`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel required>Director Legal Name</FormLabel>
                            <FormControl>
                              <Input
                                containerClasses="mt-[17px] mb-[12px]"
                                className="w-full"
                                type="text"
                                placeholder="First name"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`listOfDirectors.${index}.lastName`}
                        render={({ field }) => (
                          <FormItem className="mb-[35px]">
                            <FormControl>
                              <Input
                                containerClasses="mt-[17px]"
                                className="w-full"
                                type="text"
                                placeholder="Last name"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`listOfDirectors.${index}.bvn`}
                        render={({ field }) => (
                          <FormItem className="mb-[35px]">
                            <FormLabel required>
                              BVN (Bank Verification Number)
                            </FormLabel>
                            <FormControl>
                              <Input
                                containerClasses="mt-[17px]"
                                className="w-full"
                                type="text"
                                placeholder="Enter number"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`listOfDirectors.${index}.nin`}
                        render={({ field }) => (
                          <FormItem className="mb-[35px]">
                            <FormLabel required>
                              NIN (National Identification Number)
                            </FormLabel>
                            <FormControl>
                              <Input
                                containerClasses="mt-[17px]"
                                className="w-full"
                                type="text"
                                placeholder="Enter number"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Label required htmlFor="directorId">
                        Identification Document
                      </Label>
                      <div className="mt-[12px]">
                        <FileUpload
                          file={form.getValues(
                            `listOfDirectors.${index}.validIdUrl`
                          )}
                          onFileUpload={(file, url) => {
                            if (!url) return
                            form.setValue(
                              `listOfDirectors.${index}.validIdUrl`,
                              {
                                name: file[0]?.name,
                                url,
                                size: file[0]?.size,
                              }
                            )
                          }}
                          fileUploadkey="listOfDirectors.${index}.validIdUrl"
                          fileTypes={{ "image/*": [], "application/pdf": [] }}
                        />
                      </div>
                    </React.Fragment>
                  ))}

                  <div className="flex justify-end">
                    <Button
                      onClick={() => append(newDirector())}
                      variant="ghost"
                      className="p-0 text-sm font-medium underline"
                    >
                      <Icons.plus className="mr-2" /> Add Another Director
                    </Button>
                  </div>
                </div>
                <div className="container">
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
                </div>
              </form>
            </Form>
          </div>
        </section>
      </section>
    </VerifyOrganizationLayout>
  )
}
