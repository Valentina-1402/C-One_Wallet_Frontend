import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { GeneralModalPropTypes } from "@/types/types"
import { SelectInput } from "@/components/ui/ReactSelect"
import { Button } from "@/components/ui/button"
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/Form"
import { Typography } from "@/components/Typography"

interface UpdateOrganizationChargesProps extends GeneralModalPropTypes {}

const schema = yup.object({
  paymentType: yup
    .object()
    .shape({
      label: yup.string().required("Payment type is required"),
      value: yup.string().required("Payment type is required"),
    })
    .required("Payment type is required"),
  currentAmount: yup.string().required("Current amount is required"),
  newChargesAmount: yup.string().required("New charges amount is required"),
})
type Inputs = yup.InferType<typeof schema>

const UpdateOrganizationCharges = ({
  close,
}: UpdateOrganizationChargesProps) => {
  const paymentTypeOptions = [{ value: "Transfer", label: "Transfer" }]
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    defaultValues: {
      currentAmount: "",
      newChargesAmount: "",
    },
    mode: "onBlur",
  })
  function onClose() {
    close()
  }
  const onSubmit = form.handleSubmit(async (values) => {
    console.log("vali: ", values)
  })
  return (
    <DialogContent className="sm:max-w-[592px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Update Get Payed Charges
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={onSubmit}>
          <FormField
            control={form.control}
            name="paymentType"
            render={({ field: { ref, ...rest } }) => (
              <FormItem className="mb-6">
                <FormLabel>Payment Type</FormLabel>
                <SelectInput
                  placeholder="Select blacklist attribute"
                  options={paymentTypeOptions}
                  {...rest}
                />
                <p className="text-sm font-medium text-destructive">
                  {form.formState.errors.paymentType?.message ||
                    form.formState.errors.paymentType?.value?.message}
                </p>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="currentAmount"
            render={({ field }) => (
              <FormItem className="mb-6">
                <FormLabel>Current Amount</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="Enter amount" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="newChargesAmount"
            render={({ field }) => (
              <FormItem className="mb-6">
                <FormLabel> New Charges Amount</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="Enter amount" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <DialogFooter className="mt-14 grid grid-cols-4">
            <Button onClick={onClose} size="lg" variant="grey" type="button">
              Cancel
            </Button>
            <Button
              className="col-span-3"
              size="lg"
              variant="secondary"
              type="submit"
            >
              Update Charges
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export default UpdateOrganizationCharges
