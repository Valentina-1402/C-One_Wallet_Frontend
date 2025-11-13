import {
  LoginTypes,
  RegisterPayloadTypes,
  ResetPasswordPayloadTypes,
  SendResetOtpPayloadTypes,
  Setup2FaTypes,
  Validate2faTypes,
  VerifySignInTypes,
} from "@/types/types"
import { getToken } from "@/lib/get-token"
import api from "@/lib/http"

interface verify2faTypes {
  token: string
}

interface ValidateTwoFaPayload {
  token: string
  auth_token?: string
}

type ResetOtpResponse = {
  id: string
}

export const login = async ({ email, password }: LoginTypes) => {
  const res = await api.post("auth/login", { email, password })
  return res
}

export const verifyOtp = async ({
  otpCode,
  id,
  userIdentifier,
}: VerifySignInTypes) => {
  const res = await api.post("auth/otp/verify", { otpCode, id, userIdentifier })
  return res
}

export const sendResetOtp = async ({
  emailAddress,
}: SendResetOtpPayloadTypes) => {
  const { data } = await api.post<ResetOtpResponse>("auth/password/reset/otp", {
    emailAddress,
  })
  return data
}

export const resetPassword = async ({
  emailAddress,
  newPassword,
  otpIdentifier,
}: ResetPasswordPayloadTypes) => {
  const { data } = await api.post("auth/password/reset", {
    emailAddress,
    newPassword,
    otpIdentifier,
  })
  return data
}

export const registerUser = async (payload: RegisterPayloadTypes) => {
  const { data } = await api.post("auth/signup", payload)
  return data
}

export const verify2fa = async ({ token }: verify2faTypes) => {
  const { data } = await api.post("auth/2fa/verify", { token })
  return data
}

export const generate2fa = async (): Promise<Setup2FaTypes> => {
  const { data } = await api.get("auth/2fa/generate")
  return data.data
}

export const validate2fa = async ({
  token,
  auth_token,
}: ValidateTwoFaPayload): Promise<Validate2faTypes> => {
  const token_from_cookies = getToken()
  const { data } = await api.post(
    "auth/2fa/validate",
    { token },
    {
      headers: {
        Authorization: `Bearer ${
          token_from_cookies ? token_from_cookies : auth_token
        }`,
      },
    }
  )
  return data.data
}
