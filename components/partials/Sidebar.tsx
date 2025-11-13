import { Fragment, SyntheticEvent, useContext, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/router"
import { useSetOrganzationMutation } from "@/api/organization/set-organization-token"
import { OrganizationContext } from "@/context/OrganizationContext"
import { Dialog, Transition } from "@headlessui/react"
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline"
import Cookies from "js-cookie"

import { OrganizationTypes } from "@/types/types"
import { logoutDetails } from "@/lib/utils"

import Spinner from "../Spinner"
import { Typography } from "../Typography"
import { Icons } from "../icons"
import { AvatarComp } from "../ui/AvatarComp"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { ScrollArea } from "../ui/scroll-area"

interface SidebarProptypes {
  children: React.ReactNode
  currentOrganization?: OrganizationTypes
}

const navigation = [
  {
    name: "Overview",
    href: "/dashboard",
    icon: Icons.overview,
    current: true,
    category: "general",
  },
  {
    name: "Activity",
    href: "/dashboard/activity",
    icon: Icons.activity,
    current: false,
    category: "general",
  },
  {
    name: "Integrations",
    href: "/dashboard/integrations",
    icon: Icons.integrations,
    current: false,
    category: "general",
  },
  {
    name: "Wallets",
    href: "/dashboard/wallets",
    icon: Icons.wallets,
    current: false,
    category: "finance",
  },
  {
    name: "Transactions",
    href: "/dashboard/transactions",
    icon: Icons.transactions,
    current: false,
    category: "finance",
  },
  {
    name: "Wallet Activity",
    href: "/dashboard/wallet-activity",
    icon: Icons.activity,
    current: false,
    category: "settings",
  },
  {
    name: "Audit Trails",
    href: "/dashboard/audit-trails",
    icon: Icons.audit,
    current: false,
    category: "settings",
  },
  {
    name: "Organization Settings",
    href: "/dashboard/organization-settings",
    icon: Icons.organizationSettings,
    current: false,
    category: "settings",
  },
  {
    name: "Settlement Account",
    href: "/dashboard/settlement-account",
    icon: Icons.wallet,
    current: false,
    category: "settings",
  },
]

const help = [
  // {
  //   name: "Help & Support",
  //   href: "/help-and-support",
  //   icon: Icons.support,
  //   current: false,
  // },
  {
    name: "Documentation",
    href: "#",
    icon: Icons.documentation,
    current: false,
    showAlert: true,
    alertMessage: "Documentation is coming soon. Please check back later.",
  },
]

const categorizedNavBarItem = navigation.reduce((acc: any[], curr) => {
  let newArr = acc.find((item) => item.name === curr.category)
  if (newArr) {
    newArr.items.push(curr)
  } else {
    acc.push({
      name: curr.category,
      items: [curr],
    })
  }

  return acc
}, [])

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ")
}

export default function Sidebar({
  children,
  currentOrganization,
}: SidebarProptypes) {
  const {
    mutateAsync: setOrganizationToken,
    isLoading: settingOrganizationToken,
  } = useSetOrganzationMutation()
  const { organizations, setCurrentOrganization } =
    useContext(OrganizationContext)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const router = useRouter()
  const logout = (e: SyntheticEvent) => {
    e.preventDefault()
    logoutDetails()
    router.push("/login")
  }
  const getParentPath = (path: string) => {
    const segments = path.split("/").filter(Boolean)
    if (segments.length >= 2) {
      return "/" + segments.slice(0, 2).join("/")
    }
    return "/dashboard"
  }
  const checkRoutePathname = (url: string) => {
    const currentParentPath = getParentPath(router.pathname)
    return currentParentPath === url
  }
  const handleSetCurrentOrganization = async (id: string) => {
    try {
      await setOrganizationToken({ organizationId: id })
      router.push("/dashboard")
      Cookies.set("c1-orgId", id)
      setCurrentOrganization(
        organizations.find((org) => org.id === id) as OrganizationTypes
      )
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <>
      {settingOrganizationToken && <Spinner text="Switching Organization..." />}
      <div>
        <Transition.Root show={sidebarOpen} as={Fragment}>
          <Dialog
            as="div"
            className="relative z-50 lg:hidden"
            onClose={setSidebarOpen}
          >
            <Transition.Child
              as={Fragment}
              enter="transition-opacity ease-linear duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="transition-opacity ease-linear duration-300"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div className="fixed inset-0 bg-gray-900/80" />
            </Transition.Child>

            <div className="fixed inset-0 flex">
              <Transition.Child
                as={Fragment}
                enter="transition ease-in-out duration-300 transform"
                enterFrom="-translate-x-full"
                enterTo="translate-x-0"
                leave="transition ease-in-out duration-300 transform"
                leaveFrom="translate-x-0"
                leaveTo="-translate-x-full"
              >
                <Dialog.Panel className="relative mr-16 flex w-full max-w-xs flex-1">
                  <Transition.Child
                    as={Fragment}
                    enter="ease-in-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in-out duration-300"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                  >
                    <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                      <button
                        type="button"
                        className="-m-2.5 p-2.5"
                        onClick={() => setSidebarOpen(false)}
                      >
                        <span className="sr-only">Close sidebar</span>
                        <XMarkIcon
                          className="h-6 w-6 text-white"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </Transition.Child>
                  {/* Sidebar component, swap this element with another sidebar if you like */}
                  <div className="flex grow flex-col gap-y-5 bg-white pb-2">
                    <nav className="flex flex-1 flex-col">
                      <ul role="list" className="flex flex-1 flex-col gap-y-7">
                        <li>
                          {categorizedNavBarItem.map((item) => (
                            <ul
                              key={item.name}
                              role="list"
                              className="-mx-2 border-b-[1.75px] border-stepper py-[15px] pl-[48px] pr-6 first:pt-0 last:border-0"
                            >
                              {item.items.map((val: any) => (
                                <li key={val.name}>
                                  <a
                                    href={val.href}
                                    className={classNames(
                                      item.current
                                        ? "text-primary-foreground font-semibold"
                                        : "text-primary-alternate hover:font-semibold font-medium",
                                      "group flex gap-x-3 rounded-md py-2 text-sm leading-6 font-semibold"
                                    )}
                                  >
                                    <val.icon
                                      className={classNames(
                                        item.current
                                          ? "text-red"
                                          : "text-gray-400 group-hover:text-red",
                                        "h-6 w-6 shrink-0"
                                      )}
                                      aria-hidden="true"
                                    />
                                    {val.name}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          ))}
                        </li>
                        <li className="mt-auto">
                          <ul
                            role="list"
                            className="-mx-2 space-y-1 py-[15px] pl-[48px] pr-6"
                          >
                            {help.map((item) => (
                              <li key={item.name}>
                                {item.showAlert ? (
                                  <div
                                    onClick={() => alert(item.alertMessage)}
                                    className={classNames(
                                      item.current
                                        ? "text-primary-foreground font-semibold"
                                        : "text-primary-alternate hover:font-semibold font-medium",
                                      "group flex cursor-pointer gap-x-3 rounded-md px-2 py-4 text-[15px] leading-[26px]"
                                    )}
                                  >
                                    <item.icon
                                      className={classNames(
                                        item.current
                                          ? "text-red"
                                          : "text-gray-400 group-hover:text-red",
                                        "h-6 w-6 shrink-0"
                                      )}
                                      aria-hidden="true"
                                    />
                                    {item.name}
                                  </div>
                                ) : (
                                  <a
                                    href={item.href}
                                    className={classNames(
                                      item.current
                                        ? "text-primary-foreground font-semibold"
                                        : "text-primary-alternate hover:font-semibold font-medium",
                                      "group flex gap-x-3 rounded-md px-2 py-4 text-[15px] leading-[26px]"
                                    )}
                                  >
                                    <item.icon
                                      className={classNames(
                                        item.current
                                          ? "text-red"
                                          : "text-gray-400 group-hover:text-red",
                                        "h-6 w-6 shrink-0"
                                      )}
                                      aria-hidden="true"
                                    />
                                    {item.name}
                                  </a>
                                )}
                              </li>
                            ))}
                          </ul>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="flex items-center justify-between gap-x-4 bg-secondary-lighter py-5 pl-[48px] pr-6 leading-6"
                          >
                            <div className="flex">
                              <AvatarComp
                                name="G"
                                color="#E43A3F"
                                size="sm"
                                round="8px"
                              />
                              <div className="ml-3">
                                <Typography className="text-[14px] text-primary-alternate">
                                  Organization
                                </Typography>
                                <Typography className="text-[14px] font-semibold text-primary-foreground">
                                  Cafe One
                                </Typography>
                              </div>
                            </div>
                            <Icons.chevronDown
                              fill="#3E3E3E"
                              className="h-[7px] w-[12px]"
                            />
                          </a>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </Dialog>
        </Transition.Root>

        {/* Static sidebar for desktop */}
        <div className="mt-[100px] hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-[320px] lg:flex-col lg:justify-between">
          <ScrollArea>
            <div className="flex grow flex-col gap-y-5 overflow-y-auto overflow-x-hidden bg-white shadow-sidebar">
              <nav className="flex flex-1 flex-col">
                <ul role="list" className="flex flex-1 flex-col gap-y-7">
                  <li className="">
                    {categorizedNavBarItem?.map((item) => (
                      <ul
                        key={item.name}
                        role="list"
                        className="-mx-2 border-b-[1.75px] border-stepper py-[15px] pl-[48px] pr-6 first:pt-0 last:border-0"
                      >
                        {item.items.map((val: any) => (
                          <li key={val.name}>
                            <Link
                              href={val.href}
                              className={classNames(
                                checkRoutePathname(val.href)
                                  ? "text-primary-foreground font-semibold"
                                  : "text-primary-alternate hover:font-semibold font-medium",
                                "group flex gap-x-3 rounded-md px-2 py-2 text-sm leading-[26px]"
                              )}
                            >
                              <val.icon
                                className={classNames(
                                  checkRoutePathname(val.href)
                                    ? "text-red"
                                    : "text-gray-400 group-hover:text-red",
                                  "h-6 w-6 shrink-0"
                                )}
                                aria-hidden="true"
                              />
                              {val.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </li>

                  <li className="mt-auto">
                    <ul
                      role="list"
                      className="-mx-2 space-y-1 py-[15px] pl-[48px] pr-6"
                    >
                      {help.map((item) => (
                        <li key={item.name}>
                          {item.showAlert ? (
                            <div
                              onClick={() => alert(item.alertMessage)}
                              className={classNames(
                                item.current
                                  ? "text-primary-foreground font-semibold"
                                  : "text-primary-alternate hover:font-semibold font-medium",
                                "group flex cursor-pointer gap-x-3 rounded-md px-2 py-2 text-sm leading-[26px]"
                              )}
                            >
                              <item.icon
                                className={classNames(
                                  item.current
                                    ? "text-red"
                                    : "text-gray-400 group-hover:text-red",
                                  "h-6 w-6 shrink-0"
                                )}
                                aria-hidden="true"
                              />
                              {item.name}
                            </div>
                          ) : (
                            <Link
                              target={
                                item.name === "Documentation"
                                  ? "_blank"
                                  : "_self"
                              }
                              href={item.href}
                              className={classNames(
                                item.current
                                  ? "text-primary-foreground font-semibold"
                                  : "text-primary-alternate hover:font-semibold font-medium",
                                "group flex gap-x-3 rounded-md px-2 py-2 text-sm leading-[26px]"
                              )}
                            >
                              <item.icon
                                className={classNames(
                                  item.current
                                    ? "text-red"
                                    : "text-gray-400 group-hover:text-red",
                                  "h-6 w-6 shrink-0"
                                )}
                                aria-hidden="true"
                              />
                              {item.name}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                  <li>
                    {/* <Popover>
                      <PopoverTrigger asChild>
                        <div className="flex items-center justify-between gap-x-4 bg-secondary-lighter py-5 pl-[48px] pr-6 leading-6">
                          <div className="flex">
                            <AvatarComp
                              name={currentOrganization?.name}
                              color="#E43A3F"
                              size="sm"
                              round="8px"
                            />
                            <div className="ml-3">
                              <Typography className="text-[14px] text-primary-alternate">
                                Organization
                              </Typography>
                              <Typography className="text-[14px] font-semibold text-primary-foreground">
                                {currentOrganization?.name}
                              </Typography>
                            </div>
                          </div>
                          <Icons.chevronDown
                            fill="#3E3E3E"
                            className="h-[7px] w-[12px]"
                          />
                        </div>
                      </PopoverTrigger>
                      <PopoverContent className="mb-4 ml-4 w-80 px-6 py-7">
                        <Typography className="text-xs text-grey-alternate">
                          Organizations
                        </Typography>
                        {organizations.map((organization) => (
                          <div
                            key={organization?.id}
                            onClick={() =>
                              handleSetCurrentOrganization(organization?.id)
                            }
                            className="mt-4 flex cursor-pointer items-center justify-between border-b border-input pb-4"
                          >
                            <div className="flex items-center">
                              <AvatarComp
                                name={organization?.name}
                                color="#018FEA"
                                size="24"
                                round={true}
                              />
                              <Typography className="ml-3 text-sm">
                                {organization?.name}
                              </Typography>
                            </div>
                            {organization?.id === currentOrganization?.id && (
                              <Icons.check className="h-[8px] w-[12px] text-primary-foreground" />
                            )}
                          </div>
                        ))}
                        <div
                          onClick={() => router.push("/create-organization")}
                          className="flex cursor-pointer items-center border-b border-input py-4"
                        >
                          <Icons.plus className="mr-3 h-4 w-4 text-red" />
                          <Typography className="text-[14px]">
                            Create new organization
                          </Typography>
                        </div>
                        <div
                          onClick={() =>
                            router.push("/dashboard/profile-settings")
                          }
                          className="cursor-pointer border-b border-input py-4"
                        >
                          <Typography className="text-sm text-primary-alternate">
                            Profile Settings
                          </Typography>
                        </div>
                        <div className="pt-4">
                          <Typography
                            onClick={logout}
                            className="cursor-pointer text-sm text-red-foreground"
                          >
                            Log Out
                          </Typography>
                        </div>
                      </PopoverContent>
                    </Popover> */}
                  </li>
                </ul>
              </nav>
            </div>
          </ScrollArea>
          <Popover>
            <PopoverTrigger asChild>
              <div className="flex items-center justify-between gap-x-4 bg-secondary-lighter py-5 pl-[48px] pr-6 leading-6">
                <div className="flex">
                  <AvatarComp
                    name={currentOrganization?.name}
                    color="#E43A3F"
                    size="sm"
                    round="8px"
                  />
                  <div className="ml-3">
                    <Typography className="text-[14px] text-primary-alternate">
                      Organization
                    </Typography>
                    <Typography className="text-[14px] font-semibold text-primary-foreground">
                      {currentOrganization?.name}
                    </Typography>
                  </div>
                </div>
                <Icons.chevronDown
                  fill="#3E3E3E"
                  className="h-[7px] w-[12px]"
                />
              </div>
            </PopoverTrigger>
            <PopoverContent className="mb-4 ml-4 w-80 px-6 py-7">
              <Typography className="text-xs text-grey-alternate">
                Organizations
              </Typography>
              {organizations.map((organization) => (
                <div
                  key={organization?.id}
                  onClick={() => handleSetCurrentOrganization(organization?.id)}
                  className="mt-4 flex cursor-pointer items-center justify-between border-b border-input pb-4"
                >
                  <div className="flex items-center">
                    <AvatarComp
                      name={organization?.name}
                      color="#018FEA"
                      size="24"
                      round={true}
                    />
                    <Typography className="ml-3 text-sm">
                      {organization?.name}
                    </Typography>
                  </div>
                  {organization?.id === currentOrganization?.id && (
                    <Icons.check className="h-[8px] w-[12px] text-primary-foreground" />
                  )}
                </div>
              ))}
              <div
                onClick={() => router.push("/create-organization")}
                className="flex cursor-pointer items-center border-b border-input py-4"
              >
                <Icons.plus className="mr-3 h-4 w-4 text-red" />
                <Typography className="text-[14px]">
                  Create new organization
                </Typography>
              </div>
              <div
                onClick={() => router.push("/dashboard/profile-settings")}
                className="cursor-pointer border-b border-input py-4"
              >
                <Typography className="text-sm text-primary-alternate">
                  Profile Settings
                </Typography>
              </div>
              <div className="pt-4">
                <Typography
                  onClick={logout}
                  className="cursor-pointer text-sm text-red-foreground"
                >
                  Log Out
                </Typography>
              </div>
            </PopoverContent>
          </Popover>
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
            className="h-[30px] w-[150px]"
            src="/Logo-wallet.svg"
            alt="Logo"
            width={150}
            height={30}
            priority
          />
        </div>

        <main className="pb-10 lg:pl-[20rem]">
          <div className="px-4 sm:px-6 lg:px-8 lg:pr-[100px]">{children}</div>
        </main>
      </div>
    </>
  )
}
