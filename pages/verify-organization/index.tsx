import { useRouter } from "next/router"
import { useStoreFormProgress } from "@/api/form-progress/store-form-progress"
import { useGeneralContext } from "@/context/GeneralContext"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { organizationTypes } from "@/lib/data"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { labelVariants } from "@/components/ui/label"
import PhoneNumberInput from "@/components/ui/phone-input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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
import ClientOnly from "@/components/layouts/ClientOnly"
import VerifyOrganizationLayout from "@/components/layouts/VerifyOrganizationLayout"

const schema = yup.object({
  street: yup.string().required("Please enter street"),
  lgaName: yup.string().required("Please enter LGA Name"),
  stateName: yup.string().required("Please enter state name"),
  phone: yup.string().required("Please enter phone number"),
  city: yup.string().required("Please enter city"),
  organizationType: yup.string().required("Please enter type of organization"),
  natureOfBusiness: yup.string(),
  emailAddress: yup.string().email().required("Please enter email address"),
})

type Inputs = yup.InferType<typeof schema>
export default function VerifyOrganization() {
  const router = useRouter()
  const { mutate: storeFormProgress, isLoading } = useStoreFormProgress()
  const { existingData, mediaData } = useGeneralContext()
  const { path, skipped, status, from } = router.query
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    values: {
      street: existingData?.street ?? "",
      lgaName: existingData?.lgaName ?? "",
      stateName: existingData?.stateName ?? "",
      emailAddress: existingData?.emailAddress ?? "",
      phone: existingData?.phone ?? "",
      city: existingData?.city ?? "",
      organizationType: existingData?.organizationType ?? "",
      natureOfBusiness: existingData?.natureOfBusiness ?? "",
    },
  })
  function onSubmit(data: yup.InferType<typeof schema>) {
    storeFormProgress({
      formName: "kyc_verification",
      progress: 1,
      data: { ...existingData, ...data },
      media: mediaData,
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
          `/verify-organization/organization-documents?path=${path}&skipped=${skipped}&status=${status}`,
          undefined,
          { shallow: true }
        )
      }
    } else {
      if (from) {
        router.push(
          `/verify-organization/review-details?status=${status}`,
          undefined,
          { shallow: true }
        )
      } else {
        router.push(
          `/verify-organization/organization-documents?status=${status}`,
          undefined,
          { shallow: true }
        )
      }
    }
  }
  return (
    <ClientOnly>
      <VerifyOrganizationLayout step="2">
        <section className="mt-[34px] px-[48px]">
          <p
            onClick={() => router.push(`/?verificationSkipped=${true}`)}
            className="cursor-pointer text-right text-[15px] font-semibold text-primary-alternate"
          >
            Skip this process{" "}
            <Icons.chevronsRight className="inline h-[20px] w-[20px]" />
          </p>
          <section className="mt-[26px] flex items-center justify-center">
            <div className="flex max-w-[430px] flex-col items-start">
              <Typography className="mb-[16px]" variant="h2">
                Tell us about your Organisation
              </Typography>
              <Typography className="leading-[26px]" variant="muted">
                The Information CafeOne collects about your organisation helps
                us meet requirements from regulators, financial partners, and
                our Services Agreement
              </Typography>
              <div className="mb-[40px] mt-[24px]">
                <SimpleSteps />
              </div>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                  <FormField
                    control={form.control}
                    name="street"
                    render={({ field }) => (
                      <FormItem className="mt-[48px]">
                        <FormLabel required className={cn(labelVariants)}>
                          Registered Organization Address
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="Street" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lgaName"
                    render={({ field }) => (
                      <FormItem className="mt-[24px]">
                        <FormControl>
                          <Input placeholder="LGA Name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem className="mt-[12px]">
                        <FormControl>
                          <Input placeholder="City" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="stateName"
                    render={({ field }) => (
                      <FormItem className="mt-[12px]">
                        <FormControl>
                          <Input placeholder="State" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem className="mt-[12px]">
                        <FormControl>
                          <PhoneNumberInput
                            {...field}
                            className=""
                            placeholder="Enter phone number"
                            onChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="emailAddress"
                    render={({ field }) => (
                      <FormItem className="mt-[12px]">
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="Email Address"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="organizationType"
                    render={({ field }) => (
                      <FormItem className="mt-[48px]">
                        <FormLabel required>Type of Organisation</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={
                            existingData
                              ? existingData?.organizationType
                              : field.value
                          }
                        >
                          <FormControl>
                            <SelectTrigger className="w-[350px]">
                              <SelectValue placeholder="Select organization type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-primary-white">
                            {organizationTypes.map((orgType) => (
                              <SelectItem
                                key={orgType.value}
                                value={orgType.value}
                              >
                                {orgType.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="natureOfBusiness"
                    render={({ field }) => (
                      <FormItem className="mt-[48px]">
                        <FormLabel className={cn(labelVariants)}>
                          Nature of Business
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter nature of business"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    size="lg"
                    className="mt-[40px] w-full"
                    variant="secondary"
                    type="submit"
                    loading={isLoading}
                  >
                    Next
                  </Button>
                </form>
              </Form>
            </div>
          </section>
        </section>
      </VerifyOrganizationLayout>
    </ClientOnly>
  )
}
