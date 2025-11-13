import { ChangeEventHandler, useState } from "react"

import { formatInput } from "@/lib/utils"

const useHandlePinInput = () => {
  const [inputValue, setInputValue] = useState("")

  const handleInputChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    const value = event.target.value
    setInputValue(formatInput(value))
  }
  const handlePaste = () => {
    navigator.clipboard.readText().then((pastedText) => {
      setInputValue(formatInput(pastedText))
    })
  }

  return {
    inputValue,
    handleInputChange,
    handlePaste,
  }
}

export default useHandlePinInput
