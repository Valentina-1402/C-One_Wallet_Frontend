import { useContext, useEffect, useState } from "react"
import Image from "next/image"
import { useCreateCustomer } from "@/api/customer/create-customer"
import { GeneralContext } from "@/context/GeneralContext"
import { yupResolver } from "@hookform/resolvers/yup"
import { format } from "date-fns"
import differenceInYears from "date-fns/differenceInYears"
import { useDropzone } from "react-dropzone"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import { GeneralModalPropTypes } from "@/types/types"
import { genderOptions, stringSchema } from "@/lib/data"
import { capitalize, cn } from "@/lib/utils"
import useFileUpload from "@/hooks/useFileUpload"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../Form"
import Spinner from "../Spinner"
import { Typography } from "../Typography"
import { Icons } from "../icons"
import { SelectInput } from "../ui/ReactSelect"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Calendar } from "../ui/calendar"
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { ScrollArea } from "../ui/scroll-area"
import { StepPropTypes, Stepper } from "./UpgradeAccountTier"

interface Step2PropsTypes extends StepPropTypes {
  close: () => void
}

const Step0 = ({ setCurrentStep }: StepPropTypes) => {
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
  const { verifyKycInputs, setVerifyKycInputs } = useContext(GeneralContext)
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      firstName: "",
      lastName: "",
      phoneNumber: "",
      bvn: "",
      emailAddress: "",
      nin: "",
    },
  })

  function onSubmit(values: yup.InferType<typeof schema>) {
    setVerifyKycInputs({
      ...verifyKycInputs,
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
    })
    setCurrentStep(1)
  }
  return (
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
            className="col-span-4"
            size="lg"
            variant="secondary"
            type="submit"
          >
            Next
          </Button>
        </DialogFooter>
      </form>
    </Form>
  )
}
const Step1 = ({ setCurrentStep }: StepPropTypes) => {
  const { verifyKycInputs, setVerifyKycInputs } = useContext(GeneralContext)
  const schema = yup
    .object({
      gender: yup
        .object({
          value: yup.string().required("Please select a gender"),
          label: yup.string().required("Please select a gender"),
        })
        .required(),
      dob: yup
        .date()
        .required("Date of birth is required")
        .test(
          "dob",
          "Date of birth can not be less than 18 years ago",
          async (value) => differenceInYears(new Date(), new Date(value)) >= 18
        ),
      placeOfBirth: yup.string().required("Place of birth is required"),
      address: yup.string().required("Address is required"),
      country: yup.string().required("Country is required"),
      city: yup.string().required("City is required"),
      state: yup.string().required("State is required"),
    })
    .required()
  type Inputs = yup.InferType<typeof schema>
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      placeOfBirth: "",
      address: "",
      country: "",
      city: "",
      state: "",
    },
  })
  function onSubmit(values: yup.InferType<typeof schema>) {
    setVerifyKycInputs({
      ...verifyKycInputs,
      dob: format(values.dob, "dd-MM-yyyy"),
      placeOfBirth: values.placeOfBirth,
      address: {
        street: values.address,
        country: values.country,
        city: values.city,
        state: values.state,
      },
      gender: values?.gender?.value,
    })
    setCurrentStep(2)
  }
  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="dob"
            render={({ field }) => (
              <FormItem className="mb-10 flex flex-col">
                <FormLabel className="font-semibold">
                  Date of birth
                  <span className="ml-1 font-normal text-red">*</span>
                </FormLabel>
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
                        {field.value ? (
                          format(field.value, "PPP")
                        ) : (
                          <span>DD - MM - YYYY</span>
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
          <FormField
            control={form.control}
            name="placeOfBirth"
            render={({ field }) => (
              <FormItem className="mb-10">
                <FormLabel required className="font-semibold">
                  Place of Birth
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter place of birth (Town, City , LGA)"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem className="mb-10">
                <FormLabel required className="font-semibold">
                  Address
                </FormLabel>
                <FormControl>
                  <Input placeholder="Enter home address" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem className="mb-10">
                <FormLabel required className="font-semibold">
                  City
                </FormLabel>
                <FormControl>
                  <Input placeholder="Enter city" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="state"
            render={({ field }) => (
              <FormItem className="mb-10">
                <FormLabel required className="font-semibold">
                  State
                </FormLabel>
                <FormControl>
                  <Input placeholder="Enter state" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem className="mb-10">
                <FormLabel required className="font-semibold">
                  Country
                </FormLabel>
                <FormControl>
                  <Input placeholder="Enter country" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="gender"
            render={({ field: { onChange, ref, ...rest } }) => (
              <FormItem>
                <FormLabel required className="font-semibold">
                  Gender
                </FormLabel>
                <SelectInput
                  placeholder="Select gender"
                  onChange={onChange}
                  options={genderOptions}
                  {...rest}
                />
                <FormMessage />
              </FormItem>
            )}
          />
          <DialogFooter className="mt-14 grid grid-cols-4">
            <Button
              onClick={() => setCurrentStep(0)}
              size="lg"
              variant="grey"
              type="button"
            >
              Back
            </Button>
            <Button
              className="col-span-3"
              size="lg"
              variant="secondary"
              type="submit"
            >
              Next
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </>
  )
}

const Step2 = ({ setCurrentStep, close }: Step2PropsTypes) => {
  const { verifyKycInputs, setVerifyKycInputs } = useContext(GeneralContext)
  const { mutateAsync: createCustomer, isLoading } = useCreateCustomer()
  const { upload, getFileName, fileUpLoading } = useFileUpload()
  const [files, setFiles] = useState<any>([])
  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      "image/*": [],
    },
    onDrop: async (acceptedFiles) => {
      await Promise.all(upload([{ photo: acceptedFiles[0] }])).then(() => {
        setFiles(
          acceptedFiles.map((file) =>
            Object.assign(file, {
              preview: URL.createObjectURL(file),
            })
          )
        )
        setVerifyKycInputs({ ...verifyKycInputs, photo: getFileName("photo") })
      })
    },
    maxFiles: 1,
  })
  const handleVerifyAccount = async () => {
    try {
      await createCustomer(verifyKycInputs)
      close()
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => {
    // Make sure to revoke the data uris to avoid memory leaks, will run on unmount
    return () => files.forEach((file: any) => URL.revokeObjectURL(file.preview))
  }, [])
  return (
    <>
      <div>
        <Label htmlFor="picture" required>
          Upload a passport photograph or selfie
        </Label>
        <div className="mt-20 flex flex-col items-center justify-center">
          <div
            className={cn(
              "mb-10 flex h-60 w-60 items-center justify-center overflow-hidden rounded-[50%] border-[1.5px] border-input bg-accent-foreground",
              !files.length ? "p-[84px]" : ""
            )}
          >
            {!files.length ? (
              <Icons.imagePortrait className="h-[82px] w-[62px] text-grey-dull" />
            ) : (
              <Image
                width={20}
                height={20}
                style={{ objectFit: "cover", width: "100%", height: "100%" }}
                src={files[0].preview}
                onLoad={() => {
                  URL.revokeObjectURL(files[0].preview)
                }}
                alt="avater"
              />
            )}
          </div>
          {!files.length ? (
            <div {...getRootProps({ className: "dropzone" })}>
              <input {...getInputProps()} />
              <Button variant="grey" size="lg">
                <Icons.plus className="mr-[10px] h-3 w-3 text-primary-foreground" />
                Upload passport Image
              </Button>
            </div>
          ) : (
            <Badge
              onClick={() => setFiles([])}
              className="cursor-pointer border border-red-foreground bg-secondary-lighter text-sm"
              variant="outline"
            >
              Remove Image{" "}
              <Icons.X className="ml-[10px] h-3 w-3 text-red-foreground" />
            </Badge>
          )}
        </div>
      </div>
      <DialogFooter className="mt-32 grid grid-cols-4">
        <Button
          onClick={() => setCurrentStep(1)}
          size="lg"
          variant="grey"
          type="button"
        >
          Back
        </Button>
        <Button
          className="col-span-3"
          size="lg"
          variant="secondary"
          type="button"
          onClick={handleVerifyAccount}
        >
          Create Customer
        </Button>
      </DialogFooter>
      {isLoading && <Spinner text="Creating Customer..." />}
      {fileUpLoading && <Spinner text="Uploading Photo..." />}
    </>
  )
}
const CreateCustomer = ({ close }: GeneralModalPropTypes) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [steps, setSteps] = useState([
    { name: 0, status: "current" },
    { name: 1, status: "upcoming" },
    { name: 2, status: "upcoming" },
  ])
  const updateSteps = () => {
    const tempSteps = steps.map((step) => {
      if (currentStep === step.name) {
        return {
          ...step,
          status: "current",
        }
      } else if (currentStep < step.name) {
        return { ...step, status: "upcoming" }
      } else {
        return { ...step, status: "complete" }
      }
    })
    setSteps(tempSteps)
  }
  useEffect(() => {
    updateSteps()
  }, [currentStep])
  return (
    <DialogContent className="sm:max-w-[662px]">
      <ScrollArea className="h-[600px]">
        <div className="pr-3">
          <DialogHeader>
            <DialogTitle>
              <Typography className="mb-[27px] text-lg" variant="p">
                Create Customer
              </Typography>
            </DialogTitle>
          </DialogHeader>
          <Stepper steps={steps} setCurrentStep={setCurrentStep} />
          {currentStep === 0 && <Step0 setCurrentStep={setCurrentStep} />}
          {currentStep === 1 && <Step1 setCurrentStep={setCurrentStep} />}
          {currentStep === 2 && (
            <Step2 close={close} setCurrentStep={setCurrentStep} />
          )}
        </div>
      </ScrollArea>
    </DialogContent>
  )
}

export default CreateCustomer
