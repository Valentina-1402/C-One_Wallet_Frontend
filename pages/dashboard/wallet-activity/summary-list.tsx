import DashboardLayout from "@/components/layouts/DashboardLayout"
import WalletActivityLayout from "@/components/layouts/WalletActivityLayout"
import { PageHeader } from "@/components/utility/PageHeaderContent"
import SummaryListComp from "@/components/wallet-activity/SummaryList"

export default function SummaryList() {
  return (
    <DashboardLayout header={<PageHeader title="Wallet Activity" />}>
      <WalletActivityLayout>
        <SummaryListComp />
      </WalletActivityLayout>
    </DashboardLayout>
  )
}
