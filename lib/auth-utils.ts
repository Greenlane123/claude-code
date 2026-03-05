import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export async function requireAuth() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  return user
}

export async function requireRole(requiredRole: "admin" | "partner") {
  const user = await requireAuth()
  const supabase = await createClient()

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single()

  if (!profile || profile.role !== requiredRole) {
    if (requiredRole === "admin") {
      redirect("/partner-portal")
    } else {
      redirect("/auth/login")
    }
  }

  return { user, profile }
}

export async function getUserProfile(userId: string) {
  const supabase = await createClient()

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", userId).single()

  return profile
}
