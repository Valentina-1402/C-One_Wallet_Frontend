import Link from "next/link"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { AdminWalletTransaction, GeneralModalPropTypes } from "@/types/types"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../Form"
import { Typography } from "../Typography"
import { Button } from "../ui/button"
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"
import { Input } from "../ui/input"

interface ConfirmReversalPropTypes extends GeneralModalPropTypes {
  transaction: AdminWalletTransaction
}

const schema = yup.object({
  password: yup.string().required("Password is required"),
})
type Inputs = yup.InferType<typeof schema>

const ConfirmReversal = ({ close, transaction }: ConfirmReversalPropTypes) => {
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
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
            Confirm Reversal
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <div className="mb-8">
        <Typography variant="h2" className="mb-4">
          Enter your Password
        </Typography>
        <Typography variant="muted">
          This is a security check to verify it’s you
        </Typography>
      </div>
      <Form {...form}>
        <form onSubmit={onSubmit}>
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="mb-6">
                <FormLabel className="font-semibold">Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Enter your password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Link
            href="#"
            className="text-[15px] font-medium text-primary-alternate underline"
          >
            Forgot Password?
          </Link>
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
              Continue
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export default ConfirmReversal
