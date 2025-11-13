import { useContext, useEffect, useState } from "react"
import { useRouter } from "next/router"
import { generate2fa, verify2fa } from "@/api/auth"
import { GeneralContext } from "@/context/GeneralContext"
import { yupResolver } from "@hookform/resolvers/yup"
import { useMutation, useQuery } from "@tanstack/react-query"
import QRCode from "qrcode.react"
import { SubmitHandler, useForm } from "react-hook-form"
import * as yup from "yup"

import { getOrgId } from "@/lib/get-token"
import { displayErrorMessage } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import AuthHeader from "@/components/AuthHeader"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"

const schema = yup
  .object({
    authCode: yup.string().required("Authentication code is required"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>
export default function Setup2fa() {
  const orgId = getOrgId()
  const twoFaQuery = useQuery({
    queryKey: ["twoFa"],
    queryFn: generate2fa,
    retry: false,
  })
  const router = useRouter()
  const { setUser } = useContext(GeneralContext)
  const { prev } = router.query
  const [errorMessage, setErrorMessage] = useState("")
  const validate2faMutation = useMutation({
    mutationFn: verify2fa,
    onSuccess: (data) => {
      const urlStatus = ["1-completed"]
      router.push(
        `/verification-successful?status=${encodeURIComponent(
          JSON.stringify(urlStatus)
        )}&metadata=${encodeURIComponent(
          JSON.stringify(twoFaQuery?.data?.backupCode) ?? ""
        )}&prev=${prev}`
      )
      if (prev !== undefined) {
        setUser(null)
      }
    },
    onError: (e) => {
      console.error(e)
      setErrorMessage(displayErrorMessage(e))
    },
  })
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({ resolver: yupResolver(schema), mode: "onBlur" })
  const onSubmit: SubmitHandler<Inputs> = ({ authCode }) => {
    validate2faMutation.mutate({
      token: authCode,
    })
  }
  useEffect(() => {
    if (errors.authCode?.message) {
      setErrorMessage(errors.authCode?.message)
    }
  }, [errors])
  const skipProcess = () => {
    if (orgId) {
      router.push("/dashboard")
      return
    }
    router.push(
      "/create-organization?path=/setup-2fa&skipped=true",
      undefined,
      { shallow: true }
    )
  }
  return (
    <div className="my-[50px]">
      <AuthHeader step="1" />
      <section className="mt-[34px] px-[48px]">
        <p
          onClick={skipProcess}
          className="cursor-pointer text-right text-[15px] font-semibold text-primary-alternate"
        >
          Skip this process{" "}
          <Icons.chevronsRight className="inline h-[20px] w-[20px]" />
        </p>
        <div className="container mt-[40px] flex justify-between">
          <div className="basis-[600px]">
            <Typography className="mb-[16px]" variant="h2">
              Set up Two-factor Authentication
            </Typography>
            <Typography className="leading-[26px]" variant="muted">
              Secure your account from cyber attacks.
            </Typography>
            <div className="mt-[32px]">
              <Typography variant="sub-header">
                Step 1: Download an Authenticator App
              </Typography>
              <Typography className="leading-[26px] text-grey-alternate">
                You can use any authenticator app of your choice, but we
                recommend using Google Authenticator or Authy.
              </Typography>
            </div>
            <div className="mt-[32px]">
              <Typography variant="sub-header">
                Step 2: Scan the QR code
              </Typography>
              <Typography className="leading-[26px] text-grey-alternate">
                In order to enable Two-Factor Authentication (2FA), scan the QR
                code below with your authenticator application. You can also
                type the text version of the code instead, if the application
                allows it.
              </Typography>
              <Input
                dataTestId="base32"
                containerClasses="mt-[32px]"
                kind="with-button"
                buttonText="Copy Code"
                disabled
                defaultValue={twoFaQuery?.data?.base32}
                onButtonClick={() => {
                  navigator.clipboard.writeText(twoFaQuery?.data?.base32 ?? "")
                }}
              />
            </div>
            <div className="mt-[32px]">
              <Typography variant="sub-header">
                Step 3: Download backup codes (Optional)
              </Typography>
              <Typography className="leading-[26px] text-grey-alternate">
                If you lose access to your authenticator device, you can use one
                of the backup codes below. Make sure to download and store them
                in a safe place. Each one may be used only once.
              </Typography>
              <div className="mt-[32px] flex w-full items-start space-x-[16px]">
                <Textarea
                  data-testid="backupCodes"
                  className="h-[167px]"
                  disabled
                  defaultValue={twoFaQuery?.data?.backupCode.join("\n")}
                  placeholder="Type your message here."
                />
                <Button
                  className="w-[180px] text-[12px]"
                  variant="primary"
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(
                      twoFaQuery?.data?.backupCode.join("\n") ?? ""
                    )
                  }}
                >
                  Copy Codes
                </Button>
              </div>
              <div className="mt-[24px] flex">
                <Icons.alertCircle className="mr-[8px] h-[16px] w-[16px] text-orange" />
                <Typography className="text-[14px] leading-[21px] text-grey-alternate">
                  Backup codes are only visible during this setup. Once you
                  refresh page you won’t be able to see them.
                </Typography>
              </div>
            </div>
            <div className="mt-[32px]">
              <Typography variant="sub-header">
                Step 4: Verify the setup
              </Typography>
              <Typography className="mb-[25px] leading-[26px] text-grey-alternate">
                Enter the code below from your authenticator application to
                verify and enable two-factor authentication.
              </Typography>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Label htmlFor="auth-code">Authentication Code</Label>
                <Input
                  id="auth-code"
                  className="max-w-[450px]"
                  containerClasses="mt-[16px]"
                  type="text"
                  placeholder="Enter code"
                  {...register("authCode")}
                  error={errorMessage}
                />
                <div className="max-w-[450px]">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="mt-[38px] w-full"
                    type="submit"
                    loading={validate2faMutation.isLoading}
                  >
                    Submit Code & Enable 2FA
                  </Button>
                </div>
              </form>
            </div>
          </div>
          <div className="mt-[37px]">
            <Typography className="mb-[24px] text-center text-[15px] text-grey-alternate">
              Scan this QR Code with Authenticator app
            </Typography>
            <QRCode size={321} value={twoFaQuery?.data?.otpAuthUrl ?? ""} />
          </div>
        </div>
      </section>
      {validate2faMutation.isLoading && <Spinner text="Verifying Setup..." />}
    </div>
  )
}
