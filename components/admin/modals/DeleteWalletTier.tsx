import Link from "next/link"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { GeneralModalPropTypes, GetAdminUsersResponse } from "@/types/types"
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

interface DeleteWalletTierPropTypes extends GeneralModalPropTypes {}

const schema = yup.object({
  password: yup.string().required("Password is required"),
})
type Inputs = yup.InferType<typeof schema>

const DeleteWalletTier = ({ close }: DeleteWalletTierPropTypes) => {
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
            Delete Wallet Tier
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <div className="mb-8">
        <Typography variant="h2" className="mb-4">
          Delete Organization
        </Typography>
        <Typography variant="muted">
          By deleting Organization, you will lose access to all of the
          associated data and immediately log everyone out from CafeOne Wallet.
        </Typography>
      </div>
      <Form {...form}>
        <form onSubmit={onSubmit}>
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="mb-6">
                <FormLabel className="font-semibold">
                  Enter Password to confirm deletion
                </FormLabel>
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
              Delete
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export default DeleteWalletTier
