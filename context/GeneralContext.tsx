import React, { createContext, useContext, useMemo, useState } from "react"
import { FormProgressMedia } from "@/api/form-progress/store-form-progress"

import {
  CurrentUser,
  Customer,
  FilterOption,
  OrganizationMember,
  VerifyKycInputs,
  VerifyOrganizationDataTypes,
} from "@/types/types"

type GeneralContextProptypes = {
  children: React.ReactNode
}
type GeneralContextType = {
  businessToken: string
  setBusinessToken: React.Dispatch<React.SetStateAction<string>>
  customer: Customer
  setCustomer: React.Dispatch<React.SetStateAction<Customer>>
  currentOrgMember: OrganizationMember | any
  setCurrentOrgMember: React.Dispatch<
    React.SetStateAction<OrganizationMember | any>
  >
  verifiedPassword: boolean
  setVerifiedPassword: React.Dispatch<React.SetStateAction<boolean>>
  tier: string
  setTier: React.Dispatch<React.SetStateAction<string>>
  verifyKycInputs: VerifyKycInputs
  setVerifyKycInputs: React.Dispatch<React.SetStateAction<VerifyKycInputs>>
  user: CurrentUser | null
  setUser: React.Dispatch<React.SetStateAction<CurrentUser | null>>
  valuesToFilter: FilterOption[]
  setValuesToFilter: React.Dispatch<React.SetStateAction<FilterOption[]>>
  showFilterBadges: boolean
  setShowFilterBadges: React.Dispatch<React.SetStateAction<boolean>>
  existingData: VerifyOrganizationDataTypes | null
  setExistingData: React.Dispatch<
    React.SetStateAction<VerifyOrganizationDataTypes | null>
  >
  mediaData: FormProgressMedia[]
  setMediaData: React.Dispatch<React.SetStateAction<FormProgressMedia[]>>
}

const generalContextDefaultValues: GeneralContextType = {
  businessToken: "",
  setBusinessToken: () => {},
  customer: {},
  setCustomer: () => {},
  currentOrgMember: {},
  setCurrentOrgMember: () => {},
  verifiedPassword: false,
  setVerifiedPassword: () => {},
  tier: "",
  setTier: () => {},
  verifyKycInputs: {},
  setVerifyKycInputs: () => {},
  user: null,
  setUser: () => {},
  valuesToFilter: [],
  setValuesToFilter: () => {},
  showFilterBadges: false,
  setShowFilterBadges: () => {},
  existingData: null,
  setExistingData: () => {},
  mediaData: [],
  setMediaData: () => {},
}

export const GeneralContext = createContext<GeneralContextType>(
  generalContextDefaultValues
)

export const GeneralContextProvider: React.FC<GeneralContextProptypes> = ({
  children,
}) => {
  const [businessToken, setBusinessToken] = useState("")
  const [tier, setTier] = useState("")
  const [customer, setCustomer] = useState<Customer>({})
  const [currentOrgMember, setCurrentOrgMember] = useState<OrganizationMember>(
    {} as OrganizationMember
  )
  const [verifiedPassword, setVerifiedPassword] = useState(false)

  const [verifyKycInputs, setVerifyKycInputs] = useState<VerifyKycInputs>({})
  const [user, setUser] = useState<CurrentUser | null>(null)
  const [valuesToFilter, setValuesToFilter] = useState<any>([])
  const [showFilterBadges, setShowFilterBadges] = useState(false)
  const [existingData, setExistingData] =
    useState<VerifyOrganizationDataTypes | null>(null)
  const [mediaData, setMediaData] = useState<FormProgressMedia[]>([])
  const providerValues = useMemo(
    () => ({
      businessToken,
      setBusinessToken,
      customer,
      setCustomer,
      currentOrgMember,
      setCurrentOrgMember,
      verifiedPassword,
      setVerifiedPassword,
      tier,
      setTier,
      verifyKycInputs,
      setVerifyKycInputs,
      user,
      setUser,
      valuesToFilter,
      setValuesToFilter,
      showFilterBadges,
      setShowFilterBadges,
      existingData,
      setExistingData,
      mediaData,
      setMediaData,
    }),
    [
      businessToken,
      setBusinessToken,
      customer,
      setCustomer,
      currentOrgMember,
      setCurrentOrgMember,
      verifiedPassword,
      setVerifiedPassword,
      tier,
      setTier,
      verifyKycInputs,
      setVerifyKycInputs,
      user,
      setUser,
      valuesToFilter,
      setValuesToFilter,
      showFilterBadges,
      setShowFilterBadges,
      existingData,
      setExistingData,
      mediaData,
      setMediaData,
    ]
  )
  return (
    <GeneralContext.Provider value={providerValues}>
      {children}
    </GeneralContext.Provider>
  )
}

export const useGeneralContext = () => useContext(GeneralContext)
