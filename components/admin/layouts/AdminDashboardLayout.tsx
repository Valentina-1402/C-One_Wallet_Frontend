import Sidebar from "../partials/sidebar/Sidebar"

interface AdminDashboardLayoutProps {
  children: React.ReactNode
}
export default function AdminDashboardLayout({
  children,
}: AdminDashboardLayoutProps) {
  return (
    <>
      <Sidebar>{children}</Sidebar>
    </>
  )
}
