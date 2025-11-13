import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const terminalRequests = [...new Array(10)].map((_, index) => {
    return {
      id: index,
      address: faker.location.streetAddress({ useFullAddress: true }),
      state: "Lagos",
      requestDate: "29 Mar, 2023. 10:46:09 AM",
      nameOnCard: faker.person.fullName(),
      status: faker.helpers.arrayElement([
        "pending",
        "processing",
        "delivered",
      ]),
    }
  })
  return res.status(200).json(terminalRequests)
}
