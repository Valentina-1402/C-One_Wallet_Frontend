import { useAdminVerifyOrganization } from "@/api/admin/organization/verify-organization"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { AdminOrganizations, GeneralModalPropTypes } from "@/types/types"
import { Textarea } from "@/components/ui/textarea"
import useNotification from "@/components/useNotification"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../Form"
import { Typography } from "../../Typography"
import { SelectInput } from "../../ui/ReactSelect"
import { Button } from "../../ui/button"
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../ui/dialog"

interface RejectKycProps extends GeneralModalPropTypes {
  organization: AdminOrganizations
}
const schema = yup
  .object({
    comment: yup.string(),
    reason: yup
      .object()
      .shape({
        label: yup.string().required("Reason is required"),
        value: yup.string().required("Reason is required"),
      })
      .required("Reason is required"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>

const reasonOptions = [
  {
    label: "Incomplete Documentation", value: "incomplete-documentation",
  },
  {
    label: "Expired Documents", value: "expired-documents",
  },
  {
    label: "Illegible Copies", value: "illegible-copies",
  },
  {
    label: "Mismatched Information", value: "mismatched-information",
  },
  {
    label: "Incorrect Document Type", value: "incorrect-document-type",
  },
  {
    label: "Poor Image Quality", value: "poor-image-quality",
  },
  {
    label: "Fraudulent Documents", value: "fraudulent-documents",
  },
  {
    label: "Unverifiable Information", value: "unverifiable-information",
  },
  {
    label: "Non-Compliance with Regulations", value: "non-compliance-with-regulations",
  },
]

const RejectKyc = ({ close, organization }: RejectKycProps) => {
  const { mutateAsync, isLoading } = useAdminVerifyOrganization(
    organization?.id as string
  )
  const { successToast } = useNotification()
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      comment: "",
    },
  })
  async function onSubmit(values: yup.InferType<typeof schema>) {
    try {
      await mutateAsync({
        id: organization?.id as string,
        verify: false,
      })
      successToast("Organization's KYC has been rejected")
      form.reset()
      close()
    } catch (e) {
      console.error(e)
    }
  }
  return (
    <DialogContent className="sm:max-w-[662px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Reject KYC Submission
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="mb-8">
            <FormField
              control={form.control}
              name="reason"
              render={({ field: { ref, ...rest } }) => (
                <FormItem className="mb-10">
                  <FormLabel className="font-semibold">Select Reason</FormLabel>
                  <SelectInput
                    placeholder="Select reason"
                    options={reasonOptions}
                    {...rest}
                  />
                  <p className="text-sm font-medium text-destructive">
                    {form.formState.errors.reason?.message ||
                      form.formState.errors.reason?.value?.message}
                  </p>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="comment"
              render={({ field }) => (
                <FormItem className="mb-10">
                  <FormLabel className="font-semibold">
                    Tell us what happened
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Type in any helpful details here"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <DialogFooter className="mt-14 grid grid-cols-4 gap-4">
            <Button
              onClick={() => {
                close()
                form.reset()
              }}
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
              Reject KYC Submission
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export default RejectKyc
