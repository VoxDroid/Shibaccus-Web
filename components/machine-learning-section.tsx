"use client"

import { AnimateInView } from "./animate-in-view"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Brain, LineChart, Database, Bot, Cpu, BarChart } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function MachineLearningSection() {
  const mlServices = [
    {
      title: "Predictive Analytics",
      description:
        "We develop custom predictive models to forecast trends, behaviors, and outcomes based on historical data.",
      icon: <LineChart className="h-10 w-10 text-primary" />,
    },
    {
      title: "Computer Vision",
      description:
        "Our computer vision solutions enable machines to interpret and understand visual information from the world.",
      icon: <Brain className="h-10 w-10 text-primary" />,
    },
    {
      title: "Natural Language Processing",
      description:
        "We build NLP systems that understand, interpret, and generate human language for various applications.",
      icon: <Bot className="h-10 w-10 text-primary" />,
    },
    {
      title: "Data Mining",
      description:
        "Our data mining techniques extract valuable patterns and insights from large datasets to drive decision-making.",
      icon: <Database className="h-10 w-10 text-primary" />,
    },
    {
      title: "Deep Learning",
      description:
        "We implement neural networks and deep learning models to solve complex problems with high accuracy.",
      icon: <Cpu className="h-10 w-10 text-primary" />,
    },
    {
      title: "Business Intelligence",
      description:
        "Our BI solutions transform raw data into meaningful insights through interactive dashboards and reports.",
      icon: <BarChart className="h-10 w-10 text-primary" />,
    },
  ]

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-40 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 md:px-6">
        <AnimateInView>
          <div className="text-center mb-12">
            <motion.div
              className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary tag mb-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              AI & Machine Learning
            </motion.div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl silver-text mb-4">
              Intelligent Solutions for Complex Problems
            </h2>
            <p className="max-w-[800px] mx-auto text-muted-foreground">
              We harness the power of artificial intelligence and machine learning to create intelligent systems that
              learn, adapt, and deliver exceptional results.
            </p>
          </div>
        </AnimateInView>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {mlServices.map((service, index) => (
            <AnimateInView key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 10 }}
                className="h-full"
              >
                <Card className="glass-card h-full border-primary/10 hover:border-primary/30 focus-within:ring-2 focus-within:ring-primary/50 focus-within:ring-offset-2 focus-within:ring-offset-background">
                  <CardContent className="p-6 flex flex-col h-full">
                    <motion.div
                      className="mb-4 rounded-full bg-primary/10 p-3 w-fit"
                      whileHover={{ scale: 1.1, boxShadow: "0 0 15px 5px rgba(200, 40, 60, 0.3)" }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {service.icon}
                    </motion.div>
                    <h3 className="text-xl font-bold mb-2 service-title transition-colors">{service.title}</h3>
                    <p className="text-muted-foreground flex-grow">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimateInView>
          ))}
        </div>

        <AnimateInView delay={0.3}>
          <div className="text-center">
            <Link href="/services">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 neon-glow focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background"
              >
                Explore All ML Services
              </Button>
            </Link>
          </div>
        </AnimateInView>
      </div>
    </section>
  )
}

