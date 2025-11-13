import { useContext } from "react"
import { useGetWalletsQuery } from "@/api/wallet/get-wallets"
import { useWalletTransferMutation } from "@/api/wallet/wallet-transfer"
import { GeneralContext } from "@/context/GeneralContext"
import { yupResolver } from "@hookform/resolvers/yup"
import Cookies from "js-cookie"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { GeneralModalPropTypes } from "@/types/types"
import { cn } from "@/lib/utils"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../Form"
import Spinner from "../Spinner"
import { SelectInput } from "../ui/ReactSelect"
import { Button } from "../ui/button"
import { DialogFooter } from "../ui/dialog"
import { Input } from "../ui/input"
import { labelVariants } from "../ui/label"

const schema = yup
  .object({
    amount: yup.string().required("Account name is required"),
    transferFrom: yup
      .object({
        value: yup.string(),
        label: yup.string(),
      })
      .required("Please select an account"),
    transferTo: yup
      .object({
        value: yup.string(),
        label: yup.string(),
      })
      .required("Please select an account"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>

const TransferFundsForm = ({ close }: GeneralModalPropTypes) => {
  const { customer } = useContext(GeneralContext)
  const { mutate: walletTransfer, isLoading } = useWalletTransferMutation()
  const { data } = useGetWalletsQuery(customer?.userId as string)
  const orgId = Cookies.get("c1-orgId")

  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      amount: "",
    },
  })
  function onClose() {
    close()
    form.reset()
  }
  function onSubmit(values: yup.InferType<typeof schema>) {
    const inputs = {
      fromAccountNumber: values.transferFrom.value,
      toAccountNumber: values.transferTo.value,
      amount: +values.amount,
      ownerId: customer?.userId,
      organizationId: orgId,
    }
    walletTransfer(inputs)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="mb-8">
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
            name="transferFrom"
            render={({ field: { onChange, ref, ...rest } }) => (
              <FormItem className="mb-10">
                <FormLabel className={cn("font-semibold", labelVariants)}>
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
            name="transferTo"
            render={({ field: { onChange, ref, ...rest } }) => (
              <FormItem>
                <FormLabel className={cn("font-semibold", labelVariants)}>
                  Transfer To:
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
        </div>
        <DialogFooter className="mt-[88px] grid grid-cols-4">
          <Button onClick={onClose} size="lg" variant="grey" type="button">
            Cancel
          </Button>
          <Button
            className="col-span-3"
            size="lg"
            variant="secondary"
            type="submit"
            loading={isLoading}
          >
            Transfer Funds
          </Button>
        </DialogFooter>
      </form>
      {isLoading && <Spinner text="Sending money..." />}
    </Form>
  )
}

export default TransferFundsForm
