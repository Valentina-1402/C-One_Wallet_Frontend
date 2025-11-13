import { useEffect } from "react"
import { useRouter } from "next/router"
import Cookies from "js-cookie"

import { Button } from "@/components/ui/button"
import { Typography } from "@/components/Typography"
import AuthLayout from "@/components/layouts/AuthLayout"

export default function AcceptInvite() {
  const router = useRouter()
  const { id } = router.query

  useEffect(() => {
    if (id) {
      Cookies.set("c1-inviteToken", id as string)
      Cookies.remove("token")
      router.push("/login")
    }
  }, [id])

  return (
    <AuthLayout kind="accept-invite">
      <div>
        <div>
          <Typography className="mb-[27px] text-center text-lg" variant="h2">
            Accept Invite
          </Typography>

          <Button
            onClick={() => router.push("/login")}
            className="w-72"
            size="lg"
            variant="secondary"
          >
            Login
          </Button>
          <Typography className="mb-[27px]  mt-3 text-center" variant="p">
            Redirecting...
          </Typography>
        </div>
      </div>
    </AuthLayout>
  )
}
