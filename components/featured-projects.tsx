"use client"

import { AnimateInView } from "./animate-in-view"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ExternalLink, Github } from "lucide-react"

export default function FeaturedProjects() {
  const projects = [
    {
      title: "E-Learning Platform",
      description:
        "A comprehensive e-learning platform with course management, video streaming, and interactive quizzes.",
      image: "/logo/Shibaccus.png?height=400&width=800",
      tags: ["Next.js", "TypeScript", "MongoDB", "AWS"],
      link: "/portfolio/1",
      github: "#",
      demo: "#",
    },
    {
      title: "Healthcare Management System",
      description:
        "A secure healthcare management system for patient records, appointment scheduling, and telemedicine.",
      image: "/logo/Shibaccus.png?height=400&width=800",
      tags: ["React", "Node.js", "PostgreSQL", "Docker"],
      link: "/portfolio/2",
      github: "#",
      demo: "#",
    },
    {
      title: "Smart Home IoT Dashboard",
      description:
        "An IoT dashboard for monitoring and controlling smart home devices with real-time data visualization.",
      image: "/logo/Shibaccus.png?height=400&width=800",
      tags: ["React", "Express", "Socket.io", "Chart.js"],
      link: "/portfolio/3",
      github: "#",
      demo: "#",
    },
  ]

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-40 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 md:px-6">
        <AnimateInView>
          <div className="text-center mb-12">
            <motion.div
              className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary tag mb-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              Our Work
            </motion.div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-foreground mb-4">Featured Projects</h2>
            <p className="max-w-[800px] mx-auto text-muted-foreground">
              Explore some of our recent projects that showcase our technical expertise and problem-solving
              capabilities.
            </p>
          </div>
        </AnimateInView>

        <div className="space-y-20">
          {projects.map((project, index) => (
            <AnimateInView key={index} delay={index * 0.1}>
              <div
                className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 items-center`}
              >
                <motion.div
                  className="w-full lg:w-1/2"
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                >
                  <div className="relative overflow-hidden rounded-xl border border-primary/20 shadow-xl shadow-primary/5 h-[300px]">
                    <Image
                      src={project.image || "/logo/Shibaccus.png"}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent hover:opacity-80 transition-opacity duration-300"></div>
                  </div>
                </motion.div>

                <div className="w-full lg:w-1/2">
                  <Card className="glass-card border-primary/10 hover:border-primary/30 transition-all duration-300">
                    <CardContent className="p-8">
                      <h3 className="text-2xl font-bold mb-3 text-foreground">{project.title}</h3>
                      <p className="text-muted-foreground mb-6">{project.description}</p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs text-primary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-4">
                        <Link href={project.link}>
                          <Button className="bg-primary hover:bg-primary/90 rounded-full">
                            View Details
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                        <Link href={project.github}>
                          <Button
                            variant="outline"
                            className="rounded-full border-primary/20 hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
                          >
                            <Github className="mr-2 h-4 w-4" />
                            GitHub
                          </Button>
                        </Link>
                        <Link href={project.demo}>
                          <Button
                            variant="ghost"
                            className="text-foreground hover:text-primary hover:bg-primary/5 rounded-full"
                          >
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Live Demo
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </AnimateInView>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/portfolio">
            <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

