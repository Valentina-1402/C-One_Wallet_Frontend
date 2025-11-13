import Link from "next/link"

import AuthHeader from "../AuthHeader"
import { Typography } from "../Typography"

interface AuthLayoutPropTypes {
  children: React.ReactNode
  kind?: "login" | "register" | "reset-password" | "accept-invite"
  step?: string
}
const AuthLayout: React.FC<AuthLayoutPropTypes> = ({
  children,
  kind,
  step,
}) => {
  return (
    <section className="mb-[200px]">
      <AuthHeader kind={kind} step={step} />
      <section className="mt-[100px] flex items-center justify-center">
        <div className="flex max-w-[383px] flex-col items-start">
          {children}
        </div>
      </section>
      <div className="flex w-full justify-center">
        <Typography className="fixed bottom-0 w-full bg-primary-white pb-[50px] pt-[20px] text-center text-[14px] text-primary-alternate">
          Eligible. All rights reserved.{" "}
          <Link href="/" className="text-secondary">
            Privacy
          </Link>{" "}
          and{" "}
          <Link href="/" className="text-secondary">
            Terms
          </Link>
          .
        </Typography>
      </div>
    </section>
  )
}

export default AuthLayout
