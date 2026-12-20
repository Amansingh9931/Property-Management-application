require('dotenv').config()

const bcrypt = require('bcryptjs')
const prisma = require('../lib/prisma')

async function main() {
  const passwordHash = await bcrypt.hash('demo123', 12)

  await prisma.user.upsert({
    where: { email: 'demo@proma.app' },
    update: {
      name: 'Aman Kumar',
      passwordHash,
      role: 'owner',
    },
    create: {
      name: 'Aman Kumar',
      email: 'demo@proma.app',
      passwordHash,
      role: 'owner',
    },
  })

  console.log('Demo account is ready')
}

main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
