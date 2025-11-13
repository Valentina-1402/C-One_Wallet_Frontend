import Tabs from "@/components/partials/Tabs"

interface PropTypes {
  children: React.ReactNode
}
export default function WalletActivityLayout({ children }: PropTypes) {
  const tabs = [
    {
      name: "Report Summary",
      href: `/dashboard/wallet-activity/report-summary`,
      current: true,
    },
    {
      name: "Wallet Activity Log",
      href: `/dashboard/wallet-activity/log`,
      current: false,
    },
    {
      name: "Report Summary List",
      href: `/dashboard/wallet-activity/summary-list`,
      current: false,
    },
  ]

  return (
    <>
      <Tabs tabs={tabs} />
      <section className="mt-6">{children}</section>
    </>
  )
}
