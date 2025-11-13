import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const billPaymentRequests = [...new Array(10)].map((_, index) => ({
    id: index,
    paymentBy: faker.person.fullName(),
    amount: faker.finance.amount(),
    billType: faker.helpers.arrayElement(["airtime purchase"]),
    createdAt: faker.date.recent(),
    associatedWallet: "Get Payed ",
    status: faker.helpers.arrayElement(["completed", "pending", "cancelled"]),
  }))
  return res.status(200).json(billPaymentRequests)
}
