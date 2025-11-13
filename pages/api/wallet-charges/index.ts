import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const walletCharges = [...new Array(10)].map((_, index) => ({
    id: index.toString(),
    organizationName: "Get Payed",
    transfer: 50000,
    billPayment: 50000,
    posTransaction: 50000,
    status: faker.helpers.arrayElement(["active", "inactive"]),
  }))
  return res.status(200).json(walletCharges)
}
