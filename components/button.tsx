"use client"

import type React from "react"

import Link from "next/link"

interface ButtonProps {
  href?: string
  children: React.ReactNode
  variant?: "primary" | "secondary"
  type?: "button" | "submit"
  onClick?: () => void
}

export default function Button({ href, children, variant = "primary", type = "button", onClick }: ButtonProps) {
  const baseClasses = "px-6 py-3 rounded-lg font-medium transition-colors inline-block text-center"
  const variantClasses =
    variant === "primary"
      ? "bg-primary text-primary-foreground hover:bg-primary/90"
      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"

  if (href) {
    return (
      <Link href={href} className={`${baseClasses} ${variantClasses}`}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={`${baseClasses} ${variantClasses}`}>
      {children}
    </button>
  )
}
