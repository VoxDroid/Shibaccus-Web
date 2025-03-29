"use client"

import { useState, useEffect } from "react"
import { ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { ThemeToggle } from "@/components/theme-toggle"
import { HelpButton } from "@/components/help-button"

// Enhance the floating buttons with pulse animation on hover
function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <Button
            variant="outline"
            size="icon"
            onClick={scrollToTop}
            className={`rounded-full bg-card/30 backdrop-blur-sm border-primary/10 hover:border-primary/30 hover:bg-primary/10 hover:text-primary transition-colors shadow-md ${
              isHovered ? "animate-pulse-glow" : ""
            }`}
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-5 w-5" />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function FloatingButtons() {
  const [helpHovered, setHelpHovered] = useState(false)
  const [themeHovered, setThemeHovered] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="flex flex-col gap-3 items-center"
      >
        <ScrollToTopButton />

        <div
          onMouseEnter={() => setHelpHovered(true)}
          onMouseLeave={() => setHelpHovered(false)}
          className={helpHovered ? "animate-pulse-glow" : ""}
        >
          <HelpButton />
        </div>

        <div
          onMouseEnter={() => setThemeHovered(true)}
          onMouseLeave={() => setThemeHovered(false)}
          className={themeHovered ? "animate-pulse-glow" : ""}
        >
          <ThemeToggle />
        </div>
      </motion.div>
    </div>
  )
}

