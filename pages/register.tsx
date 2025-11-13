import { useRouter } from "next/router"
import { registerUser } from "@/api/auth"
import { useAcceptInvite } from "@/api/organization-member/accept-organization-member-invite"
import { yupResolver } from "@hookform/resolvers/yup"
import { useMutation } from "@tanstack/react-query"
import { AxiosError, AxiosResponse } from "axios"
import Cookies from "js-cookie"
import { SubmitHandler, useForm } from "react-hook-form"
import * as yup from "yup"

import { RegisterUserTypes } from "@/types/types"
import { passwordSchema, stringSchema } from "@/lib/data"
import { displayErrorMessage } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Typography } from "@/components/Typography"
import AuthLayout from "@/components/layouts/AuthLayout"
import useNotification from "@/components/useNotification"

const schema = yup
  .object({
    firstName: stringSchema("First Name"),
    lastName: stringSchema("Last Name"),
    emailAddress: yup
      .string()
      .email("Invalid email")
      .test("valid-domain", "Invalid email", (value): any => {
        if (!value) return false
        const domain = value.split("@")[1]
        return domain && domain.includes(".")
      })
      .required("Please enter work email address"),
    password: passwordSchema,
  })
  .required()

type Inputs = yup.InferType<typeof schema>
export default function Register() {
  const router = useRouter()
  const { errorToast } = useNotification()
  const { mutateAsync: acceptInvite } = useAcceptInvite()
  const inviteToken = Cookies.get("c1-inviteToken")

  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (data: AxiosResponse<RegisterUserTypes>) => {
      Cookies.set("userId", data?.data?.id)
      Cookies.set("otpId", data?.data?.otpId)
      Cookies.set("token", data.data.accessToken)
      Cookies.set("email", data?.data?.emailAddress)
      router.push("/verify-email")
    },
    onError: (e: AxiosError) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<Inputs>({ resolver: yupResolver(schema), mode: "onBlur" })
  const onSubmit: SubmitHandler<Inputs> = async ({
    emailAddress,
    password,
    firstName,
    lastName,
  }) => {
    try {
      await registerMutation.mutateAsync({
        emailAddress,
        password,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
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
    <AuthLayout kind="register">
      <Typography className="mb-[16px]" variant="h2">
        Create your Account
      </Typography>
      <Typography className="leading-[26px]" variant="muted">
        Welcome to CafeOne Wallet. A complete digital banking API suite for
        businesses and organisations.
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-[49px] w-full">
        <Label htmlFor="firstName">First Name*</Label>
        <Input
          id="firstName"
          containerClasses="mb-[25px] mt-[16px]"
          placeholder="Enter your first name"
          type="text"
          {...register("firstName")}
          error={errors?.firstName?.message}
        />
        <Label htmlFor="lastName">Last Name*</Label>
        <Input
          id="lastName"
          containerClasses="mb-[25px] mt-[16px]"
          placeholder="Enter your first name"
          type="text"
          {...register("lastName")}
          error={errors?.lastName?.message}
        />
        <Label htmlFor="email">Work Email Address*</Label>
        <Input
          id="email"
          containerClasses="mb-[25px] mt-[16px]"
          placeholder="email@cafeone.com"
          type="email"
          {...register("emailAddress")}
          error={errors?.emailAddress?.message}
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
        <ul className="-mt-4 text-[10px]">
          <li>Your password must be at least 6 characters long.</li>
          <li>Your password must be at most 30 characters long.</li>
          <li>Include at least one lowercase letter.</li>
          <li>Include at least one uppercase letter.</li>
          <li>Include at least one number.</li>
          <li>
            Include at least one special characters such as !, @, #, or $.
          </li>
        </ul>
        <Button
          className="mt-10 w-full"
          variant="secondary"
          size="lg"
          type="submit"
          loading={registerMutation.isLoading}
          disabled={!isValid}
        >
          Register
        </Button>
      </form>
    </AuthLayout>
  )
}
