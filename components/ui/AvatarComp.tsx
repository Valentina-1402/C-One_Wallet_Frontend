import React from "react"
import Avatar from "react-avatar"

import { Skeleton } from "./skeleton"

type AvatarProps = {
  round?: boolean | string
  src?: string
  size?: string
  name?: string
  loading?: boolean
  className?: string
  color?: string
  textSizeRatio?: number
  maxInitials?: number
  fgColor?: string
}

export const AvatarComp: React.FC<AvatarProps> = ({
  src,
  name,
  size,
  loading,
  round = true,
  className,
  color,
  textSizeRatio,
  maxInitials,
  fgColor,
}) => {
  const dynamicSize = () => {
    switch (size) {
      case "sm":
        return "38"
      case "mmd":
        return "48"
      case "md":
        return "72"
      case "lg":
        return "104"
      default:
        return size
    }
  }
  return (
    <>
      {loading ? (
        <Skeleton className="h-12 w-12 rounded-full" />
      ) : (
        <Avatar
          color={color}
          className={`text-lg font-semibold ${className}`}
          src={src}
          name={name}
          size={dynamicSize()}
          round={round}
          textSizeRatio={textSizeRatio}
          maxInitials={maxInitials}
          fgColor={fgColor}
        />
      )}
    </>
  )
}
