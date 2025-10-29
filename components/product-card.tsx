"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { useState } from "react"

interface ProductCardProps {
  id: number
  name: string
  price: number
  image: string
  onAddToCart: (productId: number, qty: number) => void
  isLoading?: boolean
}

export function ProductCard({ id, name, price, image, onAddToCart, isLoading }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1)

  return (
    <Card className="overflow-hidden flex flex-col h-full">
      <div className="relative w-full h-48 bg-muted">
        <Image src={image || "/placeholder.svg"} alt={name} fill className="object-cover" />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{name}</h3>
        <p className="text-2xl font-bold text-primary mb-4">${price.toFixed(2)}</p>
        <div className="flex gap-2 mt-auto">
          <input
            type="number"
            min="1"
            max="10"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number.parseInt(e.target.value) || 1))}
            className="w-16 px-2 py-1 border border-input rounded"
          />
          <Button onClick={() => onAddToCart(id, quantity)} disabled={isLoading} className="flex-1">
            Add to Cart
          </Button>
        </div>
      </div>
    </Card>
  )
}
