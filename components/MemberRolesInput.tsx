import {
  Dispatch,
  HTMLAttributes,
  SetStateAction,
  useEffect,
  useState,
} from "react"

import { cn } from "@/lib/utils"

import { Typography } from "./Typography"

export type MemberRolesTypes = {
  value: string
  label: string
  active: boolean
}

type UserRole = {
  value: string
  label: string
  active: boolean
}

type MemberRolesInputPropTypes = {
  setActiveRole: Dispatch<SetStateAction<MemberRolesTypes>>
  activeRole?: string
  roles: UserRole[]
  setRoles: Dispatch<SetStateAction<UserRole[]>>
}

const MemberRolesInput = ({
  setActiveRole,
  activeRole,
  roles,
  setRoles,
}: MemberRolesInputPropTypes) => {
  function selectActiveRole(value: string) {
    let newRoleArr = [...roles]
    newRoleArr.forEach((role) => {
      if (role.value === value) {
        role.active = true
        setActiveRole(role)
      } else {
        role.active = false
      }
    })
    setRoles(newRoleArr)
  }
  useEffect(() => {
    if (activeRole) selectActiveRole(activeRole)
  }, [activeRole])

  return (
    <div className="mt-6 flex gap-3">
      {roles.map((role) => (
        <div
          onClick={() => selectActiveRole(role.value)}
          key={role.value}
          className={cn(
            "cursor-pointer rounded-xl px-5 py-3",
            role.active
              ? "border-[1.5px] border-secondary bg-secondary-lighter"
              : "bg-accent-foreground"
          )}
        >
          <Typography
            className={cn(
              "text-sm capitalize",
              role.active
                ? "font-semibold text-secondary"
                : "font-medium text-primary-foreground"
            )}
          >
            {role.label}
          </Typography>
        </div>
      ))}
    </div>
  )
}

export default MemberRolesInput

type Role = {
  value: string
  label: string
  active: boolean
}
interface RolePillPropsType extends HTMLAttributes<HTMLDivElement> {
  itemRole: Role
}
export const RolePill = ({
  itemRole,
  className,
  ...props
}: RolePillPropsType) => (
  <div
    onClick={props.onClick ? props.onClick : () => null}
    key={itemRole.value}
    className={cn(
      "cursor-pointer rounded-xl px-5 py-3",
      itemRole.active
        ? "border-[1.5px] border-secondary bg-secondary-lighter"
        : "bg-accent-foreground",
      className
    )}
    {...props}
  >
    <Typography
      className={cn(
        "text-sm capitalize",
        itemRole.active
          ? "font-semibold text-secondary"
          : "font-medium text-primary-foreground"
      )}
    >
      {itemRole.label}
    </Typography>
  </div>
)
