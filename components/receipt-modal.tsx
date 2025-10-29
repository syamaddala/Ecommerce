"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

interface ReceiptModalProps {
  receipt: {
    orderId: string
    name: string
    email: string
    items: any[]
    total: number
    timestamp: string
  }
}

export function ReceiptModal({ receipt }: ReceiptModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md p-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-green-600 mb-2">Order Confirmed!</h2>
          <p className="text-muted-foreground">Thank you for your purchase</p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="border-t border-b border-border py-4">
            <p className="text-sm text-muted-foreground">Order ID</p>
            <p className="font-mono font-semibold">{receipt.orderId}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Name</p>
            <p className="font-semibold">{receipt.name}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Email</p>
            <p className="font-semibold">{receipt.email}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-2">Items</p>
            <div className="space-y-1">
              {receipt.items.map((item) => (
                <div key={item.product_id} className="flex justify-between text-sm">
                  <span>
                    {item.name} x{item.quantity}
                  </span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Total</span>
              <span className="text-2xl font-bold text-primary">${receipt.total.toFixed(2)}</span>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground">{new Date(receipt.timestamp).toLocaleString()}</p>
          </div>
        </div>

        <Link href="/products" className="block">
          <Button className="w-full">Continue Shopping</Button>
        </Link>
      </Card>
    </div>
  )
}
