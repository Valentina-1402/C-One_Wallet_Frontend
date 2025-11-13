import { HTMLAttributes, useState } from "react"
import { WalletTier } from "@/api/admin/system-settings/get-wallet-tiers"

import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"

import AddWalletTier from "../modals/AddWalletTier"
import DeleteWalletTier from "../modals/DeleteWalletTier"

interface WalletTierCardProps extends HTMLAttributes<HTMLDivElement> {
  items: WalletTier[]
}
const WalletTierCard = ({
  className,
  items,
  ...props
}: WalletTierCardProps) => {
  const [isAddWalletTierOpen, setIsAddWalletTierOpen] = useState(false)
  const [isDeleteWalletTierOpen, setIsDeleteWalletTierOpen] = useState(false)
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
          <div key={item.id}>
            <div className="flex cursor-pointer items-center justify-between">
              <div>
                <Typography className="text-base font-semibold">
                  Tier {item?.tier}
                </Typography>
                <Typography className="text-grey-alternate">
                  {item?.description}
                </Typography>
              </div>
              <div className="flex items-center gap-8">
                <Icons.penToSquare
                  onClick={() => setIsAddWalletTierOpen(true)}
                  className="h-4 w-4 text-primary-alternate"
                />
                <Icons.trash
                  onClick={() => setIsDeleteWalletTierOpen(true)}
                  className="h-4 w-4 text-red"
                />
              </div>
            </div>
            {index !== items.length - 1 ? (
              <Separator className="my-8 bg-input" />
            ) : null}
          </div>
        ))}
      </CardContent>
      <Dialog open={isAddWalletTierOpen} onOpenChange={setIsAddWalletTierOpen}>
        <AddWalletTier close={() => setIsAddWalletTierOpen(false)} />
      </Dialog>
      <Dialog
        open={isDeleteWalletTierOpen}
        onOpenChange={setIsDeleteWalletTierOpen}
      >
        <DeleteWalletTier close={() => setIsDeleteWalletTierOpen(false)} />
      </Dialog>
    </Card>
  )
}

export { WalletTierCard }
