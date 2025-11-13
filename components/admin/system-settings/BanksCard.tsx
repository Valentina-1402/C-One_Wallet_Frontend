import { HTMLAttributes, useState } from "react"

import { Banks } from "@/types/types"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"

import AddBank from "../modals/AddBank"
import DeleteWalletTier from "../modals/DeleteWalletTier"

interface BanksCardProps extends HTMLAttributes<HTMLDivElement> {
  banks: Banks[]
}
const BanksCard = ({ className, banks, ...props }: BanksCardProps) => {
  const [isAddBankOpen, setIsAddBankOpen] = useState(false)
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
        {banks.map((bank, index) => (
          <div key={bank.id}>
            <div className="flex cursor-pointer items-center justify-between">
              <div>
                <Typography className="text-base font-semibold">
                  {bank?.name}
                </Typography>
                <Typography className="text-grey-alternate">
                  Bank Code: {bank?.code}
                </Typography>
              </div>
              <div className="flex items-center gap-8">
                <Icons.penToSquare
                  onClick={() => setIsAddBankOpen(true)}
                  className="h-4 w-4 text-primary-alternate"
                />
                <Icons.trash
                  onClick={() => setIsDeleteWalletTierOpen(true)}
                  className="h-4 w-4 text-red"
                />
              </div>
            </div>
            {index !== banks.length - 1 ? (
              <Separator className="my-4 bg-input" />
            ) : null}
          </div>
        ))}
      </CardContent>
      <Dialog open={isAddBankOpen} onOpenChange={setIsAddBankOpen}>
        <AddBank close={() => setIsAddBankOpen(false)} />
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

export { BanksCard }
