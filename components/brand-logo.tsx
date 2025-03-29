"use client"

import { cn } from "@/lib/utils"
import Image from "next/image"
import { motion } from "framer-motion"

interface BrandLogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
}

export function BrandLogo({ className, size = "md" }: BrandLogoProps) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-12 w-12",
    lg: "h-16 w-16",
  }

  return (
    <motion.div
      whileHover={{ scale: 1.1, rotate: 5 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
      className={cn(
        "relative flex items-center justify-center rounded-full overflow-hidden",
        sizeClasses[size],
        className,
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/30 animate-pulse-glow rounded-full" />
      <div className="absolute inset-0 rounded-full border border-primary/30" />
      <Image
        src="/logo/Shibaccus.png?height=100&width=100"
        alt="Shibaccus Logo"
        width={100}
        height={100}
        className="object-cover w-full h-full"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent"></div>
    </motion.div>
  )
}

