import { useEffect, useState } from "react"
import { useRouter } from "next/router"

import Spinner from "../Spinner"

export default function ShowSpinner() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    if (router.isReady) setIsLoading(false)
  }, [router.isReady])
  return isLoading ? <Spinner /> : <></>
}
