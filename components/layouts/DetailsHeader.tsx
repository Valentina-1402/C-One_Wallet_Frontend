import React from "react"

import { cn } from "@/lib/utils"

export interface DetailsHeaderPropTypes {
  children: React.ReactNode
  className?: string
}

export const DetailsHeader = ({
  children,
  className,
}: DetailsHeaderPropTypes) => {
  return (
    <section className={cn("flex items-center justify-between", className)}>
      {children}
    </section>
  )
}

export const DetailsLeft = ({
  children,
  className,
}: DetailsHeaderPropTypes) => {
  return <div className={cn("flex items-center", className)}>{children}</div>
}

export const DetailsLeftIcon = ({
  children,
  className,
}: DetailsHeaderPropTypes) => {
  return (
    <div
      className={cn("mr-6 rounded-[8px] bg-secondary-lighter p-6", className)}
    >
      {children}
    </div>
  )
}

export const DetailsLeftTexts = ({
  children,
  className,
}: DetailsHeaderPropTypes) => {
  return <div className={cn("flex flex-col", className)}>{children}</div>
}

export const DetailsRight = ({
  children,
  className,
}: DetailsHeaderPropTypes) => {
  return <div className={cn("flex", className)}>{children}</div>
}
