import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

type Customer = {
  name: string
  tier: number
}

type WalletProvider = {
  providerBankName: string
}

type WalletType = {
  id: number
  accountName: string
  customer: Customer
  associatedOrganization: string
  walletProviders: WalletProvider[]
  balance: string
  currency: string
}

export default function handler(
  _req: NextApiRequest,
  res: NextApiResponse<WalletType[]>
) {
  const wallets = [...new Array(10)].map((_, index) => {
    return {
      id: index,
      accountName: faker.person.fullName(),
      customer: {
        name: faker.person.fullName(),
        tier: faker.number.int({ min: 0, max: 3 }),
      },
      associatedOrganization: faker.company.name(),
      currency: "NGN",
      walletProviders: [{ providerBankName: "Sterling Bank" }],
      balance: faker.finance.amount(),
      status: faker.helpers.arrayElement(["active", "blocked"]),
    }
  })
  return res.status(200).json(wallets)
}
