import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function walletHandler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { query } = req
  const { id } = query
  const wallet = {
    id,
    accountName: faker.person.fullName(),
    customer: {
      name: faker.person.fullName(),
      tier: faker.number.int({ min: 0, max: 3 }),
    },
    associatedOrganization: faker.company.name(),
    currency: "NGN",
    walletProviders: [
      {
        providerBankName: "Sterling Bank",
        providerAccountNumber: faker.finance.accountNumber(10),
      },
    ],
    balance: faker.finance.amount(),
    status: faker.helpers.arrayElement(["active", "blocked"]),
  }

  return res.status(200).json(wallet)
}
