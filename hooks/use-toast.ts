"use client"

import { useState } from "react"

export type ToastProps = {
  id: string
  title: string
  description?: string
  variant?: "default" | "destructive"
}

type ToastOptions = {
  title: string
  description?: string
  variant?: "default" | "destructive"
}

// Create a singleton instance to share toast state across the app
let toasts: ToastProps[] = []
let listeners: Function[] = []

const notify = () => {
  listeners.forEach((listener) => listener(toasts))
}

export function toast(options: ToastOptions) {
  const id = Math.random().toString(36).substring(2, 9)
  const newToast = {
    id,
    title: options.title,
    description: options.description,
    variant: options.variant || "default",
  }

  toasts = [...toasts, newToast]
  notify()

  // Auto-remove toast after 3 seconds
  setTimeout(() => {
    dismiss(id)
  }, 3000)

  return id
}

export function dismiss(id: string) {
  toasts = toasts.filter((t) => t.id !== id)
  notify()
}

export function useToast() {
  const [localToasts, setLocalToasts] = useState<ToastProps[]>(toasts)

  // Subscribe to toast changes
  useState(() => {
    const listener = (updatedToasts: ToastProps[]) => {
      setLocalToasts([...updatedToasts])
    }

    listeners.push(listener)
    return () => {
      listeners = listeners.filter((l) => l !== listener)
    }
  })

  return {
    toast,
    dismiss,
    toasts: localToasts,
  }
}

