import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const banks = [...new Array(10)].map((_, index) => ({
    id: index.toString(),
    name: faker.helpers.arrayElement([
      "Guaranty Trust Bank",
      "Zenith Bank",
      "Access Bank",
    ]),
    code: "012345766873",
  }))
  return res.status(200).json(banks)
}
