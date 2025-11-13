import { SelectIcon } from "@radix-ui/react-select"

import { Card, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Typography } from "@/components/Typography"
import { Icons } from "@/components/icons"

const WalletChartCard = () => {
  return (
    <Card>
      <CardContent className="px-0 pt-9">
        <div className="flex items-center justify-between px-6">
          <div>
            <Typography className="text-sm">
              Available Balance Accross all Wallets
            </Typography>
            <Typography variant="h2" className="font-medium tracking-[-0.25px]">
              N78,000,898.000
            </Typography>
          </div>
          <Select defaultValue="30">
            <SelectTrigger className="w-[190px] bg-white font-semibold text-primary-foreground">
              <SelectIcon className="mr-2">
                <Icons.calendar className="h-4 w-4" />
              </SelectIcon>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="w-[170px] bg-primary-white">
              <SelectItem value="30" id="30">
                Last 30 days
              </SelectItem>
              <SelectItem value="90" id="90">
                Last 90 days
              </SelectItem>
              <SelectItem value="365" id="365">
                Last 365 days
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}

export { WalletChartCard }
