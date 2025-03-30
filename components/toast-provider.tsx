"use client"

import { toastState, type ToastProps, dismiss } from "@/hooks/use-toast"
import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

export function ToastProvider() {
  const [toasts, setToasts] = useState<ToastProps[]>([])
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  useEffect(() => {
    setMounted(true)

    // Subscribe to toast state changes
    const unsubscribe = toastState.subscribe(setToasts)

    return () => {
      setMounted(false)
      unsubscribe()
    }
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
            className="pointer-events-auto w-full font-sans hover:animate-pulse-glow"
            style={{
              background: isDark
                ? "rgba(30, 10, 20, 0.85)" // Rose gold dark theme
                : "rgba(250, 245, 245, 0.95)", // Rose silver light theme
              backdropFilter: "blur(10px)",
              fontFamily: "var(--font-poppins), ui-sans-serif, system-ui, sans-serif",
              boxShadow: isDark
                ? "0 10px 25px -5px rgba(244, 63, 94, 0.3)" // Rose gold shadow
                : "0 10px 25px -5px rgba(190, 190, 200, 0.3)", // Silver shadow
              borderRadius: "0.5rem",
              border: isDark
                ? "1px solid rgba(244, 63, 94, 0.2)" // Rose gold border
                : "1px solid rgba(200, 200, 210, 0.3)", // Silver border
              padding: "1rem",
            }}
          >
            <div className="flex justify-between items-start">
              <div>
                <h4
                  className="font-medium"
                  style={{
                    color: isDark ? "#f9a8b4" : "#9c4d57", // Rose gold/silver text
                  }}
                >
                  {toast.title}
                </h4>
                {toast.description && (
                  <p
                    className="text-sm mt-1"
                    style={{
                      color: isDark ? "rgba(249, 168, 180, 0.7)" : "rgba(156, 77, 87, 0.8)",
                    }}
                  >
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                onClick={() => dismiss(toast.id)}
                className="rounded-full p-1 transition-colors"
                style={{
                  color: isDark ? "rgba(249, 168, 180, 0.7)" : "rgba(156, 77, 87, 0.7)",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.color = isDark ? "#f9a8b4" : "#9c4d57"
                  e.currentTarget.style.backgroundColor = isDark ? "rgba(244, 63, 94, 0.1)" : "rgba(156, 77, 87, 0.1)"
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.color = isDark ? "rgba(249, 168, 180, 0.7)" : "rgba(156, 77, 87, 0.7)"
                  e.currentTarget.style.backgroundColor = "transparent"
                }}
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

