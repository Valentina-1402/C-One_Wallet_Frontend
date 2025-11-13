import * as yup from "yup"

import { AdminCustomer, Customer } from "@/types/types"

// export const organizationTypes = [
//   { value: "free_zone", label: "Free Zone" },
//   { value: "name_registration", label: "Name Registration" },
//   { value: "incorporated_trustees", label: "Incorporated Trustees" },
//   { value: "government_entity", label: "Government Entity" },
//   { value: "cooperative_society", label: "Cooperative Society" },
//   {
//     value: "private_incorporated_company",
//     label: "Private Incorporated Company",
//   },
//   {
//     value: "public_incorporated_company",
//     label: "Public Incorporated Company",
//   },
// ]

export const organizationTypes = [
  { value: "Formal", label: "Formal" },
  { value: "Informal", label: "Informal" },
]

export const IdOptions = [
  // { value: "NIN", label: "NIN" },
  { value: "PASSPORT", label: "Passport" },
  { value: "LICENSE", label: "Driver's License" },
  // { value: "BVN", label: "BVN" },
]

export const genderOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
]

export const returnWalletTabs = (data: Customer) => {
  const customer = data as Customer
  return [
    {
      name: "Details",
      href: `/dashboard/wallets/${customer?.id}`,
      current: false,
    },
    {
      name: "Associated Accounts",
      href: `/dashboard/wallets/${customer?.id}/associated-accounts`,
      current: false,
    },
    {
      name: "Transactions",
      href: `/dashboard/wallets/${customer?.id}/transactions`,
      current: true,
    },
  ]
}

export const returnCustomerTabs = (data: AdminCustomer) => {
  const adminCustomer = data as AdminCustomer

  return [
    {
      name: "Details",
      href: `/admin/customers/${adminCustomer?.id}`,
      current: false,
    },
    // {
    //   name: "Associated Accounts",
    //   href: `/admin/customers/${adminCustomer?.id}/associated-accounts`,
    //   current: false,
    // },
    // {
    //   name: "Transactions",
    //   href: `/admin/customers/${adminCustomer?.id}/transactions`,
    //   current: true,
    // },
  ]
}

export const reasonOptions = [
  { value: "Documents are not complete", label: "Documents are not complete" },
  {
    value: "Documents failed verification",
    label: "Documents failed verification",
  },
]

export const walletActivityOptions = [
  { value: "internalAccountId", label: "Internal Account ID" },
  {
    value: "transactionCategory",
    label: "Transaction Category",
  },
]

export const transactionCategoryOptions = [
  { value: "bank_to_wallet", label: "Bank To Wallet" },
  {
    value: "wallet_to_wallet",
    label: "Wallet To Wallet",
  },
  {
    value: "wallet_to_bank",
    label: "Wallet To Bank",
  },
]

export const transactionTypeOptions = [
  { value: "cr", label: "CR" },
  {
    value: "dr",
    label: "DR",
  },
]

export const stringSchema = (label: string) =>
  yup
    .string()
    .matches(
      /^[a-zA-Z -]*$/,
      `${label} should not contain numbers or symbols other than hyphen ( - )`
    )
    .required(`${label} is required`)

export const passwordSchema = yup
  .string()
  .required("Please enter a password")
  .min(6, "Password must be at least 6 characters")
  .max(30, "Password must not exceed 30 characters")
  .matches(/[a-z]/, "Password must contain at least one lowercase letter")
  .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
  .matches(/[0-9]/, "Password must contain at least one digit")
  .matches(
    /[!@#$%^&*_\-]/,
    "Password must contain at least one special character"
  )
