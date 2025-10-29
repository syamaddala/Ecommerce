import { getDb, initializeDb } from "@/lib/db"
import { NextResponse } from "next/server"

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    initializeDb()
    const db = getDb()
    const { id } = await params

    db.prepare("DELETE FROM cart WHERE id = ?").run(id)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting cart item:", error)
    return NextResponse.json({ error: "Failed to delete item" }, { status: 500 })
  }
}
