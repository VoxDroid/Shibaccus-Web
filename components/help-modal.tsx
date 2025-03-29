"use client"

import { useState, useEffect, useRef } from "react"
import {
  HelpCircle,
  X,
  Keyboard,
  Home,
  Info,
  Briefcase,
  FolderOpen,
  Mail,
  FileText,
  HelpCircleIcon,
  Search,
  ArrowUp,
  ArrowDown,
  Sun,
  ChevronRight,
  Settings,
  Bell,
  BellOff,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from "next/navigation"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { createPortal } from "react-dom"

// Notification component (restored and styled as rose gold)
interface NotificationProps {
  id: string
  title: string
  message: string
  onClose: (id: string) => void
}

const Notification = ({ id, title, message, onClose }: NotificationProps) => {
  const [position, setPosition] = useState<"left" | "right">("left")
  const notificationRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!notificationRef.current) return
      const rect = notificationRef.current.getBoundingClientRect()
      const isNearNotification =
        e.clientX >= rect.left - 100 &&
        e.clientX <= rect.right + 100 &&
        e.clientY >= rect.top - 100 &&
        e.clientY <= rect.bottom + 100

      if (isNearNotification) {
        const windowWidth = window.innerWidth
        const isMouseOnLeft = e.clientX < windowWidth / 2
        setPosition(isMouseOnLeft ? "right" : "left")
      }
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <motion.div
      ref={notificationRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: 1,
        y: 0,
        x: position === "left" ? 0 : "calc(100vw - 100% - 2rem)",
        transition: { duration: 0.3 },
      }}
      exit={{ opacity: 0, y: 20 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`glass-card border-rose-300/30 shadow-lg p-4 w-full max-w-sm font-sans ${
        isHovered ? "animate-pulse-glow neon-glow" : ""
      }`}
      style={{
        position: "fixed",
        bottom: "1rem",
        left: position === "left" ? "1rem" : "auto",
        right: position === "right" ? "1rem" : "auto",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        background: "rgba(30, 10, 20, 0.85)", // Rose gold-themed background
        backdropFilter: "blur(10px)",
        fontFamily: "var(--font-poppins), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-medium text-rose-300">{title}</h4>
          <p className="text-sm text-rose-100/70 mt-1">{message}</p>
        </div>
        <button
          onClick={() => onClose(id)}
          className="text-rose-300/70 hover:text-rose-500 transition-colors rounded-full hover:bg-rose-500/10 p-1"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  )
}

// Notifications container (restored)
interface NotificationsContainerProps {
  notifications: Array<{
    id: string
    title: string
    message: string
  }>
  onClose: (id: string) => void
}

const NotificationsContainer = ({ notifications, onClose }: NotificationsContainerProps) => {
  return (
    <AnimatePresence>
      {notifications.map((notification) => (
        <Notification
          key={notification.id}
          id={notification.id}
          title={notification.title}
          message={notification.message}
          onClose={onClose}
        />
      ))}
    </AnimatePresence>
  )
}

export function HelpModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("shortcuts")
  const [searchQuery, setSearchQuery] = useState("")
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [notifications, setNotifications] = useState<Array<{ id: string; title: string; message: string }>>([])
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()

  const modalRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement ||
        (e.target as HTMLElement).isContentEditable
      ) {
        return
      }

      if (e.key === "/" && e.shiftKey) {
        e.preventDefault()
        setIsOpen(true)
        return
      }

      if (e.key === "Escape" && isOpen) {
        e.preventDefault()
        setIsOpen(false)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  // Use custom notification system instead of toast
  const showNotification = (title: string, message: string) => {
    if (!notificationsEnabled) return

    const id = Math.random().toString(36).substring(2, 9)
    setNotifications((prev) => [...prev, { id, title, message }])

    // Auto-remove after 3 seconds
    setTimeout(() => {
      removeNotification(id)
    }, 3000)
  }

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const toggleNotifications = () => {
    setNotificationsEnabled(!notificationsEnabled)
    showNotification(
      notificationsEnabled ? "Notifications Disabled" : "Notifications Enabled",
      notificationsEnabled
        ? "You won't receive notifications for actions"
        : "You'll now receive notifications for actions",
    )
  }

  const getPageSpecificShortcuts = () => {
    const path = pathname || "/"
    if (path.includes("/blog/")) {
      return [
        { key: "B", description: "Back to blog list", icon: <ChevronRight className="h-4 w-4" /> },
        { key: "N", description: "Next article", icon: <ChevronRight className="h-4 w-4" /> },
        { key: "P", description: "Previous article", icon: <ChevronRight className="h-4 w-4" /> },
      ]
    }
    if (path.includes("/portfolio/")) {
      return [
        { key: "B", description: "Back to portfolio", icon: <ChevronRight className="h-4 w-4" /> },
        { key: "N", description: "Next project", icon: <ChevronRight className="h-4 w-4" /> },
        { key: "P", description: "Previous project", icon: <ChevronRight className="h-4 w-4" /> },
      ]
    }
    if (path.includes("/services/") && !path.endsWith("/services/")) {
      return [
        { key: "B", description: "Back to services", icon: <ChevronRight className="h-4 w-4" /> },
        { key: "T", description: "Toggle tabs", icon: <ChevronRight className="h-4 w-4" /> },
        { key: "C", description: "Contact about this service", icon: <Mail className="h-4 w-4" /> },
      ]
    }
    if (path === "/contact") {
      return [
        { key: "Tab", description: "Navigate form fields", icon: <ChevronRight className="h-4 w-4" /> },
        { key: "Enter", description: "Submit form", icon: <ChevronRight className="h-4 w-4" /> },
        { key: "Esc", description: "Reset form", icon: <ChevronRight className="h-4 w-4" /> },
      ]
    }
    return []
  }

  const navigationShortcuts = [
    { key: "Alt + H", description: "Go to Home", icon: <Home className="h-4 w-4" /> },
    { key: "Alt + A", description: "Go to About", icon: <Info className="h-4 w-4" /> },
    { key: "Alt + S", description: "Go to Services", icon: <Briefcase className="h-4 w-4" /> },
    { key: "Alt + P", description: "Go to Portfolio", icon: <FolderOpen className="h-4 w-4" /> },
    { key: "Alt + C", description: "Go to Contact", icon: <Mail className="h-4 w-4" /> },
    { key: "Alt + B", description: "Go to Blog", icon: <FileText className="h-4 w-4" /> },
    { key: "Alt + F", description: "Go to FAQ", icon: <HelpCircleIcon className="h-4 w-4" /> },
    { key: "Alt + R", description: "Go to Pricing", icon: <ChevronRight className="h-4 w-4" /> },
  ]

  const generalShortcuts = [
    { key: "Shift + /", description: "Show Keyboard Shortcuts", icon: <Keyboard className="h-4 w-4" /> },
    { key: "Esc", description: "Close Dialog", icon: <X className="h-4 w-4" /> },
    { key: "Ctrl + K", description: "Search", icon: <Search className="h-4 w-4" /> },
    { key: "Home", description: "Scroll to Top", icon: <ArrowUp className="h-4 w-4" /> },
    { key: "End", description: "Scroll to Bottom", icon: <ArrowDown className="h-4 w-4" /> },
    { key: "T", description: "Toggle Theme", icon: <Sun className="h-4 w-4" /> },
  ]

  const pageSpecificShortcuts = getPageSpecificShortcuts()

  const filterShortcuts = (shortcuts: any[]) => {
    if (!searchQuery) return shortcuts
    return shortcuts.filter(
      (shortcut) =>
        shortcut.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shortcut.key.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }

  const handleExecuteShortcut = (shortcut: string) => {
    showNotification("Shortcut Executed", `Executed: ${shortcut}`)
  }

  const HelpButton = () => (
    <motion.div
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className="relative"
    >
      <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping opacity-75"></div>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setIsOpen(true)}
        className="rounded-full bg-card/30 backdrop-blur-sm border-primary/10 hover:border-primary/30 hover:bg-primary/10 hover:text-primary transition-all duration-300 shadow-md relative z-10"
        aria-label="Help"
      >
        <HelpCircle className="h-5 w-5" />
      </Button>
    </motion.div>
  )

  const modalContent = (
    <>
      <div className="fixed inset-0 bg-background/70 backdrop-blur-md z-[9000]" onClick={() => setIsOpen(false)} />
      <div
        ref={modalRef}
        className="fixed inset-0 z-[9001] flex items-center justify-center p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-black/70 backdrop-blur-md border border-rose-300/30 rounded-lg shadow-xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden"
          style={{
            background: "linear-gradient(to bottom right, rgba(30, 10, 20, 0.85), rgba(20, 5, 15, 0.9))",
            boxShadow: "0 10px 25px -5px rgba(244, 63, 94, 0.3)",
          }}
        >
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-rose-300/20">
            <h2 className="text-xl sm:text-2xl font-bold text-rose-300">Keyboard Shortcuts</h2>
          </div>
          <div className="p-4 sm:p-6 h-[400px] flex flex-col">
            <div className="mb-6 w-full flex rounded-md bg-black/30 p-1">
              <button
                onClick={() => setActiveTab("shortcuts")}
                className={`flex items-center justify-center gap-2 flex-1 py-2 px-4 rounded-md transition-all duration-300 ${
                  activeTab === "shortcuts"
                    ? "bg-rose-500/20 text-rose-200"
                    : "bg-transparent text-gray-400 hover:text-rose-200"
                }`}
              >
                <Keyboard className="h-4 w-4" />
                <span>Shortcuts</span>
              </button>
              <button
                onClick={() => setActiveTab("settings")}
                className={`flex items-center justify-center gap-2 flex-1 py-2 px-4 rounded-md transition-all duration-300 ${
                  activeTab === "settings"
                    ? "bg-rose-500/30 text-rose-200"
                    : "bg-transparent text-gray-400 hover:text-rose-200"
                }`}
              >
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </button>
            </div>
            <div className="mb-4 relative">
              <input
                type="text"
                placeholder="Search shortcuts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-2 pl-8 rounded-md bg-black/30 border border-rose-300/20 focus:border-rose-500/40 focus:outline-none focus:ring-2 focus:ring-rose-500/20 transition-all duration-300 text-white"
              />
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div ref={contentRef} className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
              <div className={`space-y-6 ${activeTab === "shortcuts" ? "block" : "hidden"}`}>
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-rose-300">Navigation</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {filterShortcuts(navigationShortcuts).map((shortcut, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-md bg-black/30 border border-rose-300/20 hover:border-rose-500/30 transition-all duration-300 cursor-pointer"
                        whileHover={{ y: -3, backgroundColor: "rgba(244, 63, 94, 0.15)" }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleExecuteShortcut(shortcut.key)}
                      >
                        <div className="flex items-center gap-2">
                          {shortcut.icon}
                          <span className="text-rose-100">{shortcut.description}</span>
                        </div>
                        <kbd className="px-2 py-1 bg-black/40 rounded text-xs font-mono text-rose-300">
                          {shortcut.key}
                        </kbd>
                      </motion.div>
                    ))}
                  </div>
                  {filterShortcuts(navigationShortcuts).length === 0 && (
                    <div className="text-center py-4 text-gray-400">No navigation shortcuts match your search</div>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-rose-300">General</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {filterShortcuts(generalShortcuts).map((shortcut, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-md bg-black/30 border border-rose-300/20 hover:border-rose-500/30 transition-all duration-300 cursor-pointer"
                        whileHover={{ y: -3, backgroundColor: "rgba(244, 63, 94, 0.15)" }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleExecuteShortcut(shortcut.key)}
                      >
                        <div className="flex items-center gap-2">
                          {shortcut.icon}
                          <span className="text-rose-100">{shortcut.description}</span>
                        </div>
                        <kbd className="px-2 py-1 bg-black/40 rounded text-xs font-mono text-rose-300">
                          {shortcut.key}
                        </kbd>
                      </motion.div>
                    ))}
                  </div>
                  {filterShortcuts(generalShortcuts).length === 0 && (
                    <div className="text-center py-4 text-gray-400">No general shortcuts match your search</div>
                  )}
                </div>
                {pageSpecificShortcuts.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-rose-300">Page Specific</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {filterShortcuts(pageSpecificShortcuts).map((shortcut, index) => (
                        <motion.div
                          key={index}
                          className="flex items-center justify-between p-3 rounded-md bg-black/30 border border-rose-300/20 hover:border-rose-500/30 transition-all duration-300 cursor-pointer"
                          whileHover={{ y: -3, backgroundColor: "rgba(244, 63, 94, 0.15)" }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleExecuteShortcut(shortcut.key)}
                        >
                          <div className="flex items-center gap-2">
                            {shortcut.icon}
                            <span className="text-rose-100">{shortcut.description}</span>
                          </div>
                          <kbd className="px-2 py-1 bg-black/40 rounded text-xs font-mono text-rose-300">
                            {shortcut.key}
                          </kbd>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
                {pageSpecificShortcuts.length > 0 && filterShortcuts(pageSpecificShortcuts).length === 0 && (
                  <div className="text-center py-4 text-gray-400">No page-specific shortcuts match your search</div>
                )}
                <div className="mt-6 pt-4 border-t border-rose-300/20">
                  <p className="text-sm text-gray-400">
                    Press{" "}
                    <kbd className="px-1.5 py-0.5 bg-black/40 rounded text-xs font-mono text-rose-300">Shift + /</kbd>{" "}
                    anywhere to show this help dialog.
                  </p>
                </div>
              </div>
              <div className={`space-y-6 ${activeTab === "settings" ? "block" : "hidden"}`}>
                <div className="p-4 rounded-lg border border-rose-300/20 bg-black/30">
                  <h3 className="text-xl font-bold mb-4 text-rose-300">User Preferences</h3>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {notificationsEnabled ? (
                          <Bell className="h-5 w-5 text-rose-300" />
                        ) : (
                          <BellOff className="h-5 w-5 text-gray-400" />
                        )}
                        <div>
                          <Label htmlFor="notifications" className="text-base font-medium text-rose-100">
                            Notifications
                          </Label>
                          <p className="text-sm text-gray-400">Show notifications for actions</p>
                        </div>
                      </div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Switch
                          id="notifications"
                          checked={notificationsEnabled}
                          onCheckedChange={toggleNotifications}
                          className="data-[state=checked]:bg-rose-500"
                        />
                      </motion.div>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-lg border border-rose-300/20 bg-black/30">
                  <h3 className="text-lg font-semibold mb-2 text-rose-300">Pro Tips</h3>
                  <ul className="space-y-2 ml-6 list-disc text-rose-100/90">
                    <li>Use keyboard shortcuts to navigate faster through the site</li>
                    <li>Toggle between light and dark themes with the "T" key</li>
                    <li>Press "?" anytime to open this help center</li>
                    <li>Use Ctrl+K to quickly search for content</li>
                    <li>Check page-specific shortcuts for specialized functionality</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-20 right-6 opacity-20 hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center gap-2 text-xs text-rose-200/70">
              <kbd className="px-1.5 py-0.5 bg-black/40 rounded text-xs font-mono text-rose-300">ESC</kbd>
              <span>to close</span>
            </div>
          </div>
          <div className="p-4 sm:p-6 border-t border-rose-300/20 flex flex-col sm:flex-row gap-4 justify-between items-center bg-black/40 backdrop-blur-sm mt-auto">
            <div className="text-sm text-rose-100/70">
              Need more help?{" "}
              <a href="/contact" className="text-rose-300 hover:underline">
                Contact our support team
              </a>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <Button
                onClick={() => setIsOpen(false)}
                className="w-full sm:w-auto bg-rose-500/90 hover:bg-rose-600/90 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300"
              >
                Close
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </>
  )

  return (
    <>
      <HelpButton />
      <NotificationsContainer notifications={notifications} onClose={removeNotification} />
      {mounted && isOpen && createPortal(<AnimatePresence>{modalContent}</AnimatePresence>, document.body)}
    </>
  )
}