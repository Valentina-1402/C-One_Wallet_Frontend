import { yupResolver } from "@hookform/resolvers/yup"
import { format } from "date-fns"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { AdminWalletTransaction, GeneralModalPropTypes } from "@/types/types"
import { cn } from "@/lib/utils"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../Form"
import { Typography } from "../Typography"
import { Icons } from "../icons"
import { Button } from "../ui/button"
import { Calendar } from "../ui/calendar"
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { RadioGroup, RadioGroupItem } from "../ui/radio-group"

interface UpdateTransactionStatusPropTypes extends GeneralModalPropTypes {
  transaction: AdminWalletTransaction
}

const schema = yup.object({
  status: yup
    .string()
    .oneOf(["completed", "pending", "failed"])
    .required("Please select a status"),
  date: yup.date().required("Date is required"),
})
type Inputs = yup.InferType<typeof schema>

const UpdateTransactionStatus = ({
  close,
  transaction,
}: UpdateTransactionStatusPropTypes) => {
  function onClose() {
    close()
  }
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
  })
  const onSubmit = form.handleSubmit(async (values) => {
    console.log("values:", values)
  })
  return (
    <DialogContent className="sm:max-w-[592px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Update Transaction Status
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={onSubmit}>
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem className="mb-8 space-y-3">
                <FormLabel className="font-semibold">
                  Transaction Status
                </FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="mb-6 flex gap-4"
                  >
                    <FormItem className="flex items-center space-x-2 rounded-2xl border border-input p-4 pr-10">
                      <FormControl>
                        <RadioGroupItem value="completed" />
                      </FormControl>
                      <FormLabel className="!my-0 font-medium">
                        Completed
                      </FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2 rounded-2xl border border-input p-4 pr-10">
                      <FormControl>
                        <RadioGroupItem value="pending" />
                      </FormControl>
                      <FormLabel className="!my-0 font-medium">
                        Pending
                      </FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2 rounded-2xl border border-input p-4 pr-10">
                      <FormControl>
                        <RadioGroupItem value="failed" />
                      </FormControl>
                      <FormLabel className="!my-0 font-medium">
                        Failed
                      </FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="mb-8 flex flex-col">
                  <FormLabel className="font-semibold">Date</FormLabel>
                  <Popover modal={true}>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full justify-start rounded-2xl px-5 py-[23px] text-left text-sm font-medium",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          <Icons.calendar className="mr-2 h-4 w-4" />
                          {field.value ? (
                            <span className="ml-2">
                              {format(field.value, "PPP")}
                            </span>
                          ) : (
                            <span className="ml-2">Pick a date</span>
                          )}
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        captionLayout="dropdown"
                        fromYear={1940}
                        toYear={2025}
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) =>
                          date > new Date() || date < new Date("1900-01-01")
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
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
            >
              Update Status
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export default UpdateTransactionStatus
