import React, { useEffect, useState } from "react"

interface ClientOnly {
  children: React.ReactNode
}
export default function ClientOnly({ children, ...delegated }: ClientOnly) {
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)
  }, [])

  if (!hasMounted) {
    return null
  }

  return <div {...delegated}>{children}</div>
}
