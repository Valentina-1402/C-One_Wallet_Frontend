import { useContext, useEffect, useState } from "react"
import { useRouter } from "next/router"
import { OrganizationContext } from "@/context/OrganizationContext"

import { OrganizationTypes } from "@/types/types"
import { getOrgId } from "@/lib/get-token"

import AuthHeader from "../AuthHeader"
import Spinner from "../Spinner"
import Sidebar from "../partials/Sidebar"

interface DashboardLayoutPropTypes {
  children: React.ReactNode
  header?: React.ReactNode
}
export default function DashboardLayout({
  children,
  header,
}: DashboardLayoutPropTypes) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    // Used for page transition
    const start = () => {
      setLoading(true)
    }
    const end = () => {
      setLoading(false)
    }
    router.events.on("routeChangeStart", start)
    router.events.on("routeChangeComplete", end)
    router.events.on("routeChangeError", end)
    return () => {
      router.events.off("routeChangeStart", start)
      router.events.off("routeChangeComplete", end)
      router.events.off("routeChangeError", end)
    }
  }, [])
  const {
    setOrganizations,
    currentOrganization: organization,
    setCurrentOrganization,
  } = useContext(OrganizationContext)

  useEffect(() => {
    const orgs = localStorage.getItem("organizations")
    const currentOrgId = getOrgId()
    if (!orgs) {
      console.error("No organizations exist")
      router.push("/create-organization")
      return
    }
    if (!JSON.parse(orgs).length) {
      console.error("User does not belong to any organizations")
      router.push("/create-organization")
      return
    }
    if (!currentOrgId) {
      console.error("No current organization has been selected")
      router.push("/create-organization")
      return
    }
    if (!organization) {
      console.log("this empth")
      setCurrentOrganization(
        JSON.parse(orgs).find(
          (org: OrganizationTypes) => org.id === currentOrgId
        )
      )
    }
    setOrganizations(JSON.parse(orgs))
  }, [])
  return (
    <div>
      <AuthHeader header={header} kind="dashboard" />
      <Sidebar currentOrganization={organization as OrganizationTypes}>
        {children}
      </Sidebar>
      {/* {loading && <Spinner />} */}
    </div>
  )
}
