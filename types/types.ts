export interface IconTypes {
  fill?: string
  size?: string
  bgFill?: string
  className?: string
  onClick?: () => void
}

export interface LoginTypes {
  email: string
  password: string
}

export interface VerifySignInTypes {
  otpCode: string
  id: string
  userIdentifier: string
}
export interface LoginResponseTypes {
  accessToken: string
  email: string
  twoFaEnabled: boolean
  userId: string
  type: "super_admin" | "admin" | "user"
}

export interface SendResetOtpPayloadTypes {
  emailAddress: string
}

export interface ResetPasswordPayloadTypes {
  emailAddress?: string
  newPassword: string
  otpIdentifier?: string
}

export interface RegisterPayloadTypes {
  emailAddress: string
  firstName: string
  lastName: string
  password: string
}

export interface AuthHeaderPropTypes {
  kind?: "login" | "register" | "reset-password" | "dashboard" | "accept-invite"
  step?: string
  header?: React.ReactNode
}

export interface RegisterUserTypes {
  accessToken: string
  createdAt: string
  updatedAt: string
  isActive: boolean
  type: string
  twoFaEnabled: boolean
  twoFaVerified: boolean
  id: string
  emailAddress: string
  deletedAt: null
  firstName: null
  middleName: null
  lastName: null
  phoneNumber: null
  twoFaAscii: null
  twoFaAuthUrl: null
  twoFaBase32: null
  twoFaHex: null
  otpId: string
}

export interface ValidationErrorsTypes {
  description: string
}

export interface ErrorTypes {
  validationErrors: ValidationErrorsTypes[]
  message: string
}

export interface VerifyOrganizationDirector {
  firstName: string
  lastName: string
  bvn: string
  nin: string
  validIdUrl: FileProp
}

export type FileProp = {
  name: string
  url: string
  size: number
}
export interface VerifyOrganizationDataTypes {
  street?: string
  lgaName?: string
  stateName?: string
  phone?: string
  emailAddress?: string
  natureOfBusiness?: string
  listOfDirectors?: VerifyOrganizationDirector[]
  city?: string
  organizationType?: string
  cacNumber?: string
  tin?: string
  cacDocument?: FileProp
  memart?: FileProp
}

export interface Setup2FaTypes {
  base32: string
  otpAuthUrl: string
  backupCode: string[]
}

export interface Validate2faTypes {
  twoFaValidation: boolean
}

export interface VerifyPasswordTypes {
  password: string
}

export interface CreateOrganizationPayloadTypes {
  name: string
  size: string
  website: string
}

export interface IncorporationResponse {
  id: string
  organizationId: string
  registrationNumber: string
  verifiedAt: string
}

export interface CreateOrganizationResponse {
  id: string
  name: string
  size: string
  website: string
}

export interface GetSignedUrlPayload {
  name: string
  type: string
}

export interface GeneralModalPropTypes {
  close: () => void
}

interface Phone {
  phoneCountryCode: string
  phoneNumber: string
}

export interface CreateCustomerPayload {
  firstName: string
  lastName: string
  email?: string
  phone: Phone
  bvnNumber?: string
  businessToken?: string
  phoneNumber?: string
  nin?: string
}

export interface GetOrganizationPayload {
  organizationId: string
}

export interface OrganizationTypes {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  name: string
  isVerified: boolean
  email: null
  phoneNumber: null
  address1: null
  address2: null
  buildingNumber: null
  ownerId: string
  city: null
  state: null
  country: null
  verifiedAt: null
  verifiedBy: null
  size: string
  website: string
  type: null
  deleted_at: null
  incorporation: null
  directors: any[]
  verificationStatus:
    | "pending"
    | "awaiting"
    | "under review"
    | "approved"
    | "rejected"
  current?: boolean
  wallet: OrganizationWallet
}

export interface OrganizationWallet {
  internalAccountId: string
  accountName: string
  currency: string
  ledgerAccountNumber: string
  balance: string
  walletId: string
  ownerId: string
  walletProviders: WalletProvider[]
  createdAt: string
  status: string
}

export type ImageType = {
  base64fille: string
  fileType: string
}
export interface Incorporation {
  registrationNumber?: string
  certificateOfIncorporation?: string
  memorandumOfAssociation: string
  cacRegistrationForm: string
  taxNumber?: string
  registrationType?: string
  ownershipStructure?: string
  legalName?: string
}

export type IdentityEnum =
  | "vnin"
  | "bvn"
  | "passport"
  | "drivers-license"
  | "nin"
export interface ShareHolder {
  firstName: string
  lastName: string
  email?: string
  phoneNumber?: string
  dob?: string
  address?: string
  buildingNumber?: string
  city?: string
  state?: string
  country?: string
  nationality?: string
  identity: {
    type?: string
    idFile: string
    utilityBillFile: string
    idNumber: string
  }
  nin?: string
  bvn?: string
  percentageOwned?: number
}

// export interface VerifyOrganizationPayload {
//   type: string
//   phoneNumber?: string
//   postalCode: string
//   address1: string
//   address2: string
//   email?: string
//   city: string
//   state?: string
//   country: string
//   incorporation: Incorporation
//   director: ShareHolder
//   owner: ShareHolder
//   tin: string
// }

export interface VerifyOrganizationPayload {
  organizationId: string
  address: VerifyOrganizationAddress
  rcNumber: string
  businessType: string
  businessInfo: BusinessInfo
}

export interface VerifyOrganizationAddress {
  street: string
  lgaName: string
  stateName: string
  city: string
  phone: string
}

export interface BusinessInfo {
  businessName: string
  emailAddress: string
  socialMediaHandles: SocialMediaHandle[]
  registeredAddress: string
  businessAddress: string
  taxIdNumber: string
  natureOfBusiness: string
  cacDocumentUrl: string
  memorandomAndArticlesOfAssociationUrls: string[]
  listOfDirectors: ListOfDirector[]
}

export interface ListOfDirector {
  fullName: string
  bvn: string
  nin: string
  validIdUrl: string
}

export interface SocialMediaHandle {}

// export interface VerifyOrganizationPayloadTypes {
//   data: VerifyOrganizationPayload
//   organizationId: string
// }

export interface EditOrganizationPayloadTypes {
  data: CreateOrganizationPayloadTypes
  organizationId: string
}

export type FileToUpload = {
  [key: string]: File
}

export interface Address {
  street: string
  street2: string
  city: string
  state: string
  country: string
  postalCode: string
}

export interface CustomerKyc {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  customerId: string
  ownerId: string
  organizationId: string
  currentTier: string
  status: "pending" | "approved" | "rejected"
  reason: null
  isVerified: boolean
  verifiedBy: string
  verifiedOn: Date
  upgradeTo: string
  deleted_at: null
}
export interface kycMeta {
  address: Record<string, unknown>
  businessInfo: null
  bvn: string
  createdAt: string
  deletedAt: null
  deleted_at: null
  dob: string
  driverLicense: null
  firstName: string
  id: string
  internationalPassport: {
    passportNumber: string
  }
  kycLevel: string
  lastName: string
  nin: string
  organizationId: null
  status: string
  type: string
  updatedAt: string
  upgradeInfo: {
    status: string
    kycLevel: string
  }
  userId: string
  voterCard: null
}

export interface Customer {
  id?: string
  firstName?: string
  lastName?: string
  email?: string
  phoneNumber?: string
  phone?: Phone
  dob?: string
  address?: Address
  bvnNumber?: string
  nin?: string
  photo?: string
  identity?: Identity
  verifiedAt?: null
  userId?: string
  tier?: string
  address1?: string
  placeOfBirth?: string
  country?: string
  gender?: string
  blacklisted?: string
  associatedAccounts?: number
  kycs?: CustomerKyc[]
  kycMeta?: KYCMeta
}

export interface QueryPayload {
  sortField?: string
  sortOrder?: string
  filter?: string
  limit?: number
  page?: number
}

export interface QueryResponse {
  page?: number
  total?: number
  totalRecords?: number
}

export interface GenericQueryResponse<T> {
  data: T[]
  page?: number
  total?: number
  totalRecords?: number
}

export interface GetCustomers extends QueryResponse {
  data?: AdminCustomer[]
}

export interface TabItems {
  name: string
  href: string
  current: boolean
}
export interface TabsPropTypes {
  tabs: TabItems[]
}

export interface WalletTypes {
  wallets: Wallet[]
}

export interface Wallet {
  internalAccountId: string
  accountName: string
  status: string
  currency: string
  ledgerAccountNumber: string
  balance: string
  walletId: string
  ownerId: string
  createdAt: string
  walletProviders: WalletProvider[]
  customer: WalletCustomer
}

export interface WalletCustomer {
  name: string
  id: string
  organizationId: string
  tier: string
}
export interface WalletProvider {
  accountNumber: string
  provider: string
  providerAccountName: string
  providerBankCode: string
  providerBankName: string
  createdAt: string
}

export interface Banks {
  id: number
  cbn: string
  code: string
  name: string
  is_active: boolean
  supports_readycash_ussd_funding: boolean
}

export interface CreateWalletResponse {
  accountNumber: string
  ledgerAccountNumber: string
  walletId: string
}

export interface UserType {
  id: string
  firstName: string
  lastName: string
  emailAddress: string
  phoneNumber: string
  lastLogin: string
}

export interface AuditTrail {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: string
  userId: string
  organizationId: string
  action: string
  timestamp: string
  deleted_at: string
  user: UserType
}

type MemberRole =
  | "owner"
  | "admin"
  | "customer_support"
  | "accountant"
  | "accountant"

export interface OrganizationMember {
  id: string
  organizationId: string
  userId: string
  memberRole: MemberRole
  createdAt: string
  updatedAt: string
  status: string
  firstName?: string
  lastName?: string
  user: User
  email: string
}

export interface OrganizationMembers {
  data?: OrganizationMember[]
}
export interface Activity {
  apiCalls: {
    method: string
    timestamp: string
    createdAt: string
    url: string
  }[]
  totalApiCalls: number
  wallets: number
  activities: []
}

export type UpgradeAccountTierIDType = "NIN" | "BVN" | "LICENSE" | "PASSPORT"
export interface UpgradeAccountTierPayload {
  idType: UpgradeAccountTierIDType
  idNumber: string
  address?: UpgradeAccountTierAddress
  customerId: string
}

export interface UpgradeAccountTierAddress {
  street?: string
  stateName?: string
  city?: string
  phone?: string
}

export interface VerifyKycInputs {
  firstName?: string
  lastName?: string
  email?: string
  phone?: Phone
  businessToken?: string
  phoneNumber?: string
  nin?: string
  tier?: string
  dob?: string
  placeOfBirth?: string
  address?: {
    street?: string
    street2?: string
    city?: string
    state?: string
    country?: string
    postalCode?: string
  }
  country?: string
  gender?: string
  photo?: string
  identity?: {
    type: string
    number?: string
    country?: string
    image?: string
    front: string
    back: string
  }
  bvnNumber?: string
  utilityBill?: string
  customerId?: string
}
export interface VerifyKycResponse {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  userId: string
  organizationId: string
  firstName: string
  lastName: string
  email: string
  tier: string
  dob: string
  bvnNumber: string
  photo: string
  verifiedAt: null
  utilityBill: null
  placeOfBirth: string
  country: string
  address1: string
  gender: string
  phoneNumber: null
  deleted_at: null
  phone: Phone
  address: null
  identity: Identity
}

export interface CreateWalletPayload {
  ownerId: string
  organizationId: string
  accountName: string
  currency?: string
}

export interface WalletTransactionTypes extends QueryResponse {
  data: Transaction[]
}

export interface Transaction {
  amount: number
  type: string
  memo: string
  createdAt: string
  id: string
  customerName: string
  fromAccount: Account
  paymentMethod: "bank_transfer" | "card" | "pos" | "wallet_to_wallet"
  toAccount: Account
  status: string
  externalAccountDetail: ExternalAccountDetail
}

export interface Account {
  id: string
  name: string
  accountNumber: string
}

export interface CurrentUser {
  email?: string
  twoFaEnabled?: boolean
  id?: string
  type?: string
  lastName?: null
  firstName?: null
  middleName?: null
  phoneNumber?: null
  isActive?: boolean
  twoFaVerified?: boolean
}

export interface FilterValue {
  value: string
  label: string
  checked: boolean
  inputValue?: string
  operator?: FilterOperator
}

export type FilterOperator =
  | "gt"
  | "lt"
  | "eq"
  | "gte"
  | "lte"
  | "iLike"
  | "like"
  | "in"

export type FilterType = "select" | "check" | "date" | "amount"

export interface FilterOption {
  id: number
  name: string
  field: string
  type: FilterType
  filterValues: FilterValue[]
  title?: string
  isActive: boolean
  operator?: FilterOperator
  dataType?: "array" | "string"
}
export interface SelectInputOption {
  value: string
  label: string
}

export interface AdminOrganizations {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  name: string
  isVerified: boolean
  email: null | string
  phoneNumber: null | string
  address1: null | string
  address2: null | string
  buildingNumber: null
  ownerId: string
  city: null | string
  state: null | string
  country: string | null
  verifiedAt: null | string
  verifiedBy: null | string
  size: string
  website: string
  type: Type | null
  verificationStatus: VerificationStatus
  deleted_at: null
  tin: string
  incorporation: Incorporation | null
  shareholders: AdminOrganizationsShareholder[]
  totalCustomers: number
  totalOrgMembers: number
  totalTransactions: number
  noDebitCardsOwned: number
  noOfWallets: number
  kycMeta: KYCMeta
}

export interface KYCMeta {
  id: string
  bvn: null
  dob: null
  nin: null
  type: string
  status: string
  userId: string
  address: KYCMetaAddress
  kycLevel: string
  lastName: null
  createdAt: string
  deletedAt: null
  firstName: null
  updatedAt: string
  voterCard: null
  deleted_at: null
  upgradeInfo: UpgradeInfo
  businessInfo: KYCMetaBusinessInfo
  driverLicense: null
  organizationId: string
  internationalPassport: null
}

export interface KYCMetaAddress {
  lgaName: string
  cityName: string
  rcNumber: string
  stateName: string
  streetName: string
  phoneNumber: null
  businessName: string
  businessType: string
}

export interface KYCMetaBusinessInfo {
  taxIdNumber: string
  businessName: string
  emailAddress: string
  cacDocumentUrl: string
  businessAddress: string
  listOfDirectors: ListOfDirector[]
  natureOfBusiness: string
  registeredAddress: string
  socialMediaHandles: string[]
  memorandomAndArticlesOfAssociationUrls: string[]
}
export interface UpgradeInfo {
  status: string
  kycLevel: string
}

export interface AdminOrganizationsShareholder {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  firstName: string
  lastName: string
  phoneNumber: null
  email: null
  organizationId: string
  dob: null
  address: null
  buildingNumber: null
  percentageOwned: null
  city: null
  state: null
  country: null
  nationality: null
  roles: string[]
  isVerified: boolean
  verifiedAt: null
  verifiedBy: null
  nin: null | string
  bvn: null | string
  deleted_at: null
  identity: Identity
}

export interface AdminOrganizationsResponse extends QueryResponse {
  data: AdminOrganizations[]
}

export interface Director {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  firstName: string
  lastName: string
  phoneNumber: string | null
  email: null | string
  organizationId: string
  dob: null | string
  address: string | null
  buildingNumber: string | null
  percentageOwned: null
  city: string | null
  state: string | null
  country: string | null
  nationality: string | null
  roles: string[]
  isVerified: boolean
  verifiedAt: null
  verifiedBy: null
  nin: null | string
  bvn: null | string
  deleted_at: null
  identity: Identity | null
}

export interface Identity {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  type?: string
  idNumber?: string
  shareholderId: string
  idUrl: string
  utilityBillUrl?: string
  isVerified: boolean
  verifiedAt: null
  verifiedBy: null
  deleted_at: null
  image: string
  front: string
  back: string
}

export enum Type {
  CooperativeSociety = "cooperative_society",
  FreeZone = "free_zone",
  NameRegistration = "name_registration",
  PublicIncorporatedCompany = "public_incorporated_company",
}

export type VerificationStatus =
  | "approved"
  | "awaiting"
  | "under review"
  | "rejected"
  | "pending"

export interface ResponseInterface<T> {
  data: T
  statusCode: number
  message: string
  success?: boolean
}

export interface AdminVerifyOrganizationPayload {
  id: string
  verify: boolean
}

export interface AdminVerifyOrganizationResponse {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  name: string
  isVerified: boolean
  email: null
  phoneNumber: null
  address1: string
  address2: string
  buildingNumber: null
  ownerId: string
  city: string
  state: null
  country: string
  verifiedAt: string
  verifiedBy: string
  size: string
  website: string
  type: string
  verificationStatus: string
  deleted_at: null
  incorporation: Incorporation
}
export interface OrganizationAPIKeyResponseInterface {
  liveKeys: Keys
  testKeys: Keys
  appId: string | null
  apiCalls: string
  lastUsedAt: string
}

export interface Keys {
  publicKey: string
  privateKey: string
}

export interface GenerateApiKeysPayload {
  organizationId: string
  type: "test" | "live"
}

export interface GenerateAPIKeysResponse {
  publicKey: string
  privateKey: string
}

export interface AdminCustomer {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  userId: string
  organizationId: string
  firstName: string
  lastName: string
  email: string
  tier: string
  dob: string
  bvnNumber: string
  nin: string
  photo: string
  verifiedAt: null
  utilityBill: string
  placeOfBirth: null
  country: null
  address1: null
  gender: null
  phoneNumber: string
  deleted_at: null
  phone: Phone
  address: Address
  identity: null
  isVerified: boolean
  organization: Organization
  blacklisted: boolean
}

export interface GetFileURLResponseInterface {
  url: string
}

export type CardStatus =
  | "UNLINKED_CARD_STATUS"
  | "BLOCKED_CARD_STATUS"
  | "ACTIVE_CARD_STATUS"
  | "CANCELLED_CARD_STATUS"

export interface GetCardsInterface {
  id: string
  pan: string
  expiryMonth: number
  expiryYear: number
  serialNumber: string
  customerId: string
  walletId: null
  status: CardStatus
}

export interface GetCardsResponse extends QueryResponse {
  data: GetCardsInterface[]
}

export interface Delivery {
  id: string
  name: string
  address: string
  state: string
  phoneNumber: string
  whatsappPhoneNumber: string
  earliestDeliveryDate: string
  actualDeliveryDate: string
}

export type CardRequestStatus = "pending" | "paid"
export interface GetCardRequestsInterface {
  id: string
  cardOwnerId: string
  requesterId: string
  type: string
  status: CardRequestStatus
  totalAmountDue: string
  distributionType: string
  delivery: Delivery
}

export interface GetCardsRequestsResponse extends QueryResponse {
  data: GetCardRequestsInterface[]
}

export interface BlockCardResponse {
  id: string
  pan: string
  expiryMonth: number
  expiryYear: number
  serialNumber: string
  customerId: string
  walletId: null
  status: CardStatus
}

export type FetchDataOptions = {
  pageIndex: number
  pageSize: number
}

export interface Organization {
  id: string
  name: string
  email: null
  phoneNumber: null
  address1: string
  website: string
  createdAt: string
  updatedAt: string
  incorporation: Incorporation
}

export interface AdminGetCustomers {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  userId: string
  organizationId: string
  firstName: string
  lastName: string
  email: string
  tier: string
  dob: string
  bvnNumber: null | string
  photo: null | string
  verifiedAt: null
  utilityBill: null
  placeOfBirth: null | string
  country: null | string
  address1: null | string
  gender: null | string
  phoneNumber: string
  deleted_at: null
  phone: Phone
  address: Address | null
  identity: null
  organization: Organization
  blacklisted: boolean
}

export interface AdminGetCustomersResponse extends QueryResponse {
  data: AdminGetCustomers[]
}

export interface User {
  firstName: string
  lastName: string
  emailAddress: string
  phoneNumber: null
  id: string
  twoFaEnabled: boolean
  lastLogin: string
}

export interface AdminGetOrganizationMembers {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  userId: string
  organizationId: string
  memberRole: string
  status: string
  firstName: string
  lastName: string
  email: string
  dateSent: string
  deleted_at: null
  user: User
}

export interface AdminGetOrganizationMembersResponse extends QueryResponse {
  data: AdminGetOrganizationMembers[]
}

export interface GetAdminWalletCustomer {
  id: string
  name: string
  tier: string
  organizationId: string
}
export interface GetAdminWallet {
  internalAccountId: string
  accountName: string
  currency: string
  ledgerAccountNumber: string
  balance: string
  walletId: string
  ownerId: string
  walletProviders: WalletProvider[]
  createdAt: string
  status: "active" | string
  customer?: GetAdminWalletCustomer
  organization?: GetAdminWalletOrganization
}

export interface GetAdminWalletOrganization {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  name: string
  isVerified: boolean
  email: null
  phoneNumber: null
  address1: string
  address2: string
  buildingNumber: null
  ownerId: string
  city: string
  state: null
  country: string
  verifiedAt: string
  verifiedBy: string
  size: string
  website: string
  type: string
  verificationStatus: string
  deleted_at: null
  incorporation: Incorporation
}

export interface GetAdminWalletResponse extends QueryResponse {
  data: GetAdminWallet[]
}

export type ExternalAccountDetail = {
  accountName: string
  accountNumber: string
  bankCode: string
  bankName: string
}

export interface AdminWalletTransaction {
  id: string
  amount: number
  type: string
  memo: string
  createdAt: string
  paymentMethod: "bank_transfer" | "card" | "pos" | "wallet_to_wallet"
  status: "pending" | "failed" | "successful"
  toAccount?: Account
  fromAccount: Account
  customerName: string
  externalRef: null
  organizationId: string
  sessionId: string
  yourTnxRef: string
  externalAccountDetail: ExternalAccountDetail
}
export interface AdminTransaction {
  id: string
  amount: number
  type: Type
  memo: null | string
  createdAt: string
  paymentMethod: "bank_transfer" | "card" | "pos"
  status: "pending" | "failed" | "successful"
  fromAccount?: Account
  customerName: string
  externalRef: null | string
  organizationId: null | string
  toAccount?: Account
}

export interface GetAdminTransactionsResponse extends QueryResponse {
  data: AdminWalletTransaction[]
}

export interface GetAdminUsersResponse {
  id: string
  firstName: null | string
  lastName: null | string
  emailAddress: string
  createdAt: string
  updatedAt: string
  isActive: boolean
  type: "user" | "admin" | "super_admin"
  twoFaEnabled: boolean
  twoFaVerified: boolean
}

export interface GetKycVerification {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  customerId: string
  ownerId: string
  organizationId: string
  currentTier: string
  status: "pending" | "approved" | "rejected"
  reason: null
  isVerified: boolean
  verifiedBy: null
  verifiedOn: null
  upgradeTo: string
  deleted_at: null
  customer: GetKycVerificationCustomer
  organization: GetKycVerificationOrganization
  wallet: null
  identity: Identity
}

export interface GetKycVerificationCustomer {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  userId: string
  organizationId: string
  firstName: string
  lastName: string
  email: string
  tier: string
  dob: string
  bvnNumber: string
  photo: string
  verifiedAt: null
  utilityBill: null
  placeOfBirth: string
  country: string
  address1: string
  gender: string
  phoneNumber: string
  blacklisted: boolean
  deleted_at: null
  phone: Phone
  address: null
  identity: Identity
}
export interface GetKycVerificationOrganization {
  id: string
  name: string
  email: null
  phoneNumber: null
  address1: string
  website: string
  createdAt: string
  updatedAt: string
  incorporation: GetKycVerificationIncorporation
}

export interface GetKycVerificationIncorporation {
  isVerified: boolean
  registrationNumber: string
  verifiedAt: string
  certificateOfIncorporation: string
  memorandumOfAssociation: string
  cacRegistrationForm: string
}

export interface StoreFormProgressResponse {
  createdAt: string
  updatedAt: string
  id: string
  userId: string
  organizationId: string
  formName: "kyc_verification"
  progress: string
  data: string
  media: string
  deletedAt: null
}

export interface GetFormProgressResponse {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  userId: string
  organizationId: string
  formName: "kyc_verification"
  progress: string
  data: string
  media: string
  deleted_at: null
}

export interface AdminUpdateOrganizationMemberRoleResponse {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  userId: string
  organizationId: string
  memberRole: string
  status: string
  firstName: string
  lastName: string
  email: string
  dateSent: string
  deleted_at: null
  user: User
}

export interface GetOrganizationSummary {
  organizationsCount: number
  customersCount: number
  orgMembersCount: number
  transactionsCount: number
  walletCount: number
}
export interface NotifyProps {
  title:
    | string
    | (string &
        React.ReactElement<
          unknown,
          string | React.JSXElementConstructor<unknown>
        >)
    | (string & Iterable<React.ReactNode>)
    | (string & React.ReactPortal)
    | undefined
  action?: {
    label: string
    onClick: () => void
  }
}

export interface NotifyVariant {
  error: (title: NotifyProps["title"], action?: NotifyProps["action"]) => void
  success: (title: NotifyProps["title"], action?: NotifyProps["action"]) => void
}

export interface CreateResponse<T> {
  data: T
  statusCode: number
  status: string
  message: string
}

export interface GetWalletBalanceAggregate {
  balance: number
}
