import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function transactionsHandler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { query } = req
  const { limit } = query
  const transactions = [...new Array(limit ? +limit : 10)].map((_, index) => ({
    id: index,
    createdAt: faker.date.recent(),
    customerName: faker.person.fullName(),
    amount: faker.finance.amount(),
    associatedWallet: { type: "Savings Account", id: index },
    paymentMethdo: faker.helpers.arrayElement(["bank_transfer", "card", "pos"]),
    status: faker.helpers.arrayElement(["pending", "failed", "successful"]),
  }))

  return res.status(200).json(transactions)
}
