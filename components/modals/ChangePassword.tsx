import { useUpdatePassword } from "@/api/auth/update-password"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { CurrentUser, GeneralModalPropTypes } from "@/types/types"
import { passwordSchema } from "@/lib/data"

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
import useNotification from "../useNotification"

const schema = yup
  .object({
    oldPassword: yup.string().required("Old password is required"),
    newPasword: passwordSchema,
  })
  .required()

type Inputs = yup.InferType<typeof schema>

interface ChangePassword extends GeneralModalPropTypes {
  user: CurrentUser
}

const ChangePassword = ({ close, user }: ChangePassword) => {
  const { successToast } = useNotification()
  const { mutateAsync: resetPassword, isLoading } = useUpdatePassword()
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      oldPassword: "",
      newPasword: "",
    },
  })
  function onClose() {
    close()
    form.reset()
  }
  async function onSubmit(values: yup.InferType<typeof schema>) {
    const inputs = {
      emailAddress: user.email as string,
      newPassword: values.newPasword,
      oldPassword: values.oldPassword,
    }
    try {
      await resetPassword(inputs)
      successToast("Password changed successfully")
      onClose()
    } catch (e) {
      console.error(e)
    }
  }
  return (
    <DialogContent className="sm:max-w-[662px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Change Password
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="mb-8">
            <FormField
              control={form.control}
              name="oldPassword"
              render={({ field }) => (
                <FormItem className="mb-10">
                  <FormLabel>Old Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Enter old password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="newPasword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Enter new passwrd"
                      {...field}
                    />
                  </FormControl>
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
              loading={isLoading}
            >
              Change password
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export default ChangePassword
