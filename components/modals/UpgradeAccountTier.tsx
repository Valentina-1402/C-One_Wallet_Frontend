import React, { SetStateAction, useContext, useEffect, useState } from "react"
import { useUpgradeCustomerMutation } from "@/api/customer/upgrade-customer"
import { GeneralContext } from "@/context/GeneralContext"
import { RadioGroup } from "@headlessui/react"
import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import * as yup from "yup"

import {
  GeneralModalPropTypes,
  UpgradeAccountTierIDType,
  Wallet,
} from "@/types/types"
import { IdOptions } from "@/lib/data"
import useFileUpload from "@/hooks/useFileUpload"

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
import PhoneNumberInput from "../ui/phone-input"
import RenderIf from "../ui/render-if"
import { ScrollArea } from "../ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"
import useNotification from "../useNotification"

interface UpgradeAccountTierProps extends GeneralModalPropTypes {
  account: Wallet
}

export interface StepPropTypes {
  setCurrentStep: React.Dispatch<SetStateAction<number>>
  account?: Wallet
  close?: () => void
}

interface Step {
  name: number
  status: string
}
interface Steps {
  steps: Step[]
  setCurrentStep: React.Dispatch<SetStateAction<number>>
}

const MyRadioGroup = ({ account }: { account: Wallet }) => {
  let [tierValue, setTierValue] = useState("")
  const { setTier } = useContext(GeneralContext)
  const [items, setItems] = useState([
    {
      disabled: false,
      name: "Tier 1",
      value: "1",
      description:
        "To upgrade your account to Tier 1, you'll need to provide us with your date of birth, place of birth, home address, country, gender and passport photograph",
    },
    {
      disabled: false,
      name: "Tier 2 & 3",
      value: "2",
      description:
        "To upgrade your account to Tier 2 & 3, you'll need to provide us with your Government issued document and Address information.",
    },
    // {
    //   disabled: false,
    //   name: "Tier 3",
    //   value: "3",
    //   description:
    //     "To upgrade your account to Tier 3, you’ll need to provide us with a Utility bill that shows proof of your residency.",
    // },
  ])

  const updateItems = () => {
    const tempItems = items.map((item) => {
      if (+item?.value <= +account?.customer?.tier) {
        return {
          ...item,
          disabled: true,
        }
      } else {
        return { ...item, disabled: false }
      }
    })
    setItems(tempItems)
  }
  useEffect(() => {
    updateItems()
  }, [account])

  useEffect(() => {
    setTier(tierValue)
  }, [tierValue])

  return (
    <RadioGroup className="space-y-4" value={tierValue} onChange={setTierValue}>
      {items.map((item) => (
        <RadioGroup.Option
          disabled={item.disabled}
          key={item.name}
          className={({ disabled }) =>
            `${
              disabled ? "bg-accent-foreground" : "bg-white"
            } rounded-2xl border-input border px-5 py-6 cursor-pointer`
          }
          value={item.value}
        >
          {({ checked }) => (
            <div className="flex items-start">
              <input
                checked={checked}
                name="group-radio"
                className="mr-4 mt-[6px]"
                type="radio"
                value={item.value}
                onChange={() => null}
              />
              <div>
                <RadioGroup.Label className="mb-[11px] text-sm font-semibold text-primary-foreground">
                  {item.name}
                </RadioGroup.Label>
                <RadioGroup.Description className="text-sm font-medium text-grey-alternate">
                  {item.description}
                </RadioGroup.Description>
              </div>
            </div>
          )}
        </RadioGroup.Option>
      ))}
    </RadioGroup>
  )
}
const Step1 = ({ account, setCurrentStep, close }: StepPropTypes) => {
  const { tier } = useContext(GeneralContext)
  const { errorToast } = useNotification()
  const handleOnClick = () => {
    if (tier !== "") {
      setCurrentStep(2)
    } else {
      errorToast("Please select a tier")
    }
  }
  return (
    <>
      <MyRadioGroup account={account as Wallet} />
      <DialogFooter className="mt-14 grid grid-cols-4">
        <Button onClick={close} size="lg" variant="grey" type="button">
          Cancel
        </Button>
        <Button
          className="col-span-3"
          size="lg"
          variant="secondary"
          type="button"
          onClick={handleOnClick}
        >
          Continue
        </Button>
      </DialogFooter>
    </>
  )
}

const Step2 = ({ setCurrentStep }: StepPropTypes) => {
  const { tier } = useContext(GeneralContext)
  return (
    <>
      {tier === "2" && <Tier2 setCurrentStep={setCurrentStep} />}
      {/* {tier === "3" && <Tier3 setCurrentStep={setCurrentStep} />} */}
    </>
  )
}

const Tier2 = ({ setCurrentStep }: StepPropTypes) => {
  const { tier, customer } = useContext(GeneralContext)
  const customerTier = customer?.kycMeta?.kycLevel?.split("_")[1] ?? "1"
  const { fileUpLoading } = useFileUpload()
  const { mutate: upgradeCustomer, isLoading } = useUpgradeCustomerMutation()
  const [idFront, setIdFront] = useState<File[]>([])
  const [idBack, setIdBack] = useState<File[]>([])
  const schema = yup
    .object({
      governmentIssuedId: yup.string().when("$tier", {
        is: "1",
        then: (schema) => schema.required("Select preferred ID"),
        otherwise: (schema) => schema,
      }),
      idNumber: yup.string().when("$tier", {
        is: "1",
        then: (schema) => schema.required("ID Number is required"),
        otherwise: (schema) => schema,
      }),
      address: yup.object().shape({
        street: yup.string().when("$tier", {
          is: "2",
          then: (schema) => schema.required("Please enter street"),
          otherwise: (schema) => schema,
        }),
        lgaName: yup.string().when("$tier", {
          is: "2",
          then: (schema) => schema.required("Please enter LGA Name"),
          otherwise: (schema) => schema,
        }),
        stateName: yup.string().when("$tier", {
          is: "2",
          then: (schema) => schema.required("Please enter state name"),
          otherwise: (schema) => schema,
        }),
        phone: yup.string().when("$tier", {
          is: "2",
          then: (schema) => schema.required("Please enter phone number"),
          otherwise: (schema) => schema,
        }),
        city: yup.string().when("$tier", {
          is: "2",
          then: (schema) => schema.required("Please enter city"),
          otherwise: (schema) => schema,
        }),
      }),
    })
    .required()
  type Inputs = yup.InferType<typeof schema>
  const form = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      idNumber: "",
      governmentIssuedId: "",
      address: {
        city: "",
        street: "",
        lgaName: "",
        stateName: "",
        phone: "",
      },
    },
    context: { tier: customerTier },
  })

  async function onSubmit(values: yup.InferType<typeof schema>) {
    if (!customer?.id) return

    const payload: any = {
      customerId: customer?.id,
    }

    if (
      values.address &&
      Object.values(values.address).every((value) => value !== "")
    ) {
      payload.address = values.address
    }

    if (values?.governmentIssuedId) {
      payload.idType = values.governmentIssuedId as UpgradeAccountTierIDType
    }

    if (values?.idNumber) {
      payload.idNumber = values.idNumber
    }

    if (Object.keys(payload).length > 0) {
      upgradeCustomer(payload)
    }
  }
  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <RenderIf condition={customerTier !== "2"}>
            <FormField
              control={form.control}
              name="governmentIssuedId"
              render={({ field }) => (
                <FormItem className="mb-4">
                  <FormLabel required className="font-semibold">
                    Government Issued ID
                  </FormLabel>
                  <Select onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select preferred ID" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-primary-white">
                      {IdOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="idNumber"
              render={({ field }) => (
                <FormItem className="mb-4">
                  <FormLabel required className="font-semibold">
                    ID Number
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="Enter ID Number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </RenderIf>
          <FormField
            control={form.control}
            name="address.street"
            render={({ field }) => (
              <FormItem>
                <FormLabel required className="font-semibold">
                  Registered Organization Address
                </FormLabel>
                <FormControl>
                  <Input placeholder="Street" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="address.lgaName"
            render={({ field }) => (
              <FormItem className="mt-[24px]">
                <FormControl>
                  <Input placeholder="LGA Name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="address.city"
            render={({ field }) => (
              <FormItem className="mt-[12px]">
                <FormControl>
                  <Input placeholder="City" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="address.stateName"
            render={({ field }) => (
              <FormItem className="mt-[12px]">
                <FormControl>
                  <Input placeholder="State" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="address.phone"
            render={({ field }) => (
              <FormItem className="mt-[12px]">
                <FormControl>
                  <PhoneNumberInput
                    {...field}
                    className=""
                    placeholder="Enter phone number"
                    onChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <DialogFooter className="mt-14 grid grid-cols-4">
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
              type="submit"
              loading={isLoading}
              disabled={fileUpLoading || isLoading}
            >
              Upgrade Account
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </>
  )
}

// const Tier3 = ({ setCurrentStep }: StepPropTypes) => {
//   const { tier, customer } = useContext(GeneralContext)
//   const { mutate: upgradeCustomer, isLoading } = useUpgradeCustomerMutation()
//   const { fileUpLoading } = useFileUpload()
//   const [utilityBill, setUtilityBill] = useState<File[]>([])
//   const handleUpgrade = async () => {
//     const inputs: VerifyKycInputs = {
//       tier,
//       customerId: customer?.id,
//       utilityBill: utilityBill[0].name,
//     }
//     upgradeCustomer(inputs)
//   }
//   return (
//     <>
//       <div className="mb-10">
//         <Label className="font-semibold">Upload image of Utility Bill</Label>
//         <Typography className="mt-4 text-grey-alternate">
//           Make sure your photos aren’t blurry and the front of your utility bill
//           clearly shows your home address.
//         </Typography>
//         <div className="mt-8">
//           <div>
//             <div>
//               <FileUpload
//                 className="rounded-2xl border border-input bg-white"
//                 title="Upload Bill"
//                 subTitle="Jpeg or Png Only"
//                 fileUploadkey="utilityBill"
//                 onFileUpload={(file) => setUtilityBill(file)}
//                 fileTypes={{ "image/*": [], "application/pdf": [] }}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//       <DialogFooter className="mt-14 grid grid-cols-4">
//         <Button
//           onClick={() => setCurrentStep(1)}
//           size="lg"
//           variant="grey"
//           type="button"
//         >
//           Back
//         </Button>
//         <Button
//           className="col-span-3"
//           size="lg"
//           variant="secondary"
//           type="button"
//           onClick={handleUpgrade}
//           loading={isLoading}
//           disabled={fileUpLoading || isLoading}
//         >
//           Upgrade Account
//         </Button>
//       </DialogFooter>
//     </>
//   )
// }

export const Stepper = ({ steps, setCurrentStep }: Steps) => {
  return (
    <nav aria-label="Progress">
      <ol
        role="list"
        className="space-y-4 md:flex md:space-x-[8px] md:space-y-0"
      >
        {steps.map((step) => (
          <li key={step.name}>
            {step.status === "complete" ? (
              <a
                onClick={() => setCurrentStep(step.name)}
                className="group flex w-[40px] flex-col border-l-4 border-secondary py-2 pl-4 hover:border-red md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pt-4"
              ></a>
            ) : step.status === "current" ? (
              <a
                onClick={() => setCurrentStep(step.name)}
                className="flex w-[40px] flex-col border-l-4 border-secondary py-2 pl-4 md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pt-4"
                aria-current="step"
              ></a>
            ) : (
              <a className="group flex w-[40px] flex-col border-l-4 border-gray-200 py-2 pl-4 hover:border-gray-300 md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pt-4"></a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
const UpgradeAccountTier = ({ account, close }: UpgradeAccountTierProps) => {
  const { tier } = useContext(GeneralContext)
  const [currentStep, setCurrentStep] = useState(1)
  const [steps, setSteps] = useState([
    { name: 1, status: "current" },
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
                Upgrade Account Tier (Tier 2 & 3)
              </Typography>
            </DialogTitle>
          </DialogHeader>
          <Stepper steps={steps} setCurrentStep={setCurrentStep} />
          {currentStep === 1 && (
            <Step1
              account={account}
              setCurrentStep={setCurrentStep}
              close={close}
            />
          )}
          {currentStep === 2 && (
            <Step2 setCurrentStep={setCurrentStep} close={close} />
          )}
        </div>
      </ScrollArea>
    </DialogContent>
  )
}

export default UpgradeAccountTier
