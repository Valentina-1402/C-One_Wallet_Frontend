import Cookies from "js-cookie"

export const getToken = () => {
  if (typeof window === undefined) {
    return null
  }
  return Cookies.get("token")
}

export const getBusinessToken = () => {
  if (typeof window === undefined) {
    return null
  }
  return Cookies.get("c1-business-token")
}

export const getOrgId = () => {
  if (typeof window === undefined) {
    return null
  }
  return Cookies.get("c1-orgId")
}

export const getUserType = () => {
  if (typeof window === undefined) {
    return null
  }
  return Cookies.get("userType")
}
