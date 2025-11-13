import { Button } from "@/components/ui/button"
import { Typography } from "@/components/Typography"
import { WalletChartCard } from "@/components/admin/wallet/WalletChartCard"
import { WalletOverviewCard } from "@/components/admin/wallet/WalletOverviewCard"
import SystemSettingsLayout from "@/components/layouts/SystemSettingsLayout"

export default function RevenueReport() {
  return (
    <SystemSettingsLayout>
      <section className="my-10">
        <div className="flex items-center justify-between">
          <Typography variant="h3">Revenue Report</Typography>
          <Button className="text-sm" variant="secondary" rounded="lg">
            Export Report as Excel
          </Button>
        </div>
      </section>
      <section>
        <div className="grid grid-cols-2 gap-4">
          <WalletOverviewCard />
          <WalletChartCard />
        </div>
      </section>
    </SystemSettingsLayout>
  )
}
