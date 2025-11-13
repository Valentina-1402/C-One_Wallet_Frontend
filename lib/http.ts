import axios, { AxiosError } from "axios"

import { notify } from "@/components/ui/toast"

import { getBusinessToken, getToken } from "./get-token"
import { displayErrorMessage, logoutDetails } from "./utils"

type ValidationError = {
  description: string | { description: string }
}

export type ErrorResponse = {
  error: string
  message: string
  statusCode: number
  validationErrors: ValidationError[]
}

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_URL ?? "",
})
api.interceptors.request.use((config) => {
  const token = getToken()
  const businessToken = getBusinessToken()
  if (token) {
    config.headers["Authorization"] = "Bearer " + token
    config.headers["ngrok-skip-browser-warning"] = "true"
  }
  if (businessToken) {
    config.headers["x-organization-token"] = businessToken
  }
  return config
})

// api.interceptors.response.use(
//   (response) => response,
//   (error: AxiosError<ErrorResponse>) => {
//     console.log("sss: ", error?.response?.data?.message)
//     if (error?.response?.data?.message === "Invalid Auth token!") {
//       notify.error(displayErrorMessage(error))
//       // logoutDetails()
//       // window.location.href = "/login"
//     }
//   }
// )

export default api
