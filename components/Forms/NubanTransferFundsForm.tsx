import { useContext, useEffect } from "react"
import { useGetBanksQuery } from "@/api/bank/get-banks"
import { useExternalWalletTransferMutation } from "@/api/wallet/external-wallet-transfer"
import { useGetWalletsQuery } from "@/api/wallet/get-wallets"
import { useResolveAccountNameMutation } from "@/api/wallet/resolve-account-name"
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
import { Typography } from "../Typography"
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
    accountNumber: yup.string().required("Please enter account number"),
    bank: yup
      .object({
        value: yup.string(),
        label: yup.string(),
      })
      .required("Please select a bank"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>

const NubanTransferFundsForm = ({ close }: GeneralModalPropTypes) => {
  const { customer } = useContext(GeneralContext)
  const orgId = Cookies.get("c1-orgId")
  const { mutate: walletTransfer, isLoading } =
    useExternalWalletTransferMutation()
  const { data } = useGetWalletsQuery(customer?.userId as string)
  const { data: banks } = useGetBanksQuery()
  const {
    mutate: resolveAccountName,
    isLoading: isResolving,
    accountName,
  } = useResolveAccountNameMutation()

  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      amount: "",
      accountNumber: "",
    },
  })
  function onClose() {
    close()
    form.reset()
  }
  function onSubmit(values: yup.InferType<typeof schema>) {
    const inputs = {
      fromWalletAccountNumber: values.transferFrom.value,
      toExternalAccountNumber: values.accountNumber,
      accountName: accountName,
      bankName: values.bank.label,
      bankCode: values.bank?.value,
      amount: +values.amount,
      ownerId: customer?.userId,
      organizationId: orgId,
    }
    walletTransfer(inputs)
  }

  useEffect(() => {
    const subscription = form.watch(({ accountNumber, bank }) => {
      if (accountNumber?.length === 10 && bank) {
        resolveAccountName({
          accountNumber,
          bankCode: bank.value,
        })
      }
    })
    return () => subscription.unsubscribe()
  }, [form.watch])

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="mb-8">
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
            name="accountNumber"
            render={({ field }) => (
              <FormItem className="mb-10">
                <FormLabel className="font-semibold">Account Number</FormLabel>
                <FormControl>
                  <Input placeholder="Enter account number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="bank"
            render={({ field: { onChange, ref, ...rest } }) => (
              <FormItem>
                <FormLabel className={cn("font-semibold", labelVariants)}>
                  Select bank
                </FormLabel>
                <SelectInput
                  placeholder="Search or type in recipients bank"
                  onChange={onChange}
                  options={banks?.map((bank) => ({
                    value: bank.code,
                    label: bank.name,
                  }))}
                  {...rest}
                />
                <FormMessage />
              </FormItem>
            )}
          />
          {isResolving && <Spinner text="Fetching account name" />}
          <Typography className="mt-3 text-sm capitalize">
            {accountName.toLowerCase()}
          </Typography>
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

export default NubanTransferFundsForm
