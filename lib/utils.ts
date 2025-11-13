import React, { RefObject, SetStateAction } from "react"
import { FormProgressMedia } from "@/api/form-progress/store-form-progress"
import {
  QueryObserverResult,
  RefetchOptions,
  RefetchQueryFilters,
} from "@tanstack/react-query"
import { VariantProps } from "class-variance-authority"
import { clsx, type ClassValue } from "clsx"
import { AES, enc } from "crypto-js"
import Cookies from "js-cookie"
import Moment from "moment"
import { twMerge } from "tailwind-merge"

import {
  AdminWalletTransaction,
  CustomerKyc,
  IdentityEnum,
  Transaction,
} from "@/types/types"
import { badgeVariants } from "@/components/ui/badge"
import { notify } from "@/components/ui/toast"

import { ErrorResponse } from "./http"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function displayErrorMessage(e: any) {
  if (
    !e?.response?.data?.validationErrors?.length ||
    !e?.response?.data?.validationErrors
  ) {
    return e?.response?.data?.message
  } else if (e?.response?.data?.validationErrors[0].description) {
    if (
      typeof e?.response?.data?.validationErrors[0].description !== "string" &&
      "description" in e?.response?.data?.validationErrors[0].description
    ) {
      return e?.response?.data?.validationErrors[0].description.description
    }
    return e?.response?.data?.validationErrors[0].description
  } else if (e?.response?.data?.validationErrors) {
    if (typeof e?.response?.data?.validationErrors === "string")
      return e?.response?.data?.validationErrors
    return e?.response?.data?.validationErrors[0]
  } else {
    return e?.response?.data?.message
  }
}

export function formatInput(value: string) {
  // Remove any non-numeric characters from the input value
  const numericValue = value.replace(/\D/g, "")

  const limitedValue = numericValue.slice(0, 6)

  // Format the numeric value to have the desired format
  const formattedValue = limitedValue.replace(/(\d{3})(\d{0,3})/, (_, p1, p2) =>
    p2.length > 0 ? `${p1}-${p2}` : p1
  )
  return formattedValue
}
export const encryptData = (data: any, secretKey: any) => {
  const encryptedData = AES.encrypt(JSON.stringify(data), secretKey).toString()
  return encryptedData
}

export const decryptData = (data: any, secretKey: any) => {
  let bytes = AES.decrypt(data, secretKey)
  return JSON.parse(bytes.toString(enc.Utf8))
}

export const copyContent = (value: string) => {
  navigator.clipboard.writeText(value)
}

export const formatDate = (date: string | Date, lenght?: string) => {
  if (lenght === "long") {
    return Moment(date).format(`Do MMM, YYYY hh:mm ${"a".toUpperCase()}`)
  } else if (lenght === "short") {
    return Moment(date).format("MMM Do")
  } else if (lenght === "medium") {
    return Moment(date).format("MMM YYYY")
  } else if (lenght === "no-year") {
    return Moment(date).format(`MMM Do, hh:mm ${"a".toUpperCase()}`)
  } else {
    return Moment(date).format("MMM Do, YYYY")
  }
}

export const logoutDetails = () => {
  Cookies.remove("token")
  Cookies.remove("userId")
  Cookies.remove("c1-business-token")
  Cookies.remove("c1-orgName")
  Cookies.remove("c1-orgId")
  Cookies.remove("otpId")
  Cookies.remove("amount")
  Cookies.remove("email")
  Cookies.remove("accountName")
  Cookies.remove("c1-new-account")
  Cookies.remove("c1-inviteToken")
  Cookies.remove("userType")
  localStorage.removeItem("organizations")
}

export const checkUserAccess = (user: any) => {
  if (user?.memberRole === "owner" || user?.memberRole === "admin") {
    return true
  } else {
    return false
  }
}
export const convertToIsoString = (date: any) => {
  const d = new Date(date)
  return d.toISOString()
}

export function updateUrlWithoutReload(newPath: string) {
  const newUrl =
    window.location.protocol + "//" + window.location.host + newPath
  window.history.pushState({ path: newUrl }, "", newUrl)
}

export const removeUnderscore = (text: string) => {
  return text?.replace(/_/g, " ").toLowerCase()
}

export const removeMinus = (text: number) => {
  return text?.toString()?.replace(/-/g, "").toLowerCase()
}

export const formatAmount = (amount: number) => {
  return `${amount < 0 ? "-" : ""}NGN ${amount < 0 ? amount * -1 : amount}`
}

export const getCustomerName = (
  transaction: Transaction | AdminWalletTransaction
) => {
  if (!transaction) return null
  if (transaction?.toAccount && transaction?.fromAccount) {
    return `${transaction?.fromAccount?.name} → ${transaction?.toAccount?.name}`
  }

  if ("externalAccountDetail" in transaction) {
    if (transaction?.externalAccountDetail && transaction?.fromAccount) {
      return `${transaction?.fromAccount?.name} → ${transaction?.externalAccountDetail?.accountName}`
    }
    if (transaction?.externalAccountDetail && transaction?.toAccount) {
      return `${transaction?.externalAccountDetail?.accountName} → ${transaction?.toAccount?.name}`
    }
  }

  if (transaction?.toAccount) {
    return transaction?.toAccount?.name
  }

  if (transaction?.fromAccount) {
    return transaction?.fromAccount?.name
  }

  return null
}

export const toBase64 = (file: File) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
  })

export const mergeMediaArrays = (
  mediaData: FormProgressMedia[],
  media: FormProgressMedia[]
) => {
  const mediaDataMap = new Map(mediaData.map((obj) => [obj.name, obj]))
  return [
    ...mediaData.map(
      (existingObj) =>
        media.find((newObj) => newObj.name === existingObj.name) || existingObj
    ),
    ...media.filter((newObj) => !mediaDataMap.has(newObj.name)),
  ]
}

export const getFile = (name: string, media: FormProgressMedia[]) => {
  const item = media.find((value) => value.name === name)
  return item?.file as string
}

export const identityType = (type: IdentityEnum) => {
  switch (type) {
    case "vnin":
      return "Virtual NIN"
    case "bvn":
      return "BVN"
    case "drivers-license":
      return "Driver's License"
    case "nin":
      return "NIN"
    case "passport":
      return "Passport"
    default:
      break
  }
}

export function extractLetters(cardNumber: string) {
  const first4Letters = cardNumber?.slice(0, 4)
  const last6Letters = cardNumber?.slice(-6)
  const last4letters = cardNumber?.slice(-4)

  return {
    first4Letters,
    last6Letters,
    last4letters,
  }
}

export const capitalize = (s: string) => {
  if (typeof s !== "string") return ""
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export const addCommasToNumber = (number: number) => {
  // Convert number to string and split into integer and decimal parts
  const parts = number.toString().split(".")

  // Add commas to the integer part
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",")

  // Join the integer and decimal parts back
  return parts.join(".")
}

export const downloadPdf = async (
  fetchData: <TPageData>(
    options?: (RefetchOptions & RefetchQueryFilters<TPageData>) | undefined
  ) => Promise<QueryObserverResult<any, unknown>>,
  setIsLoading: React.Dispatch<SetStateAction<boolean>>,
  pdfRef: RefObject<HTMLAnchorElement>,
  sucessMessage: string,
  pdfName: string = "export.pdf" // The format is important here. e.g. .csv for csv or .pdf for pdf
) => {
  setIsLoading(true)
  try {
    const res = await fetchData()
    if (pdfRef.current) {
      pdfRef.current.href = URL.createObjectURL(res.data)
      pdfRef.current.download = `${pdfName}`
      pdfRef.current.click()
    }
    notify.success(sucessMessage)
    setIsLoading(false)
  } catch (error) {
    notify.error(displayErrorMessage(error))
    setIsLoading(false)
  }
}

export const convertCurrency = (input: number, hasMinus = false) => {
  const formatter = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  })

  return hasMinus
    ? formatter?.format(+removeMinus(input))
    : formatter.format(input)
}

export function findLatestCreatedAt(data: CustomerKyc[]): CustomerKyc | null {
  let latestDate = new Date(0)
  let latestObject: CustomerKyc | null = null

  data.forEach((item) => {
    const date = new Date(+item.createdAt)
    if (date > latestDate) {
      latestDate = date
      latestObject = item
    }
  })

  return latestObject
}

type BadgeVariants =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "success"
  | "info"
  | "warning"
  | "danger"
export const badgeColorMapper = (status: string): BadgeVariants => {
  switch (status) {
    case "success":
    case "successful":
    case "settled":
    case "active":
    case "assigned":
    case "approved":
      return "success"
    case "pending":
    case "processing":
      return "info"
    case "failed":
    case "unassigned":
    case "inactive":
    case "blocked":
      return "destructive"
    default:
      return "default"
  }
}
