import React, { createContext, useState } from "react"

import {
  CreateCustomerPayload,
  Customer,
  GetCustomers,
  QueryPayload,
} from "@/types/types"
import api from "@/lib/http"

type CustomerContextTypes = {
  customers: Customer[]
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>
  createCustomer: (payload: CreateCustomerPayload) => Promise<any>
  getCustomers: (payload: QueryPayload) => Promise<GetCustomers>
}

const defaultValues: CustomerContextTypes = {
  customers: [],
  setCustomers: () => {},
  createCustomer: () => Promise.resolve(),
  getCustomers: () => Promise.resolve({}),
}
export const CustomerContext =
  createContext<CustomerContextTypes>(defaultValues)

export const CustomerContextProvider: React.FC<{
  children: React.ReactNode
}> = ({ children }) => {
  const [customers, setCustomers] = useState<Customer[]>([])

  const createCustomer = async (payload: CreateCustomerPayload) => {
    const { data } = await api.post("customers", payload, {
      headers: { "x-organization-token": payload.businessToken },
    })
    return data.data
  }

  const getCustomers = async (payload: QueryPayload): Promise<GetCustomers> => {
    const { data } = await api.get(
      `customers?page=${payload.page}&limit=${payload.limit}&sortOrder=ASC&filter=${payload.filter}`
    )
    return data.data
  }

  const values = {
    customers,
    setCustomers,
    createCustomer,
    getCustomers,
  }
  return (
    <CustomerContext.Provider value={values}>
      {children}
    </CustomerContext.Provider>
  )
}
