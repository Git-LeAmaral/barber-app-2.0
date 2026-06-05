import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../generated/prisma"

declare global {
  var cachedPrisma: PrismaClient
}

const createPrismaClient = () => {
  const databaseUrl = process.env.DATABASE_URL

  if (!databaseUrl) {
    throw new Error("DATABASE_URL não está definida no ambiente.")
  }

  return new PrismaClient({
    adapter: new PrismaPg(databaseUrl),
  })
}

let prisma: PrismaClient

if (process.env.NODE_ENV === "production") {
  prisma = createPrismaClient()
} else {
  if (!global.cachedPrisma) {
    global.cachedPrisma = createPrismaClient()
  }
  prisma = global.cachedPrisma
}

export const db = prisma
