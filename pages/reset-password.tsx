import { useRouter } from "next/router"
import { sendResetOtp } from "@/api/auth"
import { yupResolver } from "@hookform/resolvers/yup"
import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"
import { SubmitHandler, useForm } from "react-hook-form"
import * as yup from "yup"

import { displayErrorMessage } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"
import AuthLayout from "@/components/layouts/AuthLayout"
import useNotification from "@/components/useNotification"

const schema = yup
  .object({
    emailAddress: yup
      .string()
      .email("Invalid email address")
      .required("Email address is required"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>
export default function ResetPassword() {
  const router = useRouter()
  const { errorToast } = useNotification()
  const sendOtpMutation = useMutation({
    mutationFn: sendResetOtp,
    onSuccess: (data) => {
      const email = getValues().emailAddress
      router.push(
        `/email-sent-feedback?email=${encodeURIComponent(email)}&id=${data.id}`
      )
    },
    onError: (e: AxiosError) => {
      console.error("e: ", e)
      errorToast(displayErrorMessage(e))
    },
  })
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<Inputs>({ resolver: yupResolver(schema), mode: "onBlur" })
  const onSubmit: SubmitHandler<Inputs> = ({ emailAddress }) => {
    sendOtpMutation.mutate({
      emailAddress,
    })
  }
  return (
    <AuthLayout kind="reset-password">
      <Typography className="mb-[16px]" variant="h2">
        Reset Password
      </Typography>
      <Typography className="leading-[26px]" variant="muted">
        Enter your email address to get instructions for resetting your
        password.
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-[49px] w-full">
        <Label htmlFor="email">Work Email Address</Label>
        <Input
          id="email"
          className="mt-[16px]"
          placeholder="email@cafeone.com"
          type="email"
          {...register("emailAddress")}
          error={errors?.emailAddress?.message}
        />
        <Button
          className="mt-[24px] w-full"
          variant="secondary"
          size="lg"
          type="submit"
          loading={sendOtpMutation.isLoading}
        >
          Reset Password
        </Button>
        <Typography
          onClick={() => router.push("/login")}
          className="mt-[40px] flex cursor-pointer items-center text-[15px] text-primary-alternate"
        >
          <Icons.back className="mr-2 inline text-primary-alternate" /> Return
          to sign in
        </Typography>
      </form>
    </AuthLayout>
  )
}
