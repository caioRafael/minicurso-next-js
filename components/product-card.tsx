import Link from "next/link"
import Image from "next/image"
import { Product } from "@/types/types"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1">
        <div className="relative w-full h-48 mb-4 flex items-center justify-center bg-muted rounded-lg">
          <img
            src={product.images[0] || "/placeholder.svg"}
            alt={product.title}
            width={150}
            height={150}
            className="object-contain max-h-full"
          />
        </div>
        <h3 className="font-semibold text-lg mb-2 text-card-foreground line-clamp-2">{product.title}</h3>
        <p className="text-2xl font-bold text-primary mb-2">${product.price.toFixed(2)}</p>
        <p className="text-sm text-muted-foreground capitalize">{product.category.name}</p>
      </div>
    </Link>
  )
}
