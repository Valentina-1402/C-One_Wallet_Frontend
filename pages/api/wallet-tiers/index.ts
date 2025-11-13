import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const walletTiers = [...new Array(3)].map((_, index) => ({
    id: index.toString(),
    tier: faker.helpers.arrayElement(["1", "2", "3"]),
    description: faker.lorem.lines(2),
  }))
  return res.status(200).json(walletTiers)
}
