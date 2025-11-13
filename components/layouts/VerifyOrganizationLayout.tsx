import React, { HTMLAttributes } from "react"

import { cn } from "@/lib/utils"
import useFetchExistingFormData from "@/hooks/useFetchExistingFormData"

import AuthHeader from "../AuthHeader"
import Spinner from "../Spinner"

interface VerifyOrganizationLayoutProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  step?: string
}
export default function VerifyOrganizationLayout({
  children,
  step,
  className,
  ...props
}: VerifyOrganizationLayoutProps) {
  const { isLoading } = useFetchExistingFormData()
  return (
    <div className={cn("mb-[100px]", className)} {...props}>
      <AuthHeader step={step} />
      {isLoading ? <Spinner /> : children}
    </div>
  )
}
