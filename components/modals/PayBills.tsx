import { useContext } from "react"
import { useGetWalletsQuery } from "@/api/wallet/get-wallets"
import { GeneralContext } from "@/context/GeneralContext"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { GeneralModalPropTypes } from "@/types/types"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../Form"
import { Typography } from "../Typography"
import { SelectInput } from "../ui/ReactSelect"
import { Button } from "../ui/button"
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"
import { Input } from "../ui/input"

const objSchema = (message: string) =>
  yup
    .object({
      value: yup.string(),
      label: yup.string(),
    })
    .required(message)
const schema = yup
  .object({
    billType: yup
      .object({
        value: yup.string(),
        label: yup.string(),
      })
      .required("Bill type is required"),
    paymentFrom: objSchema("Payment from is required"),
    amount: yup.string().required("Amount is required"),
    idNumber: yup.string().required("Meter/ID number is required"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>

const PayBills = ({ close }: GeneralModalPropTypes) => {
  const { customer } = useContext(GeneralContext)
  const { data } = useGetWalletsQuery(customer?.userId as string)
  const billTypes = [
    { value: "internet", label: "Internet" },
    { value: "light", label: "Light" },
  ]
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      amount: "",
      idNumber: "",
    },
  })
  function onSubmit(values: yup.InferType<typeof schema>) {
    console.log("values: ", values)
  }
  return (
    <DialogContent className="sm:max-w-[662px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Pay Bills
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="mb-8">
            <FormField
              control={form.control}
              name="billType"
              render={({ field: { onChange, ref, ...rest } }) => (
                <FormItem className="mb-10">
                  <FormLabel className="font-semibold">Bill Type:</FormLabel>
                  <SelectInput
                    placeholder="Select bill type"
                    onChange={onChange}
                    options={billTypes}
                    {...rest}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="paymentFrom"
              render={({ field: { onChange, ref, ...rest } }) => (
                <FormItem className="mb-10">
                  <FormLabel className="font-semibold">
                    Transfer From:
                  </FormLabel>
                  <SelectInput
                    placeholder="Select an account"
                    onChange={onChange}
                    options={data?.wallets.map((wallet) => {
                      return {
                        value: wallet.internalAccountId,
                        label: wallet.walletProviders[0]?.accountNumber,
                      }
                    })}
                    {...rest}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem className="mb-10">
                  <FormLabel className="font-semibold">Amount</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter amount" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="idNumber"
              render={({ field }) => (
                <FormItem className="mb-10">
                  <FormLabel className="font-semibold">
                    Metre Number / ID Number
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="ID number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <DialogFooter className="mt-14 grid grid-cols-4">
            <Button onClick={close} size="lg" variant="grey" type="button">
              Cancel
            </Button>
            <Button
              className="col-span-3"
              size="lg"
              variant="secondary"
              type="submit"
            >
              Make Payment
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export default PayBills
