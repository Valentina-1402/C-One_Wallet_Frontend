import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/router"

export default function SimpleSteps() {
  const router = useRouter()
  const [steps, setSteps] = useState([
    {
      id: "Step 1",
      name: "Organization details",
      href: "/verify-organization",
      status: "upcoming",
    },
    {
      id: "Step 2",
      name: "Organization documents",
      href: "/verify-organization/organization-documents",
      status: "upcoming",
    },
    {
      id: "Step 3",
      name: "Organization representatives",
      href: "/verify-organization/organization-representatives",
      status: "upcoming",
    },
    {
      id: "Step 4",
      name: "Review details",
      href: "/verify-organization/review-details",
      status: "upcoming",
    },
  ])
  const updateSteps = () => {
    const currentPath = router.pathname
    const sortedSteps = [...steps].sort((a, b) => a.href.localeCompare(b.href))
    const tempSteps = steps.map((step, index) => {
      if (step.href === currentPath) {
        return { ...step, status: "current" }
      } else if (sortedSteps[index + 1]?.href <= currentPath) {
        return { ...step, status: "complete" }
      } else {
        return { ...step, status: "upcoming" }
      }
    })
    setSteps(tempSteps)
  }

  useEffect(() => {
    updateSteps()
  }, [router.pathname])
  return (
    <nav aria-label="Progress">
      <ol
        role="list"
        className="space-y-4 md:flex md:space-x-[8px] md:space-y-0"
      >
        {steps.map((step) => (
          <li key={step.id} className="md:flex-1">
            {step.status === "complete" ? (
              <Link
                href={step.href}
                className="group flex w-[40px] flex-col border-l-4 border-secondary py-2 pl-4 hover:border-red md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pt-4"
              ></Link>
            ) : step.status === "current" ? (
              <Link
                href={step.href}
                className="flex w-[40px] flex-col border-l-4 border-secondary py-2 pl-4 md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pt-4"
                aria-current="step"
              ></Link>
            ) : (
              <Link
                href={step.href}
                className="group flex w-[40px] flex-col border-l-4 border-gray-200 py-2 pl-4 hover:border-gray-300 md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pt-4"
              ></Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
