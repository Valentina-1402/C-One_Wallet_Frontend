import { useState } from "react"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { GeneralModalPropTypes, Transaction } from "@/types/types"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import FileUpload from "../FileUpload"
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
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Textarea } from "../ui/textarea"

const schema = yup
  .object({
    issueType: yup.string().required("Issue type is required"),
    title: yup.string().required("Title is required"),
    comment: yup.string().required("Comment is required"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>

interface RaiseIssuePropTypes extends GeneralModalPropTypes {
  transaction: Transaction
}

const RaiseIssue = ({ close, transaction }: RaiseIssuePropTypes) => {
  const [attachment, setAttachment] = useState<File[]>([])
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      title: "",
      comment: "",
    },
  })
  function onClose() {
    close()
    form.reset()
  }
  function onSubmit(values: yup.InferType<typeof schema>) {
    console.log("value: ", values)
  }
  return (
    <DialogContent className="h-[650px] overflow-y-auto sm:max-w-[662px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Raise an Issue
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="mb-8">
            <FormField
              control={form.control}
              name="issueType"
              render={({ field }) => (
                <FormItem className="mb-8">
                  <FormLabel className="font-semibold">Issue Type</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-primary-white">
                      <SelectItem value="NGN">Failed transfer</SelectItem>
                      <SelectItem value="USD">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem className="mb-8">
                  <FormLabel className="font-semibold">Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Give it a title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="comment"
              render={({ field }) => (
                <FormItem className="mb-8">
                  <FormLabel className="font-semibold">
                    Tell us what happened
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      className="resize-none placeholder:text-accent"
                      placeholder="Type in any helpful details here"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* <div>
              <Label className="font-semibold">Add Attachments</Label>
              <FileUpload
                fileUploadkey="attachment"
                className="mt-4 rounded-2xl border border-input bg-white"
                onFileUpload={(file) => setAttachment(file)}
                fileTypes={{ "image/*": [], "application/pdf": [] }}
                title="Upload receipts, PDfs, Screenshots etc"
                subTitle="PDF, Jpeg or Png Only"
                icon={<Icons.fileLines className="h-8 w-6 text-grey" />}
              />
            </div> */}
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
              Submit
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export default RaiseIssue
