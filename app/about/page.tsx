"use client"

import { PageTransition } from "@/components/page-transition"
import { AnimateInView } from "@/components/animate-in-view"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Mail } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

const teamMembers = [
  {
    name: "VoxDroid Alpha",
    role: "Founder & Lead Developer",
    image: "/logo/Shibaccus.png?height=400&width=400",
    bio: "Senior developer with 8+ years of experience in full-stack development and system architecture.",
    skills: ["Web Development", "System Architecture", "Database Design"],
  },
  {
    name: "VoxDroid Beta",
    role: "Founder & UI/UX Specialist",
    image: "/logo/Shibaccus.png?height=400&width=400",
    bio: "Creative designer with expertise in creating intuitive and engaging user experiences across multiple platforms.",
    skills: ["UI/UX Design", "Frontend Development", "User Research"],
  },
  {
    name: "VoxDroid Gamma",
    role: "Founder & Backend Developer",
    image: "/logo/Shibaccus.png?height=400&width=400",
    bio: "Infrastructure expert focused on robust backend systems, cloud architecture, and API development.",
    skills: ["Backend Development", "API Design", "Cloud Infrastructure"],
  },
]

export default function AboutPage() {
  return (
    <PageTransition>
      <main className="min-h-screen py-20">
        <div className="container mx-auto px-4 md:px-6">
          <AnimateInView>
            <div className="text-center mb-16">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary mb-4">About Us</div>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl silver-text mb-4">
                Meet the VoxDroid Team
              </h1>
              <p className="max-w-[800px] mx-auto text-muted-foreground md:text-xl/relaxed">
                We are an international team of developers based in Tokyo, Japan, dedicated to creating innovative
                digital solutions for clients worldwide.
              </p>
            </div>
          </AnimateInView>

          <AnimateInView delay={0.1}>
            <div className="grid gap-10 md:grid-cols-3 mb-20">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                >
                  <Card className="bg-card/30 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 overflow-hidden h-full rounded-xl">
                    <CardContent className="p-0">
                      <div className="relative aspect-square overflow-hidden">
                        <Image
                          src={member.image || "/logo/Shibaccus.png"}
                          alt={member.name}
                          width={400}
                          height={400}
                          className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/40 to-transparent"></div>
                      </div>
                      <div className="p-6 relative z-10">
                        <h3 className="text-xl font-bold mb-1 text-foreground">{member.name}</h3>
                        <p className="text-primary text-sm mb-3">{member.role}</p>
                        <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
                        <div className="flex flex-wrap gap-2 mb-2">
                          {member.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="inline-flex items-center rounded-full bg-primary/10 px-2 py-1 text-xs text-primary"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </AnimateInView>

          <AnimateInView delay={0.2}>
            <div className="grid gap-12 lg:grid-cols-2 mb-20">
              <div className="flex flex-col justify-center space-y-6">
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold tracking-tighter silver-text">Our Story</h2>
                  <p className="text-muted-foreground">
                    Founded by three passionate Computer Science students from Laguna State Polytechnic University in
                    the Philippines, Shibaccus began as a collaborative project to apply our academic knowledge to
                    real-world challenges.
                  </p>
                  <p className="text-muted-foreground">
                    What started as a university project quickly evolved into a dedicated team committed to delivering
                    innovative digital solutions. We combine our diverse skills in development, design, and
                    problem-solving to create impactful technology that makes a difference.
                  </p>
                  <p className="text-muted-foreground">
                    Today, we continue to grow while maintaining our core values of innovation, quality, and
                    user-centered design.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold">Our Values</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>Innovation-driven solutions for modern challenges</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>User-centered design in everything we create</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>Quality and attention to detail in all our work</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span>Continuous learning and professional growth</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative flex items-center justify-center lg:justify-end">
                <motion.div
                  className="relative h-[450px] w-[350px] overflow-hidden rounded-lg border border-primary/30 bg-card/30 backdrop-blur-sm"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                >
                  <Image
                    src="/logo/Shibaccus.png?height=900&width=700"
                    alt="Our Team"
                    width={700}
                    height={900}
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background to-transparent p-6">
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold">Shibaccus Team</h3>
                      <p className="text-sm text-primary">Innovating Together</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </AnimateInView>

          <AnimateInView delay={0.3}>
            <div className="mb-20">
              <h2 className="text-3xl font-bold mb-8 text-center text-foreground">Our Global Experience</h2>
              <Card className="bg-card/30 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 rounded-xl">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="relative w-32 h-32 md:w-48 md:h-48 flex-shrink-0 rounded-full overflow-hidden border-4 border-primary/20">
                      <Image
                        src="/logo/Shibaccus.png?height=200&width=200"
                        alt="Tokyo Skyline"
                        width={200}
                        height={200}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Tokyo, Japan</h3>
                      <p className="text-primary mb-4">International Development Hub</p>
                      <p className="text-muted-foreground mb-4">
                        Based in the vibrant tech hub of Tokyo, our team brings together diverse perspectives and global
                        expertise to deliver cutting-edge solutions for clients around the world.
                      </p>
                      <p className="text-muted-foreground">
                        Our international experience spans multiple industries and technologies, allowing us to approach
                        each project with a unique blend of cultural awareness and technical innovation.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </AnimateInView>

          <AnimateInView delay={0.4}>
            <div className="text-center mb-20">
              <h2 className="text-3xl font-bold mb-4 silver-text">Our Skills</h2>
              <p className="max-w-[800px] mx-auto text-muted-foreground mb-10">
                As Computer Science students, we've developed a diverse set of technical skills that we apply to our
                projects.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { name: "Web Development", level: 90 },
                  { name: "UI/UX Design", level: 85 },
                  { name: "Mobile Development", level: 80 },
                  { name: "Database Design", level: 85 },
                  { name: "Cloud Services", level: 75 },
                  { name: "API Development", level: 85 },
                  { name: "System Architecture", level: 80 },
                  { name: "Problem Solving", level: 90 },
                ].map((skill, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  >
                    <Card className="bg-card/30 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 neon-border">
                      <CardContent className="p-6">
                        <h3 className="font-medium mb-2">{skill.name}</h3>
                        <div className="w-full bg-background/50 h-2 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-primary"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            transition={{ duration: 1, delay: index * 0.1 }}
                            viewport={{ once: true }}
                          />
                        </div>
                        <div className="text-right text-sm text-primary mt-1">{skill.level}%</div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimateInView>

          <AnimateInView delay={0.5}>
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4 silver-text">Let's Work Together</h2>
              <p className="max-w-[600px] mx-auto text-muted-foreground mb-8">
                Have a project in mind? We'd love to hear about it and discuss how we can help bring your vision to
                life.
              </p>
              <Link href="/contact">
                <Button size="lg" className="neon-glow">
                  <Mail className="mr-2 h-5 w-5" />
                  Contact Us
                </Button>
              </Link>
            </div>
          </AnimateInView>
        </div>
      </main>
    </PageTransition>
  )
}

