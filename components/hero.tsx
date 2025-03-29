"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion } from "framer-motion"
import { AnimateInView } from "./animate-in-view"
import { ArrowRight, Sparkles, Zap, Award } from "lucide-react"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_500px]">
          <div className="flex flex-col justify-center space-y-6">
            <AnimateInView>
              <div className="space-y-4">
                <motion.div
                  className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary tag"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  Innovative Tech Solutions
                </motion.div>
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none silver-text">
                  Elevate Your Digital Presence
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Cutting-edge solutions crafted by our international team of experienced developers delivering
                  excellence worldwide.
                </p>
              </div>
            </AnimateInView>

            <AnimateInView delay={0.2}>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 group btn-hover-effect neon-glow relative overflow-hidden focus:ring-0"
                  >
                    <span className="relative z-10">Get Started</span>
                    <ArrowRight className="relative z-10 ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/portfolio">
                  <Button
                    size="lg"
                    variant="outline"
                    className="group neon-border relative overflow-hidden hover:bg-primary/5 hover:text-primary focus:ring-0"
                  >
                    <span className="relative z-10">View Portfolio</span>
                    <ArrowRight className="relative z-10 ml-2 h-4 w-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </Button>
                </Link>
              </div>
            </AnimateInView>

            <AnimateInView delay={0.3}>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: <Sparkles className="h-5 w-5 text-primary mr-2" />, text: "Innovative Solutions" },
                  { icon: <Zap className="h-5 w-5 text-primary mr-2" />, text: "Fast Delivery" },
                  { icon: <Award className="h-5 w-5 text-primary mr-2" />, text: "Quality Guaranteed" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center glass-card rounded-lg p-3 border border-primary/10 neon-border"
                    whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(200, 40, 60, 0.3)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    tabIndex={0}
                  >
                    {item.icon}
                    <span className="text-sm">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </AnimateInView>
          </div>

          <motion.div
            className="flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Circular profile image container with enhanced styling */}
            <div className="relative w-[320px] h-[320px] rounded-full overflow-hidden border-4 border-primary/30 shadow-lg shadow-primary/20">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent z-10"></div>
              <Image
                src="/logo/Shibaccus.png?height=640&width=640"
                alt="Shibaccus Team"
                width={640}
                height={640}
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-accent/20 animate-pulse-glow"></div>
              <div
                className="absolute -bottom-4 -left-4 w-8 h-8 rounded-full bg-primary/20 animate-pulse-glow"
                style={{ animationDelay: "1s" }}
              ></div>
            </div>
          </motion.div>
        </div>

        {/* Tech stack section */}
        <AnimateInView delay={0.4}>
          <div className="mt-16 pt-8 border-t border-primary/10">
            <div className="text-center mb-6">
              <h3 className="text-lg font-medium text-muted-foreground">Our Tech Stack</h3>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
              {[
                { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
                {
                  name: "Next.js",
                  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
                },
                {
                  name: "TypeScript",
                  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
                },
                {
                  name: "Node.js",
                  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
                },
                {
                  name: "Tailwind CSS",
                  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
                },
                {
                  name: "MongoDB",
                  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
                },
              ].map((tech, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center rounded-lg p-2"
                  whileHover={{ y: -5, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  tabIndex={0}
                >
                  <div className="w-12 h-12 relative mb-2 flex items-center justify-center">
                    <img
                      src={tech.icon || "/logo/Shibaccus.png"}
                      alt={tech.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{tech.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimateInView>
      </div>
    </section>
  )
}

