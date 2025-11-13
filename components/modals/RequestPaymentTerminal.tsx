import { useContext } from "react"
import { useGetWalletsQuery } from "@/api/wallet/get-wallets"
import { GeneralContext } from "@/context/GeneralContext"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { GeneralModalPropTypes } from "@/types/types"
import { organizationTypes } from "@/lib/data"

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

const schema = yup
  .object({
    cardOrderingPaymentFrom: yup
      .object({
        value: yup.string().required("Please select an account"),
        label: yup.string().required("Please select an account"),
      })
      .required("Please select an account"),
    businessType: yup
      .object({
        value: yup.string().required("Please select a business type"),
        label: yup.string().required("Please select a business type"),
      })
      .required("Please select a business type"),
    addressLine1: yup.string().required("Address line 1 is required"),
    addressLine2: yup.string(),
    state: yup
      .object({
        value: yup.string().required(),
        label: yup.string().required(),
      })
      .required("Please select a state"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>

const RequestPaymentTerminal = ({ close }: GeneralModalPropTypes) => {
  const { customer } = useContext(GeneralContext)
  const { data } = useGetWalletsQuery(customer?.userId as string)
  const stateOptions = [
    { value: "lagos", label: "Lagos" },
    { value: "abuja", label: "Abuja" },
  ]
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      addressLine1: "",
      addressLine2: "",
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
            Request Payment Terminal
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Typography className="mb-3 text-base font-medium">
        A one time payment of <span className="font-semibold">N2000</span> is
        required to order a new POS
      </Typography>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="mb-8">
            <FormField
              control={form.control}
              name="cardOrderingPaymentFrom"
              render={({ field: { onChange, ref, ...rest } }) => (
                <FormItem className="mb-10">
                  <FormLabel className="font-semibold">
                    Card Ordering Payment From:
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
              name="businessType"
              render={({ field: { onChange, ref, ...rest } }) => {
                return (
                  <FormItem className="mb-10">
                    <FormLabel className="font-semibold">
                      Business Type
                    </FormLabel>
                    <SelectInput
                      placeholder="Select an option"
                      onChange={onChange}
                      options={organizationTypes}
                      {...rest}
                    />
                    <FormMessage />
                  </FormItem>
                )
              }}
            />
            <FormField
              control={form.control}
              name="addressLine1"
              render={({ field }) => (
                <FormItem className="mb-4">
                  <FormLabel className="font-semibold">
                    Home or Office Address
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="Address line 2" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="addressLine2"
              render={({ field }) => (
                <FormItem className="mb-10">
                  <FormControl>
                    <Input placeholder="Address line 2" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="state"
              render={({ field: { onChange, ref, ...rest } }) => (
                <FormItem className="mb-10">
                  <FormLabel className="font-semibold">State</FormLabel>
                  <SelectInput
                    placeholder="Select state"
                    onChange={onChange}
                    options={stateOptions}
                    {...rest}
                  />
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
              Request Terminal
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export default RequestPaymentTerminal
