import { useEffect, useState } from "react"
import { useRouter } from "next/router"

import { getOrgId } from "@/lib/get-token"
import { Button } from "@/components/ui/button"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import ClientOnly from "@/components/layouts/ClientOnly"
import FeedbackLayout from "@/components/layouts/FeedbackLayout"

export default function VerificationSuccessful() {
  const orgId = getOrgId()
  const router = useRouter()
  const { metadata, status, prev } = router.query
  const [codes, setCodes] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const copyCodes = () => {
    navigator.clipboard.writeText(codes.join("\n"))
  }
  const generateLink = () => {
    if (prev !== "undefined") {
      return prev as string
    }
    if (orgId && prev === "undefined") {
      return "/dashboard"
    }
    return `/create-organization?status=${encodeURIComponent(
      status?.toString() ?? ""
    )}`
  }
  useEffect(() => {
    if (router.isReady && metadata) {
      setCodes(JSON.parse(metadata.toString()))
      setIsLoading(false)
    }
  }, [router.query.metadata])
  return (
    <ClientOnly>
      <FeedbackLayout
        title="Verification Successful!"
        linkText="Continue"
        linkPath={generateLink()}
      >
        <Typography className="text-center leading-[26px]" variant="muted">
          Two-factor authentication enabled. If you have copied the backup
          codes, you may safely proceed.
        </Typography>
        <div className="mt-[40px] flex w-full items-center justify-between rounded-2xl border-[1.5px] border-input bg-accent-foreground p-[20px]">
          <div>
            {codes.map((code, index) => (
              <div key={index}>
                <span className="text-[14px] font-medium text-grey-alternate">
                  {code}
                </span>
                <br />
              </div>
            ))}
          </div>
          <Button
            className="text-[12px]"
            variant="primary"
            type="button"
            onClick={copyCodes}
          >
            Copy codes
          </Button>
          {isLoading && <Spinner text="Verifying Setup..." />}
        </div>
      </FeedbackLayout>
    </ClientOnly>
  )
}
