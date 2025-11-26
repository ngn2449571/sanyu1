import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, company, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: "必須項目が入力されていません" }, { status: 400 })
    }

    const supabase = await createClient()

    const { error } = await supabase.from("contacts").insert({
      name,
      email,
      phone: phone || null,
      company: company || null,
      message,
    })

    if (error) {
      console.error("[v0] Error inserting contact:", error)
      throw error
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Contact form submission error:", error)
    return NextResponse.json({ error: "送信に失敗しました" }, { status: 500 })
  }
}
