import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const transactions = [...new Array(10)].map((_, index) => ({
    id: index,
    createdAt: faker.date.recent(),
    customerName: faker.person.fullName(),
    amount: faker.finance.amount(),
    associatedWallet: {
      type: "Savings Account",
      id: index,
      customer: { name: faker.person.fullName() },
    },
    paymentMethdo: faker.helpers.arrayElement(["bank_transfer", "card", "pos"]),
    status: faker.helpers.arrayElement(["pending", "failed", "successful"]),
    disputeLogged: faker.datatype.boolean(0.3),
  }))
  return res.status(200).json(transactions)
}
