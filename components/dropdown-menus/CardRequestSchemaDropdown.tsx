import { useState } from "react"
import { useRouter } from "next/router"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { GetCardRequestsInterface } from "@/types/types"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Icons } from "@/components/icons"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../Form"
import { Button } from "../ui/button"
import { RadioGroup, RadioGroupItem } from "../ui/radio-group"

interface CardRequestSchemaDropdownProps {
  cardRequest: GetCardRequestsInterface
}

const schema = yup.object({
  status: yup
    .string()
    .oneOf(["cancelled", "processing", "delivered"])
    .required("Please select a status"),
})
type Inputs = yup.InferType<typeof schema>

export default function CardRequestSchemaDropdown({
  cardRequest,
}: CardRequestSchemaDropdownProps) {
  const router = useRouter()
  useState(false)
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
  })
  const onSubmit = form.handleSubmit(async (values) => {
    console.log("submit", values)
  })
  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="h-8 w-8 rounded-sm border-grey-dropdown p-0"
          >
            <span className="sr-only">Open menu</span>
            <Icons.moreHorizontal className="h-4 w-4 text-primary-alternate" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            className="rounded-lg hover:bg-accent-foreground"
            onClick={() => router.push(`/admin/debit-cards/${cardRequest.id}`)}
          >
            View Information
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <Form {...form}>
            <form onSubmit={onSubmit} className="space-y-6">
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem className="mt-4 space-y-3">
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-6"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="cancelled" />
                          </FormControl>
                          <FormLabel className="font-medium text-grey-alternate">
                            Cancelled
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="processing" />
                          </FormControl>
                          <FormLabel className="font-medium text-grey-alternate">
                            Processing
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="delivered" />
                          </FormControl>
                          <FormLabel className="font-medium text-grey-alternate">
                            Delivered
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DropdownMenuSeparator />
              <Button
                rounded="md"
                className="w-full"
                variant="secondary"
                type="submit"
              >
                Update Status
              </Button>
            </form>
          </Form>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
}
