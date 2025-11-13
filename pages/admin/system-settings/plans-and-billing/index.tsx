import { SystemSettingsCard } from "@/components/admin/system-settings/SystemSettingsCard"
import SystemSettingsLayout from "@/components/layouts/SystemSettingsLayout"

export default function PlansAndBillingPage() {
  const items = [
    {
      title: "Wallet Charges & Payments",
      description: "Manage wallet charges and payment across organizations",
      path: "/admin/system-settings/plans-and-billing/wallet-charges-and-payments",
    },
  ]
  return (
    <SystemSettingsLayout>
      <section className="my-12">
        <SystemSettingsCard items={items} />
      </section>
    </SystemSettingsLayout>
  )
}
