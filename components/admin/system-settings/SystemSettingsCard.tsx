import { HTMLAttributes } from "react"
import { useRouter } from "next/router"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"

export type Item = {
  title: string
  description: string
  path?: string
  kind?: "switch" | "icon"
  onCheckedChange?: (e: boolean) => void
  checked?: boolean
}
interface SystemSettingsCard extends HTMLAttributes<HTMLDivElement> {
  items: Item[]
}
const SystemSettingsCard = ({
  className,
  items,
  ...props
}: SystemSettingsCard) => {
  const router = useRouter()
  return (
    <Card
      className={cn(
        "rounded-xl border border-input p-8 shadow-card-lighter",
        className
      )}
      {...props}
    >
      <CardContent className="p-0">
        {items.map((item, index) => (
          <div key={item.title}>
            <div
              onClick={() => {
                if (item.kind === "switch") {
                  return
                }
                router.push(item?.path as string)
              }}
              className="flex cursor-pointer items-center justify-between"
            >
              <div>
                <Typography className="text-base font-semibold">
                  {item?.title}
                </Typography>
                <Typography className="text-grey-alternate">
                  {item?.description}
                </Typography>
              </div>
              {item.kind === "switch" ? (
                <Switch
                  checked={item.checked}
                  onCheckedChange={item.onCheckedChange}
                  id="airplane-mode"
                />
              ) : (
                <Icons.chevronRight className="h-3 w-3 text-primary-alternate" />
              )}
            </div>
            {index !== items.length - 1 ? (
              <Separator className="my-8 bg-input" />
            ) : null}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

type SystemSettingsCardWithButtonItem = {
  title: string
  defaultAmount: string
  description?: string
  action: () => void
}

interface SystemSettingsCardWithButtonProps
  extends HTMLAttributes<HTMLDivElement> {
  item: SystemSettingsCardWithButtonItem
}

const SystemSettingsCardWithButton = ({
  className,
  item,
  ...props
}: SystemSettingsCardWithButtonProps) => {
  return (
    <Card
      className={cn(
        "rounded-xl border border-input p-6 shadow-card-lighter",
        className
      )}
      {...props}
    >
      <CardContent className="p-0">
        <div key={item.title}>
          <div className="flex cursor-pointer items-center justify-between">
            <div className="space-y-2">
              <Typography className="text-base font-semibold">
                {item?.title} -{" "}
                <span className="font-medium text-grey-alternate">
                  NGN {item.defaultAmount}
                </span>
              </Typography>
              <Typography className="text-grey-alternate">
                {item?.description}
              </Typography>
            </div>
            <Button onClick={item.action} variant="secondary" rounded="lg">
              Manage
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export { SystemSettingsCard, SystemSettingsCardWithButton }
