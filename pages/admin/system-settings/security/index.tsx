import SystemSettingsLayout from "@/components/layouts/SystemSettingsLayout"
import Security from "@/components/profile-settings/Security"

export default function SecurityPage() {
  return (
    <SystemSettingsLayout>
      <section className="my-12">
        <Security />
      </section>
    </SystemSettingsLayout>
  )
}
