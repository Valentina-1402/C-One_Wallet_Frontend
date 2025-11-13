import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/router"

import { TabsPropTypes } from "@/types/types"

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ")
}
export default function Tabs({ tabs }: TabsPropTypes) {
  const router = useRouter()
  const [tabValues, setTabValues] = useState([...tabs])

  useEffect(() => {
    const currentPath = router.pathname
    const currentAsPath = router.asPath
    const tempValues = tabValues.map((val) => {
      if (val.href === currentPath || val.href === currentAsPath) {
        return { ...val, current: true }
      } else {
        return { ...val, current: false }
      }
    })
    setTabValues(tempValues)
  }, [router.pathname, router.asPath])
  return (
    <div>
      <div className="sm:hidden">
        <label htmlFor="tabs" className="sr-only">
          Select a tab
        </label>
        {/* Use an "onChange" listener to redirect the user to the selected tab URL. */}
        <select
          id="tabs"
          name="tabs"
          className="block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
          defaultValue={tabs.find((tab) => tab.current)?.name}
        >
          {tabs.map((tab) => (
            <option key={tab.name}>{tab.name}</option>
          ))}
        </select>
      </div>
      <div className="hidden sm:block">
        <div className="border-b border-input">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            {tabValues.map((tab) => (
              <Link
                key={tab.name}
                href={tab.href}
                className={classNames(
                  tab.current
                    ? "border-primary-foreground text-primary-foreground"
                    : "border-input text-grey-alternate hover:border-gray-300 hover:text-gray-700",
                  "whitespace-nowrap border-b pb-3 px-1 text-[13px] font-medium"
                )}
                aria-current={tab.current ? "page" : undefined}
              >
                {tab.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  )
}
