import { useContext } from "react"
import { useRouter } from "next/router"
import { useCreateWalletMutation } from "@/api/wallet/create-wallet"
import { useUpdateWalletMutation } from "@/api/wallet/update-wallet"
import { OrganizationContext } from "@/context/OrganizationContext"
import { yupResolver } from "@hookform/resolvers/yup"
import { useQueryClient } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { Customer, GeneralModalPropTypes, Wallet } from "@/types/types"
import { cn } from "@/lib/utils"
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
} from "../Form"
import Spinner from "../Spinner"
import { Typography } from "../Typography"
import { Button } from "../ui/button"
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"
import { Input } from "../ui/input"
import { labelVariants } from "../ui/label"
import useNotification from "../useNotification"

const schema = yup
  .object({
    accountName: yup.string().required("Account name is required"),
    currency: yup.string(),
  })
  .required()

type Inputs = yup.InferType<typeof schema>

interface CreateWalletPropTypes extends GeneralModalPropTypes {
  customer?: Customer
  wallet?: Wallet
}

const CreateWalletAccount = ({
  close,
  customer,
  wallet,
}: CreateWalletPropTypes) => {
  const queryClient = useQueryClient()
  const router = useRouter()
  const { successToast } = useNotification()
  const { currentOrganization } = useContext(OrganizationContext)
  const { mutateAsync: createWallet, isLoading } = useCreateWalletMutation()
  const { mutateAsync: updateWallet, isLoading: updatingWallet } =
    useUpdateWalletMutation()
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    values: {
      accountName: wallet?.accountName ?? "",
      currency: wallet?.currency ?? "",
    },
  })
  function onClose() {
    close()
    form.reset()
  }
  async function onSubmit(values: yup.InferType<typeof schema>) {
    const inputs = {
      ownerId: customer?.userId as string,
      organizationId: currentOrganization?.id as string,
      accountName: values.accountName,
      currency: values?.currency,
    }
    if (!wallet) {
      try {
        const res = await createWallet(inputs)
        queryClient.invalidateQueries(["wallets"])
        router.push(
          `/dashboard/wallets/${customer?.id}/wallet-created-feedback?accountNumber=${res.accountNumber}`
        )
      } catch (e) {
        console.error(e)
      }
    } else {
      try {
        await updateWallet({
          walletId: wallet.walletId,
          accountName: values.accountName,
          currency: values?.currency,
        })
        queryClient.invalidateQueries(["wallets"])
        successToast("Wallet updated successfully")
        onClose()
      } catch (e) {
        console.error(e)
      }
    }
  }
  return (
    <DialogContent className="sm:max-w-[662px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            {wallet ? "Edit Wallet Account" : "Create Wallet Account"}
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="mb-8">
            <FormField
              control={form.control}
              name="accountName"
              render={({ field }) => (
                <FormItem className="mb-10">
                  <FormLabel required className="font-semibold">
                    Account Name
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="Enter account name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="currency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={cn("font-semibold", labelVariants)}>
                    Select Currency
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select preferred currency" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-primary-white">
                      <SelectItem value="NGN">NGN</SelectItem>
                      <SelectItem value="USD">USD</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <DialogFooter className="mt-14 grid grid-cols-4">
            <Button onClick={onClose} size="lg" variant="grey" type="button">
              Cancel
            </Button>
            <Button
              className="col-span-3"
              size="lg"
              variant="secondary"
              type="submit"
              loading={isLoading || updatingWallet}
            >
              {wallet ? "Save Changes" : "Create Wallet Account"}
            </Button>
          </DialogFooter>
        </form>
      </Form>
      {isLoading && <Spinner text="Creating Customer Wallet Account..." />}
    </DialogContent>
  )
}

export default CreateWalletAccount
