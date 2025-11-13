import { useState } from "react"

import { GeneralModalPropTypes } from "@/types/types"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

import NubanTransferFundsForm from "../Forms/NubanTransferFundsForm"
import TransferFundsForm from "../Forms/TransferFundsForm"
import { Typography } from "../Typography"
import { DialogContent, DialogHeader, DialogTitle } from "../ui/dialog"

type RadioOptionsPropTypes = {
  handleOnValueChange: (val: string) => void
}
const RadioOptions = ({ handleOnValueChange }: RadioOptionsPropTypes) => {
  return (
    <RadioGroup
      onValueChange={handleOnValueChange}
      className="mb-6 flex gap-4"
      defaultValue="internal-transfer"
    >
      <div className="flex items-center space-x-2 rounded-2xl border border-input p-4 pr-10">
        <RadioGroupItem value="internal-transfer" id="r1" />
        <Label htmlFor="r1">Internal Transfer</Label>
      </div>
      <div className="flex items-center space-x-2 rounded-2xl border border-input p-4 pr-10">
        <RadioGroupItem value="nuban-account" id="r2" />
        <Label htmlFor="r2">NUBAN Account</Label>
      </div>
    </RadioGroup>
  )
}

interface TransferFundsPropsType extends GeneralModalPropTypes {
  internalTransferForm: JSX.Element
  externalTransferForm: JSX.Element
}
const TransferFunds = ({
  close,
  internalTransferForm,
  externalTransferForm,
}: TransferFundsPropsType) => {
  const [radioValue, setRadioValue] = useState("internal-transfer")
  const handleOnValueChange = (val: string) => {
    setRadioValue(val)
  }
  return (
    <DialogContent className="sm:max-w-[662px]">
      <DialogHeader>
        <DialogTitle>
          <Typography className="mb-[27px] text-lg" variant="p">
            Transfer Funds
          </Typography>
        </DialogTitle>
      </DialogHeader>
      <RadioOptions handleOnValueChange={handleOnValueChange} />
      {radioValue === "internal-transfer" && internalTransferForm}
      {radioValue === "nuban-account" && externalTransferForm}
    </DialogContent>
  )
}

export default TransferFunds
