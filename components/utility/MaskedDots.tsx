import { LucideProps } from "lucide-react"

import { cn } from "@/lib/utils"

import { Icons } from "../icons"

const MaskedDots = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLInputElement>) => {
  return (
    <input
      disabled
      className={cn("bg-transparent text-2xl tracking-[-0.15em]", className)}
      type="password"
      {...props}
    />
  )
}

MaskedDots.displayName = "MaskedDots"

interface DotPropsType extends LucideProps {
  length?: number
}

const Dot = ({ className, length = 1, ...props }: DotPropsType) => (
  <span className="flex items-center gap-[1px]">
    {[...new Array(length)].map((_, index) => (
      <Icons.dot
        key={index}
        className={cn("h-2 w-2 text-primary-alternate", className)}
        {...props}
      />
    ))}
  </span>
)

export { MaskedDots, Dot }
