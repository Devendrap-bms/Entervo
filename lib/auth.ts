import { getSession } from "@/lib/session"
import { connectDB } from "@/lib/db"
import User from "@/models/user.model"

export async function getCurrentUser() {
  const userId = await getSession()
  if (!userId) return null

  await connectDB()
  return User.findById(userId)
}
