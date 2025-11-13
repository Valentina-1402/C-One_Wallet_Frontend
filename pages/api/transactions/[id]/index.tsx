import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function transactionHandler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { query } = req
  const { transactionId } = query
  const transaction = {
    id: transactionId,
    createdAt: faker.date.recent(),
    customerName: faker.person.fullName(),
    amount: faker.finance.amount(),
    associatedWallet: { type: "Savings Account", id: transactionId },
    paymentMethdo: faker.helpers.arrayElement(["bank_transfer", "card", "pos"]),
    status: faker.helpers.arrayElement(["pending", "failed", "successful"]),
  }

  return res.status(200).json(transaction)
}
