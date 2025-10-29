"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

interface CartItemProps {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  onRemove: (id: number) => void
  isLoading?: boolean
}

export function CartItem({ id, name, price, quantity, image, onRemove, isLoading }: CartItemProps) {
  return (
    <div className="flex gap-4 p-4 border border-border rounded-lg">
      <div className="relative w-24 h-24 bg-muted flex-shrink-0">
        <Image src={image || "/placeholder.svg"} alt={name} fill className="object-cover" />
      </div>
      <div className="flex-grow">
        <h3 className="font-semibold text-lg">{name}</h3>
        <p className="text-muted-foreground">Quantity: {quantity}</p>
        <p className="text-lg font-bold mt-2">${(price * quantity).toFixed(2)}</p>
      </div>
      <Button variant="destructive" onClick={() => onRemove(id)} disabled={isLoading}>
        Remove
      </Button>
    </div>
  )
}
