import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { GeneralModalPropTypes } from "@/types/types"
import { Button } from "@/components/ui/button"
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/Form"
import { Typography } from "@/components/Typography"

interface AddWalletTierProps extends GeneralModalPropTypes {}

const schema = yup.object({
  title: yup.string().required("Title is required"),
  instructions: yup.string().required("Instructions is required"),
})
type Inputs = yup.InferType<typeof schema>

const AddWalletTier = ({ close }: AddWalletTierProps) => {
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      instructions: "",
    },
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
            Add Wallet Tier
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={onSubmit}>
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem className="mb-10">
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="Enter a title" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="instructions"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Add Instructions about wallet tier</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Type in any helpful details here"
                    className="resize-none"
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
              Add Wallet Tier
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  )
}

export default AddWalletTier
