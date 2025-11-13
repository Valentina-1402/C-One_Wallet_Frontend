import { useState } from "react"

import { FilterOption } from "@/types/types"

export const useFilterOptions = () => {
  const [walletFilterOptions, setWalletFilterOptions] = useState<
    FilterOption[]
  >([
    {
      id: 1,
      name: "Status",
      field: "status",
      operator: "eq",
      type: "check",
      filterValues: [
        { value: "active", label: "Active", checked: false },
        { value: "blocked", label: "Blocked", checked: false },
      ],
      title: "Select Status",
      isActive: false,
    },
  ])

  const [adminUserFilterOptions, setAdminUserFilterOptions] = useState<
    FilterOption[]
  >([
    {
      id: 1,
      name: "Role",
      field: "type",
      operator: "eq",
      type: "check",
      filterValues: [
        { value: "user", label: "User", checked: false },
        { value: "admin", label: "Admin", checked: false },
        { value: "super_admin", label: "Super Admin", checked: false },
      ],
      title: "Select Status",
      isActive: false,
    },
    {
      id: 2,
      name: "Status",
      field: "isActive",
      operator: "eq",
      type: "check",
      filterValues: [
        { value: "true", label: "Active", checked: false },
        { value: "false", label: "Inactive", checked: false },
      ],
      title: "Select Status",
      isActive: false,
    },
  ])

  const [transactionFilterOptions, setTransactionFilterOptions] = useState<
    FilterOption[]
  >([
    {
      id: 1,
      name: "Status",
      field: "status",
      type: "check",
      operator: "eq",
      filterValues: [
        { value: "successful", label: "Successful", checked: false },
        { value: "failed", label: "Failed", checked: false },
        { value: "pending", label: "Pending", checked: false },
      ],
      title: "Select Transaction Status",
      isActive: false,
    },
    {
      id: 2,
      name: "Payment Method",
      field: "paymentMethod",
      type: "check",
      operator: "eq",
      filterValues: [
        { value: "bank_transfer", label: "Bank Transfer", checked: false },
        { value: "card", label: "Card", checked: false },
      ],
      title: "Select Payment Method",
      isActive: false,
    },
    {
      id: 3,
      name: "Date",
      field: "createdAt",
      type: "date",
      filterValues: [{ value: "", label: "", checked: false }],
      isActive: false,
    },
    {
      id: 4,
      name: "Amount",
      field: "amount",
      type: "amount",
      operator: "gt",
      filterValues: [{ value: "", label: "", checked: false }],
      isActive: false,
    },
  ])

  const [auditTrailsFilterOptions, setAuditTrailsFilterOptions] = useState<
    FilterOption[]
  >([
    {
      id: 1,
      name: "Action",
      field: "action",
      operator: "eq",
      type: "check",
      filterValues: [
        {
          value: "customer created",
          label: "customer created",
          checked: false,
        },
        {
          value: "user created wallet",
          label: "user created wallet",
          checked: false,
        },
        {
          value: "organization information updated",
          label: "organization information updated",
          checked: false,
        },
        {
          value: "organization verification initiated",
          label: "organization verification initiated",
          checked: false,
        },
        {
          value: "organization created",
          label: "organization created",
          checked: false,
        },
      ],
      title: "Select Action",
      isActive: false,
    },
  ])

  const [organizationFilterOptions, setOrganizationFilterOptions] = useState<
    FilterOption[]
  >([
    {
      id: 1,
      name: "KYC status",
      field: "verificationStatus",
      operator: "eq",
      type: "check",
      filterValues: [
        { value: "approved", label: "Verified", checked: false },
        { value: "awaiting", label: "Unverified", checked: false },
        { value: "under review", label: "Pending", checked: false },
        { value: "rejected", label: "Rejected", checked: false },
      ],
      title: "Select KYC Status",
      isActive: false,
    },
  ])

  const [kycVericationFilterOptions, setKycVericationFilterOptions] = useState<
    FilterOption[]
  >([
    {
      id: 1,
      name: "Current Tier",
      field: "currentTier",
      operator: "eq",
      type: "check",
      filterValues: [
        { value: "1", label: "Tier 1", checked: false },
        { value: "2", label: "Tier 2", checked: false },
        { value: "3", label: "Tier 3", checked: false },
      ],
      title: "Select Current Tier",
      isActive: false,
    },
    {
      id: 2,
      name: "Upgrade To",
      field: "upgradeTo",
      operator: "eq",
      type: "check",
      filterValues: [
        { value: "1", label: "Tier 1", checked: false },
        { value: "2", label: "Tier 2", checked: false },
        { value: "3", label: "Tier 3", checked: false },
      ],
      title: "Select Upgrade To",
      isActive: false,
    },
    {
      id: 3,
      name: "Status",
      field: "status",
      type: "check",
      operator: "eq",
      filterValues: [
        { value: "approved", label: "Approved", checked: false },
        { value: "rejected", label: "Rejected", checked: false },
        { value: "pending", label: "Pending", checked: false },
      ],
      title: "Select Status",
      isActive: false,
    },
    {
      id: 4,
      name: "KYC status",
      field: "currentTier",
      operator: "in",
      type: "check",
      dataType: "array",
      filterValues: [
        { value: "1,2,3", label: "Verified", checked: false },
        { value: "0", label: "Unverified", checked: false },
      ],
      title: "Select KYC Status",
      isActive: false,
    },
  ])

  const [customerFilterOptions, setCustomerFilterOptions] = useState<
    FilterOption[]
  >([
    {
      id: 1,
      name: "KYC status",
      field: "tier",
      operator: "in",
      type: "check",
      dataType: "array",
      filterValues: [
        { value: "1,2,3", label: "Verified", checked: false },
        { value: "0", label: "Unverified", checked: false },
      ],
      title: "Select KYC Status",
      isActive: false,
    },
    {
      id: 2,
      name: "Gender",
      field: "gender",
      operator: "eq",
      type: "check",
      filterValues: [
        { value: "male", label: "Male", checked: false },
        { value: "female", label: "Female", checked: false },
      ],
      title: "Select Gender",
      isActive: false,
    },
  ])
  const [cardFilterOptions, setCardFilterOptions] = useState<FilterOption[]>([
    {
      id: 1,
      name: "Status",
      field: "status",
      operator: "eq",
      type: "check",
      filterValues: [
        { value: "UNLINKED_CARD_STATUS", label: "Unassigned", checked: false },
        { value: "CANCELLED_CARD_STATUS", label: "Blocked", checked: false },
        { value: "BLOCKED_CARD_STATUS", label: "Frozen", checked: false },
        { value: "ACTIVE_CARD_STATUS", label: "Active", checked: false },
      ],
      title: "Select Status",
      isActive: false,
    },
  ])
  const [cardRequestFilterOptions, setCardRequestFilterOptions] = useState<
    FilterOption[]
  >([
    {
      id: 1,
      name: "Status",
      field: "status",
      operator: "eq",
      type: "check",
      filterValues: [
        { value: "pending", label: "Pending", checked: false },
        { value: "paid", label: "Paid", checked: false },
      ],
      title: "Select Status",
      isActive: false,
    },
    {
      id: 2,
      name: "Distribution Type",
      field: "distributionType",
      operator: "eq",
      type: "check",
      filterValues: [
        { value: "delivery", label: "Delivery", checked: false },
        { value: "pickup", label: "Pickup", checked: false },
      ],
      title: "Select Distribution Type",
      isActive: false,
    },
    {
      id: 3,
      name: "Type",
      field: "type",
      operator: "eq",
      type: "check",
      filterValues: [
        {
          value: "new_card_request",
          label: "New card request",
          checked: false,
        },
        {
          value: "renewel_card_request",
          label: "Renewal card request",
          checked: false,
        },
      ],
      title: "Select Distribution Type",
      isActive: false,
    },
  ])

  return {
    walletFilterOptions,
    setWalletFilterOptions,
    transactionFilterOptions,
    setTransactionFilterOptions,
    auditTrailsFilterOptions,
    setAuditTrailsFilterOptions,
    organizationFilterOptions,
    setOrganizationFilterOptions,
    customerFilterOptions,
    setCustomerFilterOptions,
    cardFilterOptions,
    setCardFilterOptions,
    cardRequestFilterOptions,
    setCardRequestFilterOptions,
    kycVericationFilterOptions,
    setKycVericationFilterOptions,
    adminUserFilterOptions,
    setAdminUserFilterOptions,
  }
}
