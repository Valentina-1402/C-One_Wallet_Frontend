import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"

import { Typography } from "../Typography"
import { buttonVariants } from "../ui/button"
import AuthLayout from "./AuthLayout"

interface ResetFeedbackLayoutTypes {
  children: React.ReactNode
  title?: string
  linkText?: string
  linkPath?: string
  secondaryLinkText?: string
  secondaryLinkPath?: string
}
const FeedbackLayout: React.FC<ResetFeedbackLayoutTypes> = ({
  children,
  title = "Password Reset",
  linkText = "Return to sign in",
  linkPath = "/login",
  secondaryLinkText,
  secondaryLinkPath = "/login",
}) => {
  return (
    <AuthLayout kind="reset-password">
      <div className="flex flex-col justify-center">
        <div className="flex items-center justify-center">
          <Image
            className="mb-[41px]"
            src="/success.svg"
            width={64}
            height={64}
            alt="success"
          />
        </div>
        <Typography className="mb-[16px] text-center" variant="h2">
          {title}
        </Typography>
        {/* <Typography className="text-center leading-[26px]" variant="muted"> */}
        {children}
        {/* </Typography> */}
        <Link
          href={linkPath}
          className={cn(
            "mt-[40px] w-full",
            buttonVariants({ size: "lg", variant: "secondary" })
          )}
        >
          {linkText}
        </Link>
        {secondaryLinkText && (
          <Link
            href={secondaryLinkPath}
            className={cn(
              "mt-[12px] w-full",
              buttonVariants({ size: "lg", variant: "ghost" })
            )}
          >
            {secondaryLinkText}
          </Link>
        )}
      </div>
    </AuthLayout>
  )
}

export default FeedbackLayout
