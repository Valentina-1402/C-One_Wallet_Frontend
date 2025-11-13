import { NextApiRequest, NextApiResponse } from "next"
import { faker } from "@faker-js/faker"

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const teamMembers = [...new Array(5)].map((_, index) => ({
    id: index.toString(),
    userId: index.toString(),
    organizationId: faker.person.fullName(),
    memberRole: faker.helpers.arrayElement([
      "owner",
      "engineer",
      "administrator",
    ]),
    createdAt: faker.date.recent(),
    status: faker.helpers.arrayElement(["active", "inactive"]),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    dateSent: faker.date.recent(),
    user: {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      lastLogin: faker.date.recent().getTime(),
      phoneNumber: faker.phone.number(),
      twoFaEnabled: faker.helpers.arrayElement([true, false]),
    },
  }))
  return res.status(200).json(teamMembers)
}
