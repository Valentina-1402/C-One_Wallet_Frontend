import { Icons } from "@/components/icons"

const navigationItems = [
  {
    name: "Home",
    href: "/admin",
    icon: Icons.overview,
    current: true,
    category: "general",
  },
  {
    name: "Organizations",
    href: "/admin/organizations",
    icon: Icons.buildings,
    current: false,
    category: "general",
  },
  {
    name: "Customers",
    href: "/admin/customers",
    icon: Icons.usersBetweenLines,
    current: false,
    category: "general",
  },
  {
    name: "Wallets",
    href: "/admin/wallets",
    icon: Icons.wallet,
    current: false,
    category: "Execute Actions",
  },
  {
    name: "Transactions",
    href: "/admin/transactions",
    icon: Icons.transactions,
    current: false,
    category: "Execute Actions",
  },
  {
    name: "Debit Cards",
    href: "/admin/debit-cards",
    icon: Icons.creditCard,
    current: false,
    category: "Execute Actions",
  },
  // {
  //   name: "POS Terminals",
  //   href: "/admin/pos-terminals",
  //   icon: Icons.terminal,
  //   current: false,
  //   category: "Execute Actions",
  // },
  // {
  //   name: "Nuban",
  //   href: "/admin/nuban",
  //   icon: Icons.buildingColumns,
  //   current: false,
  //   category: "Execute Actions",
  // },
  // {
  //   name: "Bill Payment",
  //   href: "/admin/bill-payments",
  //   icon: Icons.receipt,
  //   current: false,
  //   category: "Execute Actions",
  // },
  {
    name: "KYC verification",
    href: "/admin/kyc-verification",
    icon: Icons.shieldHalved,
    current: false,
    category: "Execute Actions",
  },
  {
    name: "Users",
    href: "/admin/users",
    icon: Icons.wallets,
    current: false,
    category: "Settings & Configurations ",
  },
  // {
  //   name: "System Settings",
  //   href: "/admin/system-settings/organization",
  //   icon: Icons.gear,
  //   current: false,
  //   category: "Settings & Configurations ",
  // },
]

export default navigationItems
