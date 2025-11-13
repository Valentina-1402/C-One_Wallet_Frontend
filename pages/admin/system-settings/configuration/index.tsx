import { useState } from "react"

import {
  Item,
  SystemSettingsCard,
} from "@/components/admin/system-settings/SystemSettingsCard"
import SystemSettingsLayout from "@/components/layouts/SystemSettingsLayout"

export default function Configuration() {
  const [isNipTransferChecked, setIsNipTransferChecked] = useState(true)
  const [isBillPaymentChecked, setIsBillPaymentChecked] = useState(true)
  const items: Item[] = [
    {
      title: "Wallet Tiers",
      description: "Manage wallet tiers across organization",
      path: "/admin/system-settings/configuration/wallet-tiers",
    },
    {
      title: "Banks",
      description: "Manage available banks in the system",
      path: "/admin/system-settings/configuration/banks",
    },
    {
      title: "Billers",
      description: "Manage available billers in the system",
      path: "/admin/system-settings/configuration/billers",
    },
    {
      title: "NIP Transfer",
      description: "Turn on or off NIP transfer across the system",
      kind: "switch",
      onCheckedChange: (val) => setIsNipTransferChecked(val),
      checked: isNipTransferChecked,
    },
    {
      title: "Bill Payment",
      description: "Turn on or off Bill Payment across the system",
      kind: "switch",
      onCheckedChange: (val) => setIsBillPaymentChecked(val),
      checked: isBillPaymentChecked,
    },
    {
      title: "System Wide Overdraft Rates & Status",
      description:
        "Configure system wide overdraft rates and status across all organization",
      path: "/admin/system-settings/configuration/bill-payment",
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
