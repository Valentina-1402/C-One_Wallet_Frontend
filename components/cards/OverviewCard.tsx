import { HTMLAttributes } from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Typography } from "../Typography"
import { Button, buttonVariants } from "../ui/button"

interface OverviewcCardPropTypes extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  onClick?: () => void
  buttonText?: string
  title: string
  isDisabled?: boolean
  href?: string
  isLink?: boolean
  alertMessage?: string
}

export default function OverviewCard({
  children,
  onClick,
  buttonText,
  title,
  isDisabled = false,
  isLink = false,
  className,
  href,
  alertMessage,
  ...props
}: OverviewcCardPropTypes) {
  const handleAlertClick = () => {
    if (alertMessage) {
      alert(alertMessage)
    }
  }

  return (
    <Card className={cn(isDisabled ? "opacity-40" : "", className)} {...props}>
      <CardHeader className="pb-2">
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="pb-0">
        <div>
          <Typography className="text-[14px] leading-5 text-grey-alternate">
            {children}
          </Typography>
        </div>
      </CardContent>
      <CardFooter className="mt-10">
        {!isLink ? (
          <Button
            rounded="lg"
            onClick={onClick}
            variant="outline"
            disabled={isDisabled}
          >
            {buttonText}
          </Button>
        ) : alertMessage ? (
          <Button
            rounded="lg"
            onClick={handleAlertClick}
            variant="outline"
            disabled={isDisabled}
          >
            {buttonText}
          </Button>
        ) : (
          <Link
            target="_blank"
            className={buttonVariants({ variant: "outline", rounded: "lg" })}
            href={href as string}
          >
            {buttonText}
          </Link>
        )}
      </CardFooter>
    </Card>
  )
}
