import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const kycVerifications = [...new Array(10)].map((_, index) => ({
    id: index,
    customerName: faker.person.fullName(),
    currentAccountTier: faker.helpers.arrayElement(["0", "1", "2", "3"]),
    upgradeRequest: faker.helpers.arrayElement(["3", "2", "1"]),
    createdAt: faker.date.recent(),
    associatedWallet: "Get Payed",
    status: faker.helpers.arrayElement(["pending", "approved", "rejected"]),
  }))
  return res.status(200).json(kycVerifications)
}
