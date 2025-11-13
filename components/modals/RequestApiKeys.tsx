import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { GeneralModalPropTypes } from "@/types/types"

import {
  Form,
  FormControl,
  FormDescription,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"

const schema = yup
  .object({
    appName: yup.string().required("App name is required"),
    displayName: yup.string().required("Display name is required"),
    applicationType: yup.string().required("Application type is required"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>

interface RequestApiKeysPropTypes extends GeneralModalPropTypes {
  isEdit?: boolean
}

const RequestApiKeys = ({ close, isEdit }: RequestApiKeysPropTypes) => {
  const applicationTypes = [
    {
      id: 1,
      name: "Native App (Mobile, desktop, CLI and smart device apps )",
    },
    {
      id: 2,
      name: "Single Page Web Application (E.g. Angular, React, Vue)",
    },
    {
      id: 3,
      name: "Regular Web Application(E.g. Node.js Express, Java, PHP, ASP.NET)",
    },
    {
      id: 4,
      name: "Machine to Machine Applications",
    },
  ]
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      appName: "",
      displayName: "",
      applicationType: "",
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
            {isEdit ? "Edit Application" : "Create Application"}
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="mb-8">
            <FormField
              control={form.control}
              name="appName"
              render={({ field }) => (
                <FormItem className="mb-10">
                  <FormLabel className="font-semibold">App Name</FormLabel>
                  <FormDescription className="leading-5 text-primary-alternate">
                    Your internal name for the Console app. Enter a name that
                    helps you to clearly separate one app from another.
                  </FormDescription>
                  <FormControl>
                    <Input
                      className="mt-6"
                      placeholder="Enter name"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription className="text-grey-alternate">
                    You can change the name later
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="displayName"
              render={({ field }) => (
                <FormItem className="mb-10">
                  <FormLabel className="font-semibold" required>
                    Display Name
                  </FormLabel>
                  <FormDescription className="leading-5 text-primary-alternate">
                    Your display name is your business name. It will be shown to
                    your customers
                  </FormDescription>
                  <FormControl>
                    <Input placeholder="Enter name" {...field} />
                  </FormControl>
                  <FormDescription className="text-yellow">
                    You can’t change the display name once verified
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="applicationType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Application Type</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="mt-[17px]">
                        <SelectValue
                          className="placeholder:text-destructive"
                          placeholder="Select type"
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-primary-white">
                      {applicationTypes.map((appType) => (
                        <SelectItem
                          key={appType.id}
                          value={appType.id.toString()}
                        >
                          {appType.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Typography className="text-grey-alternate">
            Best for people integrating CafeOne Wallet for your company
          </Typography>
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
              Send Invite
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export { Dialog, RequestApiKeys }
