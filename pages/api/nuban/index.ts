import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const nuban = [...new Array(10)].map((_, index) => ({
    id: index,
    accountNumber: faker.finance.accountNumber(10),
    bankName: "Guaranty Trust Bank",
    bankCode: "*737#",
    createdAt: faker.date.recent(),
    associatedWallet: {
      type: "Payed App",
      id: index,
      customer: { name: faker.person.fullName() },
    },
    status: faker.helpers.arrayElement(["permanent", "temporary"]),
  }))
  return res.status(200).json(nuban)
}
