import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const posTerminals = [...new Array(10)].map((_, index) => {
    return {
      id: index,
      serialNumber: faker.number.int({ min: 1000000000, max: 10000000000 }),
      terminalId: faker.number.int({ min: 100000000, max: 1000000000 }),
      associatedWallet: faker.company.name(),
      requestDate: faker.date.recent(),
      requestedBy: faker.person.fullName(),
      status: faker.helpers.arrayElement([
        "unassigned",
        "disabled",
        "assigned",
      ]),
    }
  })
  return res.status(200).json(posTerminals)
}
