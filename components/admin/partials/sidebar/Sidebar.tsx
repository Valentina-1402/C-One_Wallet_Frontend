import { useState } from "react"
import Image from "next/image"
import { Bars3Icon } from "@heroicons/react/24/outline"

import SidebarContent from "./SidebarContent"
import SidebarMobile from "./SidebarMobile"

interface SidebarProptypes {
  children: React.ReactNode
}

export default function Sidebar({ children }: SidebarProptypes) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <>
      <div>
        <SidebarMobile
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        {/* Static sidebar for desktop */}
        <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-[255px] lg:flex-col">
          <SidebarContent />
        </div>

        <div className="sticky top-0 z-40 flex items-center gap-x-6 bg-white p-4 shadow-sm sm:px-6 lg:hidden">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
          <Image
            className="h-auto w-auto"
            src="/Logo-admin.svg"
            alt="Logo"
            width={150}
            height={20}
            priority
          />
        </div>

        <main className="pb-10 lg:pl-[18rem]">
          <div className="px-4 sm:px-6 lg:px-8 lg:pr-[100px]">{children}</div>
        </main>
      </div>
    </>
  )
}
