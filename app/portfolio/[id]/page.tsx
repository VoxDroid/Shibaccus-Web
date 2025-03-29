import { PageTransition } from "@/components/page-transition"
import { AnimateInView } from "@/components/animate-in-view"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, ExternalLink, Calendar, User, Tag, Clock } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

// This would typically come from a database or API
const projectDetails = {
  id: 1,
  title: "E-commerce Website Redesign",
  client: "Fashion Boutique",
  category: "Web Development",
  date: "June 2023",
  duration: "8 weeks",
  image: "/logo/Shibaccus.png?height=600&width=1200",
  gallery: [
    "/logo/Shibaccus.png?height=600&width=800",
    "/logo/Shibaccus.png?height=600&width=800",
    "/logo/Shibaccus.png?height=600&width=800",
    "/logo/Shibaccus.png?height=600&width=800",
  ],
  description:
    "A complete redesign of an e-commerce website for a fashion boutique, focusing on improving user experience, mobile responsiveness, and conversion rates. The project included a custom product filtering system, integrated payment gateways, and an intuitive admin dashboard.",
  challenge:
    "The client's previous website was outdated, not mobile-friendly, and had a high cart abandonment rate. They needed a modern, responsive design that would showcase their products effectively and streamline the checkout process.",
  solution:
    "We developed a custom e-commerce solution using Next.js and TypeScript, with a focus on performance and user experience. The new design features a clean, intuitive interface with advanced filtering options, high-quality product imagery, and a streamlined checkout process. The admin dashboard allows for easy product management and order tracking.",
  results:
    "The redesigned website resulted in a 40% increase in mobile conversions, a 25% reduction in cart abandonment, and a 35% increase in average order value. The client also reported significant time savings in managing their inventory and processing orders.",
  technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "Sanity CMS", "Vercel"],
  testimonial: {
    content:
      "Working with this team was an absolute pleasure. They took the time to understand our business needs and delivered a website that exceeded our expectations. The new design has significantly improved our online sales and made managing our store much easier.",
    author: "Sarah Johnson",
    role: "Owner, Fashion Boutique",
  },
  liveUrl: "#",
}

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  return (
    <PageTransition>
      <main className="min-h-screen bg-background">
        <section className="py-20">
          <div className="container mx-auto px-4 md:px-6">
            <AnimateInView>
              <Link
                href="/#portfolio"
                className="inline-flex items-center text-primary hover:text-primary/80 mb-8 group focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background"
              >
                <ArrowLeft className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                Back to Portfolio
              </Link>
            </AnimateInView>

            <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
              <div>
                <AnimateInView>
                  <div className="relative aspect-video overflow-hidden rounded-lg mb-8">
                    <Image
                      src={projectDetails.image || "/logo/Shibaccus.png"}
                      alt={projectDetails.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </AnimateInView>

                <AnimateInView delay={0.1}>
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">
                    {projectDetails.title}
                  </h1>
                </AnimateInView>

                <AnimateInView delay={0.2}>
                  <Tabs defaultValue="overview" className="mt-8">
                    <TabsList className="mb-6">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="challenge">Challenge</TabsTrigger>
                      <TabsTrigger value="solution">Solution</TabsTrigger>
                      <TabsTrigger value="results">Results</TabsTrigger>
                    </TabsList>
                    <TabsContent value="overview" className="text-muted-foreground space-y-4">
                      <p>{projectDetails.description}</p>
                    </TabsContent>
                    <TabsContent value="challenge" className="text-muted-foreground space-y-4">
                      <p>{projectDetails.challenge}</p>
                    </TabsContent>
                    <TabsContent value="solution" className="text-muted-foreground space-y-4">
                      <p>{projectDetails.solution}</p>
                    </TabsContent>
                    <TabsContent value="results" className="text-muted-foreground space-y-4">
                      <p>{projectDetails.results}</p>
                    </TabsContent>
                  </Tabs>
                </AnimateInView>

                <AnimateInView delay={0.3}>
                  <h2 className="text-2xl font-bold mt-12 mb-6">Project Gallery</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {projectDetails.gallery.map((image, index) => (
                      <div key={index} className="relative aspect-video overflow-hidden rounded-lg">
                        <Image
                          src={image || "/logo/Shibaccus.png"}
                          alt={`Project image ${index + 1}`}
                          fill
                          className="object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                </AnimateInView>

                <AnimateInView delay={0.4}>
                  <h2 className="text-2xl font-bold mt-12 mb-6">Technologies Used</h2>
                  <div className="flex flex-wrap gap-2">
                    {projectDetails.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </AnimateInView>
              </div>

              <div>
                <AnimateInView delay={0.2}>
                  <Card className="bg-card/50 backdrop-blur-sm border-primary/10 mb-8 focus-within:ring-2 focus-within:ring-primary/50 focus-within:ring-offset-2 focus-within:ring-offset-background">
                    <CardContent className="p-6 space-y-4">
                      <h3 className="text-xl font-bold mb-4">Project Details</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <User className="h-5 w-5 text-primary" />
                          <span className="font-medium">Client:</span>
                          <span className="text-muted-foreground">{projectDetails.client}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Tag className="h-5 w-5 text-primary" />
                          <span className="font-medium">Category:</span>
                          <span className="text-muted-foreground">{projectDetails.category}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-5 w-5 text-primary" />
                          <span className="font-medium">Date:</span>
                          <span className="text-muted-foreground">{projectDetails.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-5 w-5 text-primary" />
                          <span className="font-medium">Duration:</span>
                          <span className="text-muted-foreground">{projectDetails.duration}</span>
                        </div>
                      </div>
                      <div className="pt-4">
                        <a href={projectDetails.liveUrl} target="_blank" rel="noopener noreferrer">
                          <Button className="w-full group focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background">
                            <span>View Live Site</span>
                            <ExternalLink className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                          </Button>
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </AnimateInView>

                <AnimateInView delay={0.3}>
                  <Card className="bg-card/50 backdrop-blur-sm border-primary/10 focus-within:ring-2 focus-within:ring-primary/50 focus-within:ring-offset-2 focus-within:ring-offset-background">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-4">Client Testimonial</h3>
                      <div className="space-y-4">
                        <p className="text-muted-foreground italic">"{projectDetails.testimonial.content}"</p>
                        <div>
                          <p className="font-medium">{projectDetails.testimonial.author}</p>
                          <p className="text-sm text-muted-foreground">{projectDetails.testimonial.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </AnimateInView>

                <AnimateInView delay={0.4}>
                  <div className="mt-8">
                    <h3 className="text-xl font-bold mb-4">Interested in a similar project?</h3>
                    <p className="text-muted-foreground mb-4">
                      Let's discuss how we can help bring your vision to life.
                    </p>
                    <Link href="#contact">
                      <Button className="w-full bg-primary hover:bg-primary/90 focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background">
                        Contact Us
                      </Button>
                    </Link>
                  </div>
                </AnimateInView>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  )
}

