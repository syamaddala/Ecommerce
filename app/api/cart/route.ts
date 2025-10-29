import { getDb, initializeDb } from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    initializeDb()
    const db = getDb()

    const cartItems = db
      .prepare(`
      SELECT c.id, c.product_id, c.quantity, p.name, p.price, p.image
      FROM cart c
      JOIN products p ON c.product_id = p.id
    `)
      .all()

    const total = (cartItems as any[]).reduce((sum, item) => sum + item.price * item.quantity, 0)

    return NextResponse.json({ items: cartItems, total })
  } catch (error) {
    console.error("Error fetching cart:", error)
    return NextResponse.json({ error: "Failed to fetch cart" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    initializeDb()
    const db = getDb()
    const { productId, qty } = await request.json()

    // Check if item already in cart
    const existing = db.prepare("SELECT id FROM cart WHERE product_id = ?").get(productId)

    if (existing) {
      db.prepare("UPDATE cart SET quantity = quantity + ? WHERE product_id = ?").run(qty, productId)
    } else {
      db.prepare("INSERT INTO cart (product_id, quantity) VALUES (?, ?)").run(productId, qty)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error adding to cart:", error)
    return NextResponse.json({ error: "Failed to add to cart" }, { status: 500 })
  }
}
