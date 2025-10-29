import { getDb, initializeDb } from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    initializeDb()
    const db = getDb()
    const products = db.prepare("SELECT * FROM products").all()
    return NextResponse.json(products)
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}
