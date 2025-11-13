import { NextRequest, NextResponse } from "next/server"

export default function middleware(req: NextRequest) {
  const { cookies } = req
  const jwt = cookies.get("token")
  const userType = cookies.get("userType")
  const isAdmin = userType?.value === "admin"
  const isSuperAdmin = userType?.value === "super_admin"
  const canViewAdmin = isAdmin || isSuperAdmin

  const url = req.nextUrl.clone()
  if (url.pathname?.startsWith("/login")) {
    if (jwt && userType?.value === "user") {
      url.pathname = "/dashboard"
      return NextResponse.redirect(url.href)
    }
    if (jwt && canViewAdmin) {
      url.pathname = "/admin"
      return NextResponse.redirect(url.href)
    }
  }

  if (url.pathname === "/") {
    url.pathname = "/dashboard"
    return NextResponse.redirect(url.href)
  }

  if (url.pathname.startsWith("/dashboard")) {
    if (jwt === undefined) {
      url.pathname = "/login"
      return NextResponse.redirect(url.href)
    }
    if (canViewAdmin) {
      url.pathname = "/admin"
      return NextResponse.redirect(url.href)
    }
  }

  if (url.pathname.startsWith("/admin")) {
    if (jwt === undefined) {
      url.pathname = "/login"
      return NextResponse.redirect(url.href)
    }
    if (jwt && userType?.value === "user") {
      url.pathname = "/dashboard"
      return NextResponse.redirect(url.href)
    }
  }

  if (!jwt && url.pathname.startsWith("/create-organization")) {
    url.pathname = "/login"
    return NextResponse.redirect(url.href)
  }

  if (url.pathname === "/dashboard/wallet-activity") {
    url.pathname = "/dashboard/wallet-activity/report-summary"
    return NextResponse.redirect(url.href)
  }

  return NextResponse.next()
}
