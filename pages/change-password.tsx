import { useRouter } from "next/router"
import { resetPassword } from "@/api/auth"
import { useVerifyOtp } from "@/api/auth/verify-otp"
import { yupResolver } from "@hookform/resolvers/yup"
import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"
import { SubmitHandler, useForm } from "react-hook-form"
import * as yup from "yup"

import { displayErrorMessage } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"
import AuthLayout from "@/components/layouts/AuthLayout"
import useNotification from "@/components/useNotification"

const schema = yup
  .object({
    otp: yup.string().required("OTP is required"),
    password: yup.string().required("New password is required"),
    cconfirmPassword: yup
      .string()
      .oneOf([yup.ref("password"), ""], "Passwords must match")
      .required("Confirm password is required"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>
export default function ChangePassword() {
  const { errorToast } = useNotification()
  const router = useRouter()
  const { email, id } = router.query
  const { mutateAsync: verifyOtp, isLoading: verifyingOtp } = useVerifyOtp()
  const changePasswordMutation = useMutation({
    mutationFn: resetPassword,
    onSuccess: (data) => {
      router.push("/password-reset-feedback")
    },
    onError: (e: AxiosError) => {
      errorToast(displayErrorMessage(e))
    },
  })
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: {
      otp: "",
      password: "",
      cconfirmPassword: "",
    },
  })
  const onSubmit: SubmitHandler<Inputs> = async ({
    password: newPassword,
    otp,
  }) => {
    try {
      await verifyOtp({
        id: id as string,
        otpCode: otp,
        userIdentifier: email as string,
      })
      changePasswordMutation.mutate({
        emailAddress: email as string,
        newPassword,
        otpIdentifier: id as string,
      })
    } catch (e) {
      console.error(e)
    }
  }
  return (
    <AuthLayout kind="reset-password">
      <Typography className="mb-[16px]" variant="h2">
        Reset Password
      </Typography>
      <Typography className="leading-[26px]" variant="muted">
        Use a strong and easy to remember password to secure your CafeOne
        account.
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-[49px] w-full">
        <Label htmlFor="otp">OTP</Label>
        <Input
          id="otp"
          {...register("otp")}
          containerClasses="mb-[25px] mt-[16px]"
          placeholder="Enter OTP"
          type="password"
          error={errors?.otp?.message}
        />
        <Label htmlFor="password">New Password</Label>
        <Input
          id="password"
          {...register("password")}
          containerClasses="mb-[25px] mt-[16px]"
          placeholder="Enter your password"
          type="password"
          error={errors?.password?.message}
        />
        <Label htmlFor="confirm_password">Confirm New Password</Label>
        <Input
          id="confirm_password"
          containerClasses="mb-[25px] mt-[16px]"
          placeholder="Enter your password"
          type="password"
          {...register("cconfirmPassword")}
          error={errors?.cconfirmPassword?.message}
        />
        <div className="flex items-center space-x-2">
          <Checkbox id="logout_devices" />
          <label
            htmlFor="logout_devices"
            className="flex items-center text-sm font-medium leading-none text-primary-alternate peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Log out of all other devices{" "}
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    className="p-0 pl-2 hover:bg-primary-white"
                  >
                    <Icons.questionMark className="h-4 w-4" />
                    <span className="sr-only">Add</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>
                    This will disconnect mobile apps and browsers that logged in
                    using your old password
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </label>
        </div>
        <Button
          className="mt-[24px] w-full"
          variant="secondary"
          size="lg"
          type="submit"
          loading={verifyingOtp || changePasswordMutation.isLoading}
        >
          Reset Password
        </Button>
      </form>
    </AuthLayout>
  )
}
