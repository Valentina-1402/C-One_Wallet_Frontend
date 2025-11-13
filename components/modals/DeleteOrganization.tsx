import { useContext } from "react"
import Link from "next/link"
import { useVerifyPasswordMutation } from "@/api/auth/verify-password"
import { useDeleteOrganzationMutation } from "@/api/organization/delete-organization"
import { OrganizationContext } from "@/context/OrganizationContext"
import { yupResolver } from "@hookform/resolvers/yup"
import Cookies from "js-cookie"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { displayErrorMessage } from "@/lib/utils"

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
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"
import { Input } from "../ui/input"
import useNotification from "../useNotification"

const schema = yup
  .object({
    password: yup.string().required("Password is required"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>

type DeleteOrgPropTypes = {
  close: () => void
}
const DeleteOrganization = ({ close }: DeleteOrgPropTypes) => {
  const { currentOrganization } = useContext(OrganizationContext)
  const { mutateAsync: verifiedPassword, isSuccess } =
    useVerifyPasswordMutation()
  const { mutateAsync: deleteOrg, isLoading } = useDeleteOrganzationMutation()
  const { errorToast } = useNotification()
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    values: {
      password: "",
    },
  })

  const onSubmit = async (values: yup.InferType<typeof schema>) => {
    try {
      const verified = await verifiedPassword({ password: values.password })
      if (verified) {
        await deleteOrg({
          organizationId:
            currentOrganization?.id ?? Cookies.get("c1-orgId") ?? "",
        })
        close()
      } else {
        errorToast("Password is incorrect")
      }
    } catch (err: any) {
      console.error("error: ", err)
      errorToast(displayErrorMessage(err))
    }
  }
  return (
    <DialogContent className="sm:max-w-[600px]">
      <DialogHeader>
        <DialogTitle>
          <Typography
            className="mb-[27px] text-lg text-grey-alternate"
            variant="p"
          >
            Delete Organization
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <div>
        <Typography className="mb-5 text-lg" variant="h2">
          Delete Organization
        </Typography>
        <Typography className="text-grey-alternate" variant="p">
          By deleting Organization, you will lose access to all of the
          associated data and immediately log everyone out from CafeOne Wallet.
        </Typography>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-3">
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-medium">
                  Enter Password to confirm deletion
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter your password"
                    type="password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Link href="/reset-password">
            <Typography className="mt-3 text-[15px] text-primary-alternate underline">
              Forgot password?
            </Typography>
          </Link>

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
              Delete
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export { Dialog, DeleteOrganization }
