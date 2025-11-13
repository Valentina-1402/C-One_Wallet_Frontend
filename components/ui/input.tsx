import * as React from "react"
import { useState } from "react"
import { VariantProps, cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

import { Button } from "./button"

const inputVariants = cva(
  "flex h-10 w-full rounded-2xl border-[1.5px] border-input bg-transparent px-[20px] py-[23px] text-sm font-medium file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[14px] placeholder:font-medium placeholder:text-accent focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-accent-foreground disabled:text-black-alternate",
  {
    variants: {
      kind: {
        pin: "col-span-2 bg-accent-foreground text-[20px] font-semibold tracking-[0.015em] placeholder:text-[20px] placeholder:font-semibold placeholder:tracking-[0.015em] placeholder:text-accent",
        "with-button":
          "border-solid border-[1.5px] border-input bg-accent-foreground",
      },
    },
  }
)
export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {
  kind?: "pin" | "with-button"
  onPaste?: () => void
  error?: string
  containerClasses?: string
  buttonText?: string
  onButtonClick?: () => void
  dataTestId?: string
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      kind,
      onPaste,
      error,
      containerClasses,
      buttonText,
      onButtonClick,
      dataTestId,
      ...props
    },
    ref
  ) => {
    const [typeValue, setTypeValue] = useState(type)
    const [isShow, setIsShow] = useState(false)
    React.useEffect(() => {
      if (isShow) {
        setTypeValue("text")
      } else {
        setTypeValue(type)
      }
    }, [isShow])
    return (
      <div
        className={cn(
          "relative",
          kind === "with-button" && "flex w-full items-center space-x-[16px]",
          containerClasses
        )}
      >
        <input
          data-testid={dataTestId}
          type={typeValue}
          className={cn(inputVariants({ kind, className }))}
          ref={ref}
          {...props}
        />
        {kind === "with-button" && (
          <Button
            className="w-[180px] text-[12px]"
            variant="primary"
            type="button"
            onClick={onButtonClick}
          >
            {buttonText}
          </Button>
        )}
        <span
          data-testid="error_span"
          className={cn(
            "mt-[10px] text-[14px] font-medium text-red",
            error ? "block" : "hidden"
          )}
        >
          {error}
        </span>
        <p
          onClick={onPaste}
          className={cn(
            "text-primary-forground absolute right-[20px] top-[14px] cursor-pointer text-[14px] font-medium",
            kind === "pin" ? "block" : "hidden"
          )}
        >
          Paste
        </p>
        <p
          onClick={() => setIsShow(!isShow)}
          className={cn(
            "text-primary-forground absolute right-[20px] top-[14px] cursor-pointer text-[14px] font-medium",
            type === "password" ? "block" : "hidden"
          )}
        >
          {isShow ? "Hide" : "Show"}
        </p>
      </div>
    )
  }
)
Input.displayName = "Input"

export { Input }
