"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { toast } from "@/hooks/use-toast"

export function KeyboardShortcuts() {
  const router = useRouter()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check if user is typing in an input, textarea, etc.
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement ||
        (e.target as HTMLElement).isContentEditable
      ) {
        return
      }

      const path = window.location.pathname

      // Shift + / to open help modal (handled in help-modal.tsx)

      // Alt + key shortcuts for navigation
      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        switch (e.key.toLowerCase()) {
          case "h":
            e.preventDefault()
            router.push("/")
            toast({
              title: "Keyboard Shortcut",
              description: "Navigated to Home page",
            })
            break
          case "a":
            e.preventDefault()
            router.push("/about")
            toast({
              title: "Keyboard Shortcut",
              description: "Navigated to About page",
            })
            break
          case "s":
            e.preventDefault()
            router.push("/services")
            toast({
              title: "Keyboard Shortcut",
              description: "Navigated to Services page",
            })
            break
          case "p":
            e.preventDefault()
            router.push("/portfolio")
            toast({
              title: "Keyboard Shortcut",
              description: "Navigated to Portfolio page",
            })
            break
          case "c":
            e.preventDefault()
            router.push("/contact")
            toast({
              title: "Keyboard Shortcut",
              description: "Navigated to Contact page",
            })
            break
          case "b":
            e.preventDefault()
            router.push("/blog")
            toast({
              title: "Keyboard Shortcut",
              description: "Navigated to Blog page",
            })
            break
          case "f":
            e.preventDefault()
            router.push("/faq")
            toast({
              title: "Keyboard Shortcut",
              description: "Navigated to FAQ page",
            })
            break
          case "r":
            e.preventDefault()
            router.push("/pricing")
            toast({
              title: "Keyboard Shortcut",
              description: "Navigated to Pricing page",
            })
            break
        }
        return
      }

      // Single key shortcuts (when not typing)
      if (!e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        switch (e.key) {
          case "Home":
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
            toast({
              title: "Keyboard Shortcut",
              description: "Scrolled to top",
            })
            break
          case "End":
            e.preventDefault()
            window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })
            toast({
              title: "Keyboard Shortcut",
              description: "Scrolled to bottom",
            })
            break
          case "t":
            e.preventDefault()
            // Toggle theme
            document.documentElement.classList.toggle("dark")
            toast({
              title: "Theme Toggled",
              description: document.documentElement.classList.contains("dark")
                ? "Dark mode activated"
                : "Light mode activated",
            })
            break
        }

        // Page-specific shortcuts
        if (path.includes("/blog/")) {
          switch (e.key.toLowerCase()) {
            case "b":
              e.preventDefault()
              router.push("/blog")
              toast({
                title: "Keyboard Shortcut",
                description: "Back to blog list",
              })
              break
            case "n":
              e.preventDefault()
              toast({
                title: "Keyboard Shortcut",
                description: "Next article",
              })
              // Implementation would depend on your blog navigation structure
              break
            case "p":
              e.preventDefault()
              toast({
                title: "Keyboard Shortcut",
                description: "Previous article",
              })
              // Implementation would depend on your blog navigation structure
              break
            case "s":
              e.preventDefault()
              toast({
                title: "Keyboard Shortcut",
                description: "Share article",
              })
              // Implementation for sharing
              break
            case "l":
              e.preventDefault()
              toast({
                title: "Keyboard Shortcut",
                description: "Like article",
              })
              break
            case "c":
              e.preventDefault()
              toast({
                title: "Keyboard Shortcut",
                description: "Add comment",
              })
              break
          }
        }

        if (path.includes("/portfolio/")) {
          switch (e.key.toLowerCase()) {
            case "b":
              e.preventDefault()
              router.push("/portfolio")
              toast({
                title: "Keyboard Shortcut",
                description: "Back to portfolio",
              })
              break
            case "v":
              e.preventDefault()
              toast({
                title: "Keyboard Shortcut",
                description: "View live demo",
              })
              // Implementation would depend on your portfolio structure
              break
            case "g":
              e.preventDefault()
              toast({
                title: "Keyboard Shortcut",
                description: "View GitHub repo",
              })
              break
            case "s":
              e.preventDefault()
              toast({
                title: "Keyboard Shortcut",
                description: "Share project",
              })
              break
            case "f":
              e.preventDefault()
              toast({
                title: "Keyboard Shortcut",
                description: "Add to favorites",
              })
              break
          }
        }

        if (path.includes("/services/") && !path.endsWith("/services/")) {
          switch (e.key.toLowerCase()) {
            case "b":
              e.preventDefault()
              router.push("/services")
              toast({
                title: "Keyboard Shortcut",
                description: "Back to services",
              })
              break
            case "t":
              e.preventDefault()
              toast({
                title: "Keyboard Shortcut",
                description: "Toggle tabs",
              })
              // Implementation would depend on your services page structure
              break
            case "c":
              e.preventDefault()
              router.push("/contact")
              toast({
                title: "Keyboard Shortcut",
                description: "Contact about this service",
              })
              break
            case "1":
            case "2":
            case "3":
            case "4":
              e.preventDefault()
              toast({
                title: "Keyboard Shortcut",
                description: `Switched to tab ${e.key}`,
              })
              break
            case "r":
              e.preventDefault()
              toast({
                title: "Keyboard Shortcut",
                description: "View related services",
              })
              break
          }
        }
      }

      // Ctrl/Cmd + key shortcuts
      if ((e.ctrlKey || e.metaKey) && !e.altKey) {
        switch (e.key.toLowerCase()) {
          case "k":
            e.preventDefault()
            // Open search dialog if implemented
            toast({
              title: "Search",
              description: "Search functionality activated",
            })
            break
          case "arrowup":
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
            toast({
              title: "Keyboard Shortcut",
              description: "Scrolled to top",
            })
            break
          case "arrowdown":
            e.preventDefault()
            window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })
            toast({
              title: "Keyboard Shortcut",
              description: "Scrolled to bottom",
            })
            break
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [router])

  // We don't need to render anything here
  return null
}

