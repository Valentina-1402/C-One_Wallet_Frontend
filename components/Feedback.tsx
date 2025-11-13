import React from "react"

import { cn } from "@/lib/utils"

import { Typography } from "./Typography"

interface FeedbackPropTypes {
  children: React.ReactNode
  className?: string
}

const Feedback = ({ children, className }: FeedbackPropTypes) => {
  return (
    <section
      className={cn(
        "flex h-screen justify-center bg-page-background",
        className
      )}
    >
      <div className="flex max-w-[485px] flex-col justify-center">
        {children}
      </div>
    </section>
  )
}

Feedback.displayName = "Feedback"

const FeedbackIcon = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("mb-[45px] flex items-center justify-center", className)}
    {...props}
  />
)

FeedbackIcon.displayName = "FeedbackIcon"

const FeedbackTitle = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) => (
  <Typography
    variant="h2"
    className={cn("mb-[16px] text-center", className)}
    {...props}
  />
)

FeedbackTitle.displayName = "FeedbackTitle"

const FeedbackDescription = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) => (
  <Typography
    variant="muted"
    className={cn("text-center leading-[26px]", className)}
    {...props}
  />
)

FeedbackDescription.displayName = "FeedbackDescription"

const FeedbackFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("mt-10 flex flex-col px-10", className)} {...props} />
)

FeedbackFooter.displayName = "FeedbackFooter"

export {
  Feedback,
  FeedbackDescription,
  FeedbackFooter,
  FeedbackIcon,
  FeedbackTitle,
}
