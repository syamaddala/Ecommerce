import { getDb, initializeDb } from "@/lib/db"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    initializeDb()
    const db = getDb()
    const { name, email, cartItems } = await request.json()

    const total = cartItems.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0)

    // Clear cart
    db.prepare("DELETE FROM cart").run()

    const receipt = {
      orderId: `ORD-${Date.now()}`,
      name,
      email,
      items: cartItems,
      total: Number.parseFloat(total.toFixed(2)),
      timestamp: new Date().toISOString(),
    }

    return NextResponse.json(receipt)
  } catch (error) {
    console.error("Error during checkout:", error)
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 })
  }
}
