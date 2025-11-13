import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { query } = req
  const { id } = query
  const kycVerification = {
    id,
    customerName: faker.person.fullName(),
    currentAccountTier: faker.helpers.arrayElement(["0", "1", "2", "3"]),
    upgradeRequest: faker.helpers.arrayElement(["3", "2", "1"]),
    createdAt: faker.date.recent(),
    associatedWallet: "Get Payed",
    status: faker.helpers.arrayElement(["pending", "approved", "rejected"]),
  }
  return res.status(200).json(kycVerification)
}
