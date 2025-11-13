import { useState } from "react"

import { cn, copyContent } from "@/lib/utils"

import { Icons } from "../icons"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import useNotification from "../useNotification"

interface DisabledInputPropTypes {
  value?: string
  buttonContent: JSX.Element
  className?: string
  isSecret?: boolean
}

export default function DisabledInput({
  value,
  buttonContent,
  className,
  isSecret,
}: DisabledInputPropTypes) {
  const [isHidden, setIsHidden] = useState(true)
  const { successToast } = useNotification()

  const convertToAsterisks = (val: string) => {
    if (isHidden && isSecret) return "*".repeat(val?.toString().length)
    return val
  }

  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-disabledInput bg-accent-foreground py-[5px] pl-4 pr-[5px]",
        className
      )}
    >
      <div className="flex basis-full items-center">
        {isHidden ? (
          <Icons.eyeSlash
            data-testid="eyeSlashIcon"
            onClick={() => setIsHidden(false)}
            className={cn(
              "mr-4 h-4 w-4 cursor-pointer text-primary-alternate",
              !isSecret ? "hidden" : "block"
            )}
          />
        ) : (
          <Icons.eye
            data-testid="eyeIcon"
            onClick={() => setIsHidden(true)}
            className={cn(
              "mr-4 h-4 w-4 cursor-pointer text-primary-alternate",
              !isSecret ? "hidden" : "block"
            )}
          />
        )}
        <Input
          className="rounded-none border-none p-0 text-base text-primary-foreground"
          containerClasses="w-full"
          value={convertToAsterisks(value as string) ?? ""}
          disabled
        />
      </div>

      <Button
        type="button"
        onClick={() => {
          copyContent(value as string)
          successToast("Copied to clipboard")
        }}
        variant="outline"
      >
        {buttonContent}
      </Button>
    </div>
  )
}
