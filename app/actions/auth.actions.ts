"use server"

import { redirect } from "next/navigation"
import bcrypt from "bcryptjs"

import { connectDB } from "@/lib/db"
import User from "@/models/user.model"
import { createSession } from "@/lib/session"

/* ===================== SIGNUP ===================== */
export async function signupAction(formData: FormData) {
  await connectDB()

  const name = formData.get("name")?.toString().trim()
  const companyName = formData.get("companyName")?.toString().trim()
  const companyType = formData.get("companyType")?.toString().trim()
  const locality = formData.get("locality")?.toString().trim()
  const email = formData.get("email")?.toString().trim()
  const contact = formData.get("contact")?.toString().trim()
  const password = formData.get("password")?.toString()

  if (!name || !email || !password) {
    throw new Error("Required fields are missing")
  }

  const existingUser = await User.findOne({ email })
  if (existingUser) {
    throw new Error("User already exists")
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  await User.create({
    name,
    email,
    password: hashedPassword,
    verified: false,
    // extra fields are safely ignored for now
  })

  redirect(`/verification?email=${encodeURIComponent(email)}`)
}

/* ===================== VERIFY OTP ===================== */
export async function verifyOtpAction(email: string, otp: string) {
  if (otp !== "123456") {
    throw new Error("Invalid OTP")
  }

  await connectDB()

  const user = await User.findOneAndUpdate(
    { email },
    { verified: true },
    { new: true }
  )

  if (!user) {
    throw new Error("User not found during verification")
  }

  redirect("/login")
}

/* ===================== LOGIN ===================== */
export async function loginAction(formData: FormData) {
  await connectDB()

  const email = formData.get("email")?.toString().trim()
  const password = formData.get("password")?.toString()

  if (!email || !password) {
    throw new Error("Email or password missing")
  }

  const user = await User.findOne({ email })

  if (!user) {
    throw new Error("Invalid credentials")
  }

  if (!user.verified) {
    throw new Error("Please verify your email first")
  }

  const match = await bcrypt.compare(password, user.password)

  if (!match) {
    throw new Error("Invalid credentials")
  }

  await createSession(user._id.toString())
  redirect("/dashboard")
}
