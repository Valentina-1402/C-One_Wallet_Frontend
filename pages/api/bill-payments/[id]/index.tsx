import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function transactionHandler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { query } = req
  const { billPaymentId } = query
  const transaction = {
    id: billPaymentId,
    providerName: "MTN",
    createdAt: faker.date.recent(),
    billType: faker.helpers.arrayElement(["airtime purchase"]),
    idNumber: faker.number.int({ min: 100000000, max: 1000000000 }),
    customerName: faker.person.fullName(),
    amount: faker.finance.amount(),
    paymentMethdo: faker.helpers.arrayElement(["bank_transfer", "card", "pos"]),
    status: faker.helpers.arrayElement(["pending", "failed", "successful"]),
  }

  return res.status(200).json(transaction)
}
