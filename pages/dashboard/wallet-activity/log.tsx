import DashboardLayout from "@/components/layouts/DashboardLayout"
import WalletActivityLayout from "@/components/layouts/WalletActivityLayout"
import { PageHeader } from "@/components/utility/PageHeaderContent"
import WalletActivityLogComp from "@/components/wallet-activity/Log"

export default function WalletActivityLog() {
  return (
    <DashboardLayout header={<PageHeader title="Wallet Activity" />}>
      <WalletActivityLayout>
        <WalletActivityLogComp />
      </WalletActivityLayout>
    </DashboardLayout>
  )
}
