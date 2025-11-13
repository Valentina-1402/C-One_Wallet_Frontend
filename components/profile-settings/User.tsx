import { useContext } from "react"
import { useUpdateUser } from "@/api/user/update-user"
import { GeneralContext } from "@/context/GeneralContext"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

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
import { Input } from "../ui/input"

const schema = yup
  .object({
    firstName: yup.string().required("First name is required"),
    lastName: yup.string().required("Last name is required"),
    emailAddress: yup
      .string()
      .email("Imvalid email")
      .required("Email address is required"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>

export default function User() {
  const { mutate: updateUser, isLoading: updatingUser } = useUpdateUser()
  const { user: currentUser } = useContext(GeneralContext)
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    values: {
      firstName: currentUser?.firstName ?? "",
      lastName: currentUser?.lastName ?? "",
      emailAddress: currentUser?.email ?? "",
    },
  })
  const onSubmit = (values: Inputs) => {
    const inputs = {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
    }
    updateUser(inputs)
  }
  return (
    <section className="max-w-sm">
      <Typography variant="h3" className="mb-10 text-primary">
        Personal Information
      </Typography>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem className="mb-[25px]">
                <FormLabel>First Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter first name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem className="mb-[25px]">
                <FormLabel>Last Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter last name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="emailAddress"
            render={({ field }) => (
              <FormItem className="mb-10">
                <FormLabel>Work Email Address</FormLabel>
                <FormControl>
                  <Input
                    disabled
                    placeholder="Enter email address"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            size="lg"
            className="w-full"
            variant="secondary"
            type="submit"
            loading={updatingUser}
          >
            Save Changes
          </Button>
        </form>
      </Form>
    </section>
  )
}
