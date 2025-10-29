import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Welcome to ShopHub</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Discover amazing products at great prices. Browse our collection and start shopping today.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/products">
              <Button size="lg">Shop Now</Button>
            </Link>
            <Link href="/cart">
              <Button size="lg" variant="outline">
                View Cart
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
