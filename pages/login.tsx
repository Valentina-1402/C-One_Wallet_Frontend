import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import { login } from "@/api/auth"
import { useAcceptInvite } from "@/api/organization-member/accept-organization-member-invite"
import { useGetOrganizations } from "@/api/organization/get-organizations"
import { useSetOrganzationMutation } from "@/api/organization/set-organization-token"
import { useOrganizationContext } from "@/context/OrganizationContext"
import { yupResolver } from "@hookform/resolvers/yup"
import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"
import Cookies from "js-cookie"
import { SubmitHandler, useForm } from "react-hook-form"
import * as yup from "yup"

import { LoginResponseTypes } from "@/types/types"
import { displayErrorMessage } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Typography } from "@/components/Typography"
import AuthLayout from "@/components/layouts/AuthLayout"
import { Dialog, VerifySignIn } from "@/components/modals/VerifySignIn"
import useNotification from "@/components/useNotification"

const schema = yup
  .object({
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup.string().required("Password is required"),
  })
  .required()

type Inputs = yup.InferType<typeof schema>
export default function Login() {
  const router = useRouter()
  const { setCurrentOrganization } = useOrganizationContext()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { errorToast } = useNotification()
  const { mutateAsync: acceptInvite } = useAcceptInvite()
  const inviteToken = Cookies.get("c1-inviteToken")
  const [tempToken, setTempToken] = useState("") // otp validation requires the auth token
  const { mutate, isLoading: settingOrganization } = useSetOrganzationMutation()
  const { isInitialLoading: fetchingOrganiztions, refetch: getOrganizations } =
    useGetOrganizations()

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: async (data) => {
      const loginData: LoginResponseTypes = data?.data?.data
      const isAdmin =
        loginData.type === "super_admin" || loginData.type === "admin"
      if (isAdmin) {
        Cookies.set("token", loginData?.accessToken)
        Cookies.set("userId", loginData?.userId)
        Cookies.set("userType", loginData?.type)
        router.push("/admin")
        return
      }
      if (!loginData.twoFaEnabled) {
        Cookies.set("token", loginData?.accessToken)
        Cookies.set("userId", loginData?.userId)
        Cookies.set("userType", loginData?.type)
        const { data } = await getOrganizations()
        if (data) {
          Cookies.set("c1-orgId", data[0]?.id)
          setCurrentOrganization(data[0])
          mutate({ organizationId: data[0]?.id })
          router.push("/dashboard")
        }
      } else {
        setIsDialogOpen(true)
        setTempToken(loginData?.accessToken)
        Cookies.set("userId", loginData?.userId)
        Cookies.set("userType", loginData?.type)
      }
    },
    onError: (e: AxiosError) => {
      errorToast(displayErrorMessage(e))
    },
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({ resolver: yupResolver(schema), mode: "onBlur" })
  const onSubmit: SubmitHandler<Inputs> = async ({ email, password }) => {
    try {
      await loginMutation.mutateAsync({
        email,
        password,
      })
      if (inviteToken) {
        await acceptInvite({ payload: { token: inviteToken as string } })
      }
    } catch (err: any) {
      console.error("error: ", err)
      errorToast(displayErrorMessage(err))
    }
  }

  return (
    <AuthLayout kind="login">
      <Typography className="mb-[16px]" variant="h2">
        Welcome back,
      </Typography>
      <Typography className="leading-[26px]" variant="muted">
        Sign In to your account to continue to your Cafe One dashboard.
      </Typography>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-[49px] w-full">
          <Label htmlFor="email">Work Email Address*</Label>
          <Input
            id="email"
            containerClasses="mb-[25px] mt-[16px]"
            placeholder="email@cafeone.com"
            type="email"
            {...register("email")}
            error={errors?.email?.message}
          />
          <Label htmlFor="password">Password*</Label>
          <Input
            id="password"
            containerClasses="mb-[25px] mt-[16px]"
            placeholder="Enter your password"
            type="password"
            {...register("password")}
            error={errors?.password?.message}
          />
          <Link href="/reset-password">
            <Typography className="text-[15px] text-primary-alternate underline">
              Forgot password?
            </Typography>
          </Link>
          <Button
            className="mt-[40px] w-full"
            variant="secondary"
            size="lg"
            type="submit"
            loading={
              loginMutation.isLoading ||
              fetchingOrganiztions ||
              settingOrganization
            }
          >
            Sign in
          </Button>
          <VerifySignIn tempToken={tempToken} />
        </form>
      </Dialog>
    </AuthLayout>
  )
}
