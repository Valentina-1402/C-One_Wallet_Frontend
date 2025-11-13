import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/router"

import { getUserType } from "@/lib/get-token"
import { logoutDetails, removeUnderscore } from "@/lib/utils"
import { AvatarComp } from "@/components/ui/AvatarComp"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"
import { Dialog, InviteMember } from "@/components/modals/InviteMember"

const SidebarHeader = () => {
  const router = useRouter()
  const userType = getUserType()
  const [isInviteMemberOpen, setIsInviteMemberOpen] = useState(false)
  const logout = () => {
    logoutDetails()
    router.push("/login")
  }
  return (
    <div className="flex items-center justify-between px-6 pt-[24px]">
      <Image
        className="h-auto w-auto"
        src="/Logo-admin.svg"
        alt="Logo"
        width={150}
        height={20}
        priority
      />

      <Popover>
        <PopoverTrigger asChild>
          <div>
            <Icons.threeDots
              fill="#3E3E3E"
              className="h-1 w-[15px] cursor-pointer"
            />{" "}
          </div>
        </PopoverTrigger>
        <PopoverContent align="end" className="ml-6 mt-4 w-80 px-6 py-7">
          <Typography className="text-xs text-grey-alternate">
            Admin Users
          </Typography>
          <div className="mt-4 flex cursor-pointer items-center justify-between border-b border-input pb-4">
            <div className="flex items-center">
              <AvatarComp
                name={userType?.toUpperCase() ?? ""}
                color="#018FEA"
                size="24"
                round={true}
              />
              <Typography className="ml-3 text-sm capitalize">
                {removeUnderscore(userType ?? "")}
              </Typography>
            </div>
          </div>
          <div
            onClick={() => setIsInviteMemberOpen(true)}
            className="flex cursor-pointer items-center border-b border-input py-4"
          >
            <Icons.plus className="mr-3 h-4 w-4 text-red" />
            <Typography className="text-[14px]">Add another Admin</Typography>
          </div>
          <div
            onClick={() => router.push("/dashboard/profile-settings")}
            className="hidden cursor-pointer border-b border-input py-4"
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
      <Dialog open={isInviteMemberOpen} onOpenChange={setIsInviteMemberOpen}>
        <InviteMember
          close={() => setIsInviteMemberOpen(false)}
          inviteType="admin"
        />
      </Dialog>
    </div>
  )
}

export default SidebarHeader
