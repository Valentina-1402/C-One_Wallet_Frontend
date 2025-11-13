import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { GeneralModalPropTypes } from "@/types/types"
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

interface AddBankProps extends GeneralModalPropTypes {}

const schema = yup.object({
  bankName: yup.string().required("Bank name is required"),
  bankCode: yup.string().required("Bank Code is required"),
})
type Inputs = yup.InferType<typeof schema>

const AddBank = ({ close }: AddBankProps) => {
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    defaultValues: {
      bankName: "",
      bankCode: "",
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
            Add Bank
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={onSubmit}>
          <FormField
            control={form.control}
            name="bankName"
            render={({ field }) => (
              <FormItem className="mb-10">
                <FormLabel>Bank Name</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="Enter bank name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="bankCode"
            render={({ field }) => (
              <FormItem className="mb-10">
                <FormLabel>Bank Code</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="Enter bank code" {...field} />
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
              Add Bank
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export default AddBank
