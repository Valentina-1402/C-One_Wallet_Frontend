import React, { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/router"

import { AuthHeaderPropTypes } from "@/types/types"

import Steps from "./Steps"
import { Typography } from "./Typography"

const AuthHeader: React.FC<AuthHeaderPropTypes> = ({
  kind,
  step: currentStep,
  header,
}) => {
  const router = useRouter()
  const { path, status: stepStatus } = router.query
  const [steps, setSteps] = useState([
    { name: "1", href: "/setup-2fa", status: "upcoming" },
    {
      name: "2",
      href: "/create-organization",
      status: "upcoming",
    },
    {
      name: "3",
      href: "/verify-organization/review-details",
      status: "upcoming",
    },
  ])
  const updateStepsStatus = () => {
    let newArr = [...steps]
    let parsedStepStatus: string[]
    if (stepStatus && stepStatus !== "undefined") {
      parsedStepStatus = JSON.parse(stepStatus ? stepStatus.toString() : "")
    }
    newArr.forEach((step) => {
      if (step.name === currentStep) {
        step.status = "current"
      }
      if (path === step.href) {
        step.status = "skipped"
      }
      parsedStepStatus?.forEach((val: string) => {
        if (val?.includes("completed") && val.includes(step.name)) {
          step.status = "completed"
        }
      })
      if (
        step.name === currentStep &&
        newArr.indexOf(step) === newArr.length - 1
      ) {
        step.status = "completed"
      }
    })
    setSteps(newArr)
  }
  useEffect(() => {
    updateStepsStatus()
  }, [router.pathname, path])

  const renderHeaderMessage = () => {
    switch (kind) {
      case "login":
      case "reset-password":
        return (
          <Typography variant="muted">
            Don’t have an account?{" "}
            <Link href="/register" className="text-secondary">
              Sign Up
            </Link>
          </Typography>
        )
      case "register":
        return (
          <Typography variant="muted">
            Already have an account?{" "}
            <Link href="/login" className="text-secondary">
              Sign In
            </Link>
          </Typography>
        )
      default:
        break
    }
  }
  return (
    <div className="sticky top-0 z-20 flex justify-between bg-primary-white px-[48px] pb-[28px] pt-[54px]">
      <div className="flex items-center">
        <Link href="/">
          <Image
            className="h-[30px] w-[150px]"
            src="/Logo-wallet.svg"
            alt="Logo"
            width={150}
            height={30}
            priority
          />
        </Link>

        <div className="lg:pl-[155px]">{header}</div>
      </div>
      {!kind && <Steps steps={steps} />}
      {!kind && <div></div>}
      {renderHeaderMessage()}
    </div>
  )
}

export default AuthHeader
