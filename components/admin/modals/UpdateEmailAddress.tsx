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

interface UpdateEmailAddressPropsType extends GeneralModalPropTypes {
  data: GetAdminUsersResponse
}

const schema = yup.object({
  password: yup.string().required("Password is required"),
  email: yup
    .string()
    .email("Invalide email")
    .required("Email address is required"),
})
type Inputs = yup.InferType<typeof schema>

const UpdateEmailAddress = ({ close, data }: UpdateEmailAddressPropsType) => {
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
            Update Email Address
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={onSubmit}>
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="mb-6">
                <FormLabel>Current Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Enter password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="mb-6">
                <FormLabel> New Email Address</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="Enter email address"
                    {...field}
                  />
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
              Update Email Address
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export default UpdateEmailAddress
