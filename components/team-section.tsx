"use client"

import { AnimateInView } from "./animate-in-view"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react"

export default function TeamSection() {
  const teamMembers = [
    {
      name: "VoxDroid Alpha",
      role: "Founder & Lead Developer",
      image: "/logo/Shibaccus.png?height=400&width=400",
      bio: "Senior developer with 8+ years of experience in full-stack development and system architecture.",
      links: {
        github: "#",
        linkedin: "#",
        email: "alpha@voxdroid.com",
      },
    },
    {
      name: "VoxDroid Beta",
      role: "Founder & UI/UX Specialist",
      image: "/logo/Shibaccus.png?height=400&width=400",
      bio: "Creative designer with expertise in creating intuitive and engaging user experiences across multiple platforms.",
      links: {
        github: "#",
        linkedin: "#",
        email: "beta@voxdroid.com",
      },
    },
    {
      name: "VoxDroid Gamma",
      role: "Founder & Backend Developer",
      image: "/logo/Shibaccus.png?height=400&width=400",
      bio: "Infrastructure expert focused on robust backend systems, cloud architecture, and API development.",
      links: {
        github: "#",
        linkedin: "#",
        email: "gamma@voxdroid.com",
      },
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-background/80 to-background">
      <div className="container mx-auto px-4 md:px-6">
        <AnimateInView>
          <div className="text-center mb-12">
            <motion.div
              className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary tag mb-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              Meet Our Team
            </motion.div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl silver-text mb-4">
              The Minds Behind Shibaccus
            </h2>
            <p className="max-w-[800px] mx-auto text-muted-foreground">
              We are an international team of developers based in Tokyo, Japan, passionate about creating innovative
              digital solutions.
            </p>
          </div>
        </AnimateInView>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <AnimateInView key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 10 }}
                className="h-full"
              >
                <Card className="glass-card border-primary/10 h-full overflow-hidden">
                  <CardContent className="p-0">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent z-10 opacity-60"></div>
                      <Image
                        src={member.image || "/logo/Shibaccus.png"}
                        alt={member.name}
                        width={400}
                        height={400}
                        className="w-full aspect-square object-cover"
                      />
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                      <p className="text-primary text-sm mb-3">{member.role}</p>
                      <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>

                      <div className="flex justify-start space-x-4 mt-4">
                        <Link href={member.links.github}>
                          <motion.div
                            className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            <Github className="h-5 w-5" />
                          </motion.div>
                        </Link>
                        <Link href={member.links.linkedin}>
                          <motion.div
                            className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            <Linkedin className="h-5 w-5" />
                          </motion.div>
                        </Link>
                        <Link href={member.links.email}>
                          <motion.div
                            className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            <Mail className="h-5 w-5" />
                          </motion.div>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimateInView>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/about">
            <motion.div
              className="inline-flex items-center text-primary hover:text-primary/80"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              Learn more about our team
              <ExternalLink className="ml-2 h-4 w-4" />
            </motion.div>
          </Link>
        </div>
      </div>
    </section>
  )
}

