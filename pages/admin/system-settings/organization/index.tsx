import { SystemSettingsCard } from "@/components/admin/system-settings/SystemSettingsCard"
import SystemSettingsLayout from "@/components/layouts/SystemSettingsLayout"

export default function OrganizationPage() {
  const items = [
    {
      title: "Admin Profile",
      description: "Edit and make changes to your admin profile",
      path: "/admin/system-settings/organization/admin-profile",
    },
    {
      title: "Organization Profile",
      description: "Use an authenticator app to generate one-time codes",
      path: "/admin/system-settings/organization/organization-profile",
    },
    {
      title: "Team",
      description: "Add, Edit and remove team members",
      path: "/admin/system-settings/organization/team",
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
