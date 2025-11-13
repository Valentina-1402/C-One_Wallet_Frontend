import React, { createContext, useContext, useState } from "react"

import { OrganizationTypes } from "@/types/types"
import api from "@/lib/http"

type OrganizationContextTypes = {
  organizations: OrganizationTypes[]
  currentOrganization: OrganizationTypes | null
  setOrganizations: React.Dispatch<React.SetStateAction<OrganizationTypes[]>>
  setCurrentOrganization: React.Dispatch<
    React.SetStateAction<OrganizationTypes | null>
  >
  getOrganizations?: () => Promise<OrganizationTypes[]>
}

const defaultValues: OrganizationContextTypes = {
  organizations: [],
  currentOrganization: null,
  setOrganizations: () => Promise.resolve(),
  getOrganizations: () => Promise.resolve([]),
  setCurrentOrganization: () => {},
}
export const OrganizationContext =
  createContext<OrganizationContextTypes>(defaultValues)

export const OrganizationContextProvider: React.FC<{
  children: React.ReactNode
}> = ({ children }) => {
  const [organizations, setOrganizations] = useState<OrganizationTypes[]>([])
  const [currentOrganization, setCurrentOrganization] =
    useState<OrganizationTypes | null>(null)

  const getOrganizations = async (): Promise<OrganizationTypes[]> => {
    const { data } = await api.get(`organization`)
    setOrganizations(data.data)
    setCurrentOrganization(data.data.reverse()[0])
    return data.data
  }

  const values = {
    organizations,
    currentOrganization,
    setCurrentOrganization,
    setOrganizations,
    getOrganizations,
  }
  return (
    <OrganizationContext.Provider value={values}>
      {children}
    </OrganizationContext.Provider>
  )
}

export const useOrganizationContext = () => useContext(OrganizationContext)
