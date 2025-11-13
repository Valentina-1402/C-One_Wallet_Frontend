import Link from "next/link"

import { cn } from "@/lib/utils"

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ")
}

type StepTypes = {
  name: string
  href: string
  status: string
}

type StepProps = {
  steps: StepTypes[]
}

export default function Steps({ steps }: StepProps) {
  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => (
          <li
            key={step.name}
            className={classNames(
              stepIdx !== steps.length - 1 ? "pr-[16rem]" : "",
              "relative"
            )}
          >
            {step.status === "skipped" ? (
              <>
                <div
                  className="absolute inset-0 flex items-center"
                  aria-hidden="true"
                >
                  <div className="h-0.5 w-full bg-secondary" />
                </div>
                <Link
                  href={step.href}
                  className="relative flex h-[24px] w-[24px] items-center justify-center rounded-full border-2 border-dashed border-secondary bg-primary-white"
                >
                  <span className="text-[13px] font-semibold text-secondary">
                    {step.name}
                  </span>
                </Link>
              </>
            ) : step.status === "current" || step.status === "completed" ? (
              <>
                <div
                  className="absolute inset-0 flex items-center"
                  aria-hidden="true"
                >
                  <div
                    className={cn(
                      "h-0.5 w-full",
                      step.status === "current" ? "bg-gray-200" : "bg-secondary"
                    )}
                  />
                </div>
                <Link
                  href={step.href}
                  className="relative flex h-[24px] w-[24px] items-center justify-center rounded-full border-2 border-secondary bg-secondary"
                  aria-current="step"
                >
                  <span className="text-[13px] font-semibold text-white">
                    {step.name}
                  </span>
                </Link>
              </>
            ) : (
              <>
                <div
                  className="absolute inset-0 flex items-center"
                  aria-hidden="true"
                >
                  <div className="h-0.5 w-full bg-gray-200" />
                </div>
                <Link
                  href={step.href}
                  className="group relative flex h-[24px] w-[24px] items-center justify-center rounded-full border-2 border-stepper bg-stepper hover:border-gray-400"
                >
                  <span className="text-[13px] font-semibold text-primary">
                    {step.name}
                  </span>
                </Link>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
