import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export default function About() {
  return (
    <section id="about" className="py-20 bg-secondary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">About Us</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Passionate Team Dedicated to Excellence
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                With over 5 years of experience in the industry, we specialize in delivering high-quality solutions that
                help businesses grow and succeed in the digital landscape.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="bg-card/50 backdrop-blur-sm">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="text-4xl font-bold text-primary">5+</div>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur-sm">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="text-4xl font-bold text-primary">100+</div>
                  <p className="text-sm text-muted-foreground">Projects Completed</p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur-sm">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="text-4xl font-bold text-primary">50+</div>
                  <p className="text-sm text-muted-foreground">Happy Clients</p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur-sm">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="text-4xl font-bold text-primary">10+</div>
                  <p className="text-sm text-muted-foreground">Awards Won</p>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Dedicated to delivering projects on time and within budget</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Committed to clear communication throughout the project</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Focused on creating solutions that drive results</span>
              </div>
            </div>
            <div>
              <Button
                size="lg"
                className="mt-4 focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background"
              >
                Download Our Portfolio
              </Button>
            </div>
          </div>
          <div className="relative flex items-center justify-center lg:justify-end">
            <div className="relative h-[450px] w-[350px] overflow-hidden rounded-lg border border-border/50 bg-card/50 backdrop-blur-sm">
              <Image src="/logo/Shibaccus.png?height=900&width=700" alt="About Us" fill className="object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background to-transparent p-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold">Shibaccus Team</h3>
                  <p className="text-sm text-primary">Tech Professionals</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

