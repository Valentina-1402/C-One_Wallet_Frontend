import DashboardLayout from "@/components/layouts/DashboardLayout"
import WalletActivityLayout from "@/components/layouts/WalletActivityLayout"
import { PageHeader } from "@/components/utility/PageHeaderContent"
import ReportSummaryComp from "@/components/wallet-activity/ReportSummary"

export default function ReportSummary() {
  return (
    <DashboardLayout header={<PageHeader title="Wallet Activity" />}>
      <WalletActivityLayout>
        <ReportSummaryComp />
      </WalletActivityLayout>
    </DashboardLayout>
  )
}
