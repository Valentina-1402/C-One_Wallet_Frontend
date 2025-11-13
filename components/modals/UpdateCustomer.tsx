import { useUpdateCustomerMutation } from "@/api/customer/update-customer"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { Customer, GeneralModalPropTypes } from "@/types/types"
import { stringSchema } from "@/lib/data"
import { capitalize } from "@/lib/utils"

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
import { ScrollArea } from "../ui/scroll-area"

const schema = yup
  .object({
    firstName: stringSchema("First Name"),
    lastName: stringSchema("Last Name"),
    phoneNumber: yup
      .string()
      .matches(/^\d*$/, "Invalid phone number. Please enter numbers only.")
      .required("Phone number is required"),
    bvn: yup.string(),
    nin: yup.string(),
    emailAddress: yup
      .string()
      .email("Invalid email")
      .required("Email address is required"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>

interface UpdateCustomerProps extends GeneralModalPropTypes {
  customer: Customer
}

const UpdateCustomer = ({ close, customer }: UpdateCustomerProps) => {
  const { mutateAsync: updateCustomer, isLoading } = useUpdateCustomerMutation()
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      firstName: customer?.firstName ?? "",
      lastName: customer?.lastName ?? "",
      phoneNumber: customer?.phone?.phoneNumber ?? "",
      bvn: customer?.bvnNumber ?? "",
      emailAddress: customer?.email ?? "",
      nin: customer?.nin ?? "",
    },
  })
  function onClose() {
    close()
    form.reset()
  }
  async function onSubmit(values: yup.InferType<typeof schema>) {
    const inputs = {
      firstName: capitalize(values.firstName),
      lastName: capitalize(values.lastName),
      email: values.emailAddress,
      phone: {
        phoneCountryCode: "+234",
        phoneNumber: values.phoneNumber,
      },
      bvnNumber: values.bvn !== "" ? values.bvn : undefined,
      nin: values.nin !== "" ? values.nin : undefined,
      phoneNumber: values.phoneNumber,
    }
      try {
        await updateCustomer({ payload: inputs, id: customer.id as string })
        onClose()
      } catch (e) {
        console.error(e)
      }
  }
  return (
    <DialogContent className="sm:max-w-[662px]">
      <ScrollArea className="h-[600px]">
        <div className="pr-3">
          <DialogHeader>
            <DialogTitle>
              <Typography className="mb-[27px] text-lg" variant="p">
                Edit Customer
              </Typography>
            </DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="mb-8">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem className="mb-10">
                      <FormLabel required className="font-semibold">
                        First Name
                      </FormLabel>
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
                    <FormItem className="mb-10">
                      <FormLabel required className="font-semibold">
                        Last Name
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="Enter last name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem className="mb-10">
                      <FormLabel className="font-semibold" required>
                        Phone Number
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="Enter phone number"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="bvn"
                  render={({ field }) => (
                    <FormItem className="mb-10">
                      <FormLabel className="font-semibold">
                        Bank Verification Number (BVN)
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="Enter BVN" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nin"
                  render={({ field }) => (
                    <FormItem className="mb-10">
                      <FormLabel className="font-semibold">
                        National Identification Number (NIN)
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="Enter NIN" {...field} />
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
                      <FormLabel className="font-semibold" required>
                        Email Address
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="Enter email address" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <DialogFooter className="mt-14 grid grid-cols-4">
                <Button
                  onClick={onClose}
                  size="lg"
                  variant="grey"
                  type="button"
                >
                  Cancel
                </Button>
                <Button
                  className="col-span-3"
                  size="lg"
                  variant="secondary"
                  type="submit"
                  loading={isLoading}
                >
                  Save Changes
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </ScrollArea>
    </DialogContent>
  )
}

export default UpdateCustomer
