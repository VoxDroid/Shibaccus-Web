"use client"

import { dismiss, useToast } from "@/hooks/use-toast"
import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { useEffect, useState } from "react"

export function ToastProvider() {
  const { toasts } = useToast()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  if (!mounted) return null

  return createPortal(
    <div className="fixed bottom-4 left-4 z-[99999] flex flex-col gap-2 w-full max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto glass-card border-primary/30 shadow-lg p-4 w-full font-sans hover:animate-pulse-glow hover:neon-glow"
            style={{
              background: "rgba(20, 20, 25, 0.8)",
              backdropFilter: "blur(10px)",
              fontFamily: "var(--font-poppins), ui-sans-serif, system-ui, sans-serif",
            }}
          >
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-medium text-primary">{toast.title}</h4>
                {toast.description && <p className="text-sm text-muted-foreground mt-1">{toast.description}</p>}
              </div>
              <button
                onClick={() => dismiss(toast.id)}
                className="text-muted-foreground hover:text-primary transition-colors rounded-full hover:bg-primary/10 p-1"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>,
    document.body,
  )
}

