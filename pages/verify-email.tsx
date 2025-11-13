import { useRouter } from "next/router"
import { verifyOtp } from "@/api/auth"
import { useResendOtp } from "@/api/auth/resend-otp"
import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"
import Cookies from "js-cookie"
import { Loader2 } from "lucide-react"

import { displayErrorMessage } from "@/lib/utils"
import useHandlePinInput from "@/hooks/useHandlePinInput"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import AuthLayout from "@/components/layouts/AuthLayout"
import ClientOnly from "@/components/layouts/ClientOnly"
import useNotification from "@/components/useNotification"

export default function VerifyEmail() {
  const router = useRouter()
  const { inputValue, handleInputChange, handlePaste } = useHandlePinInput()
  const emailAddress = Cookies.get("email")
  const { errorToast } = useNotification()
  const { mutate: resendOtp, isLoading: resendingOtp } = useResendOtp()

  const verifyOtpMutation = useMutation({
    mutationFn: verifyOtp,
    onSuccess: (data) => {
      router.push("/account-created")
    },
    onError: (e: AxiosError) => {
      errorToast(displayErrorMessage(e))
    },
  })

  const handleVerifyOtp = () => {
    verifyOtpMutation.mutate({
      otpCode: inputValue.replace("-", ""),
      id: Cookies.get("otpId") ?? "",
      userIdentifier: emailAddress as string,
    })
  }

  const handleResendOtp = () => {
    resendOtp({ emailAddress: emailAddress as string })
  }
  return (
    <>
      <ClientOnly>
        <AuthLayout kind="login">
          <Typography className="mb-[16px]" variant="h2">
            Check your email
          </Typography>
          <Typography className="leading-[26px]" variant="muted">
            We’ve sent you a six-digit confirmation code to {emailAddress}.
            Please enter it below to confirm your email address
          </Typography>
          <form className="mt-[49px] w-full">
            <Label htmlFor="code">Enter 6-digit Code</Label>
            <Input
              containerClasses="mt-[16px]"
              id="code"
              kind="pin"
              onPaste={handlePaste}
              placeholder="000-000"
              value={inputValue}
              onChange={handleInputChange}
              maxLength={7}
            />
            <Typography className="mt-[16px] flex items-center gap-1 text-[15px] text-grey-alternate">
              Didn’t receive code?{" "}
              {resendingOtp ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <span
                  onClick={handleResendOtp}
                  className="cursor-pointer text-primary underline"
                >
                  Send code again
                </span>
              )}
            </Typography>
            <Button
              className="mt-[40px] w-full"
              variant="secondary"
              size="lg"
              type="button"
              loading={verifyOtpMutation.isLoading}
              onClick={handleVerifyOtp}
              disabled={!inputValue || inputValue === ""}
            >
              Verify Email
            </Button>
          </form>
        </AuthLayout>
      </ClientOnly>
      {verifyOtpMutation.isLoading && <Spinner text="Creating Account..." />}
    </>
  )
}
