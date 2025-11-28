import Link from "next/link"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-background border-b border-border z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold text-foreground hover:text-primary transition-colors">
          Product Catalog
        </Link>
        <nav className="flex gap-6">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            Home
          </Link>
          <Link href="/products" className="text-muted-foreground hover:text-foreground transition-colors">
            Products
          </Link>
          <Link href="/products/new" className="text-muted-foreground hover:text-foreground transition-colors">
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  )
}