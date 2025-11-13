import React, { Component, LegacyRef } from "react"
import PhoneInputWithCountrySelect, {
  DefaultInputComponentProps,
  Props,
  State,
  type Value,
} from "react-phone-number-input"

import { cn } from "@/lib/utils"

import "react-phone-number-input/style.css"

export type PhoneNumberInputProps = {
  country?: string
  placeholder?: string
  value?: string
  onChange: (value: Value | undefined) => void
  className?: string
  error?: string
}

const PhoneNumberInput = React.forwardRef<unknown, PhoneNumberInputProps>(
  (
    {
      country = "NG",
      value,
      onChange,
      placeholder = "Enter phone number",
      className,
      error,
    },
    ref
  ) => {
    return (
      <PhoneInputWithCountrySelect
        ref={
          ref as
            | LegacyRef<
                Component<
                  Props<DefaultInputComponentProps>,
                  State<Props<DefaultInputComponentProps>>,
                  unknown
                >
              >
            | undefined
        }
        numberInputProps={{
          className: "outline-none w-full bg-transparent px-2",
          "data-testid": "phoneNumber",
          id: "phoneNumber",
        }}
        country={country}
        defaultCountry="NG"
        international
        placeholder={placeholder}
        value={value as Value}
        onChange={onChange}
        className={cn(
          "flex h-10 w-full rounded-2xl border-[1.5px] border-input bg-transparent p-4 px-[20px] py-[23px] text-sm font-medium shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:font-medium placeholder:text-accent focus-visible:border-none focus-visible:outline-none",
          error ? "border-error-foreground" : "border-input",
          className
        )}
      />
    )
  }
)

PhoneNumberInput.displayName = "PhoneNumberInput"

export default PhoneNumberInput
