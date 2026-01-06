import { cookies } from "next/headers"

const SESSION_COOKIE = "entervo_session"

export async function createSession(userId: string) {
  const cookieStore = await cookies()

  cookieStore.set(SESSION_COOKIE, userId, {
    httpOnly: true,
    sameSite: "strict",
    path: "/",
  })
}

export async function getSession() {
  const cookieStore = await cookies()
  return cookieStore.get(SESSION_COOKIE)?.value
}

export async function destroySession() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
}
