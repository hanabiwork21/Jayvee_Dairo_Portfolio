"use client"

import Link from "next/link"
import { Github, Facebook, Mail } from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import ProjectCard from "@/components/project-card"
import SkillBadge from "@/components/skill-badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { FadeIn, ScaleIn, StaggerContainer, StaggerItem } from "@/components/motion-wrapper"
import ResumeButton from "@/components/resume-button"
import MobileNav from "@/components/mobile-nav"
import ScrollToTop from "@/components/scroll-to-top"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <motion.header
        className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <motion.span
                className="font-bold text-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Portfolio
              </motion.span>
            </Link>
            <nav className="ml-6 hidden md:flex items-center space-x-6 text-sm font-medium">
              <StaggerContainer className="flex items-center space-x-6" childrenDelay={0.1} delay={0.3}>
                <StaggerItem>
                  <Link href="#about" className="transition-colors hover:text-foreground/80">
                    About
                  </Link>
                </StaggerItem>
                <StaggerItem>
                  <Link href="#skills" className="transition-colors hover:text-foreground/80">
                    Skills
                  </Link>
                </StaggerItem>
                <StaggerItem>
                  <Link href="#projects" className="transition-colors hover:text-foreground/80">
                    Projects
                  </Link>
                </StaggerItem>
                <StaggerItem>
                  <Link href="#contact" className="transition-colors hover:text-foreground/80">
                    Contact
                  </Link>
                </StaggerItem>
              </StaggerContainer>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2">
              <ThemeToggle />
              <Button asChild>
                <Link href="#contact">Contact Me</Link>
              </Button>
            </div>
            <MobileNav resumeUrl="/resume.pdf" />
          </div>
        </div>
      </motion.header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-8 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_500px]">
              <div className="flex flex-col justify-center space-y-4">
                <FadeIn direction="up" delay={0.2}>
                  <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-6xl/none">
                      Hi, I'm <span className="text-primary">Jayvee Dairo</span>
                    </h1>
                    <p className="max-w-[600px] text-muted-foreground text-lg md:text-xl">
                      A passionate web developer with a focus on creating beautiful, functional, and user-friendly
                      websites.
                    </p>
                  </div>
                </FadeIn>
                <FadeIn direction="up" delay={0.4}>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild>
                      <Link href="#projects">View My Work</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="#contact">Get In Touch</Link>
                    </Button>
                    <ResumeButton resumeUrl="/resume.pdf" variant="secondary" />
                  </div>
                </FadeIn>
                <FadeIn direction="up" delay={0.6}>
                  <div className="flex gap-4">
                    <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
                      <Link href="https://github.com/hanabiwork21" target="_blank" rel="noopener noreferrer">
                        <Button variant="ghost" size="icon">
                          <Github className="h-5 w-5" />
                          <span className="sr-only">GitHub</span>
                        </Button>
                      </Link>
                    </motion.div>
                    <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
                      <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                        <Button variant="ghost" size="icon">
                          <Facebook className="h-5 w-5" />
                          <span className="sr-only">Facebook</span>
                        </Button>
                      </Link>
                    </motion.div>
                    <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
                      <Link href="mailto:your.email@example.com">
                        <Button variant="ghost" size="icon">
                          <Mail className="h-5 w-5" />
                          <span className="sr-only">Email</span>
                        </Button>
                      </Link>
                    </motion.div>
                  </div>
                </FadeIn>
              </div>
              <ScaleIn delay={0.5} className="flex items-center justify-center order-first lg:order-last">
                <motion.img
                  src="/placeholder.svg?height=400&width=400"
                  alt="Profile"
                  width={400}
                  height={400}
                  className="aspect-square w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[350px] md:h-[350px] lg:w-[400px] lg:h-[400px] overflow-hidden rounded-full object-cover border-4 border-border"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "reverse",
                    ease: "easeInOut",
                  }}
                />
              </ScaleIn>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <FadeIn direction="up">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">About Me</h2>
                  <p className="mx-auto max-w-[700px] text-muted-foreground text-base md:text-xl">
                    I'm a web developer with 3+ years of experience building modern web applications.
                  </p>
                </div>
              </FadeIn>
              <div className="mx-auto max-w-3xl space-y-4 text-left">
                <FadeIn direction="up" delay={0.2}>
                  <p className="text-base sm:text-lg">
                    I specialize in creating responsive, user-friendly websites using modern technologies like React,
                    Next.js, and Tailwind CSS. My journey in web development started when I built my first website for a
                    local business, and I've been passionate about creating digital experiences ever since.
                  </p>
                </FadeIn>
                <FadeIn direction="up" delay={0.3}>
                  <p className="text-base sm:text-lg">
                    When I'm not coding, you can find me hiking in the mountains, reading science fiction, or
                    experimenting with new recipes in the kitchen. I believe that diverse interests help fuel creativity
                    in my development work.
                  </p>
                </FadeIn>
                <FadeIn direction="up" delay={0.4}>
                  <p className="text-base sm:text-lg">
                    I'm always open to new opportunities and collaborations. Feel free to reach out if you'd like to
                    work together!
                  </p>
                </FadeIn>
                <FadeIn direction="up" delay={0.5} className="pt-4 flex justify-center md:justify-start">
                  <ResumeButton resumeUrl="/resume.pdf" />
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <FadeIn direction="up">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Skills</h2>
                  <p className="mx-auto max-w-[700px] text-muted-foreground text-base md:text-xl">
                    Technologies and tools I work with
                  </p>
                </div>
              </FadeIn>
              <StaggerContainer
                className="mx-auto grid max-w-3xl grid-cols-1 xs:grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
                delay={0.2}
                childrenDelay={0.05}
              >
                <StaggerItem>
                  <SkillBadge name="Python" level={50} />
                </StaggerItem>
                <StaggerItem>
                  <SkillBadge name="Php" level={30} />
                </StaggerItem>
                <StaggerItem>
                  <SkillBadge name="C++" level={50} />
                </StaggerItem>
                <StaggerItem>
                  <SkillBadge name="JavaScript" level={75} />
                </StaggerItem>
                <StaggerItem>
                  <SkillBadge name="React" level={75} />
                </StaggerItem>
                <StaggerItem>
                  <SkillBadge name="Next.js" level={70} />
                </StaggerItem>
                <StaggerItem>
                  <SkillBadge name="Node.js" level={50} />
                </StaggerItem>
                <StaggerItem>
                  <SkillBadge name="Git" level={50} />
                </StaggerItem>
              </StaggerContainer>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <FadeIn direction="up">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Projects</h2>
                  <p className="mx-auto max-w-[700px] text-muted-foreground text-base md:text-xl">
                    Some of my recent work
                  </p>
                </div>
              </FadeIn>
              <StaggerContainer
                className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                delay={0.2}
                childrenDelay={0.1}
              >
                <StaggerItem>
                  <ProjectCard
                    title="Certificate Maker"
                    description="A fully responsive e-commerce platform built with Next.js and Stripe integration."
                    image="/certificate_maker.svg"
                    tags={["Next.js", "React", "Tailwind CSS"]}
                    link="https://certificate-maker-three.vercel.app/"
                  />
                </StaggerItem>
                <StaggerItem>
                  <ProjectCard
                    title="Quiz-Bee Information System"
                    description="Test your knowledge and have fun!"
                    image="/quiz-bee.svg"
                    tags={["Html", "Tailwind CSS", "Firebase"]}
                    link="https://hanabiwork21.github.io/Quiz-Bee/"
                  />
                </StaggerItem>
                <StaggerItem>
                  <ProjectCard
                    title="Sneaky Events Team"
                    description="Offer Gaming Tournament for Everyone."
                    image="/sneakyweb.svg"
                    tags={["Html", "CSS", "JavaScript"]}
                    link="https://example.com"
                  />
                </StaggerItem>
                <StaggerItem>
                  <ProjectCard
                    title="Weather App"
                    description="A weather dashboard that displays current and forecasted weather data."
                    image="/weather_app.svg"
                    tags={["Html", "CSS", "JavaScript", "Weather API"]}
                    link="https://hanabiwork21.github.io/Weather-App/"
                  />
                </StaggerItem>
                <StaggerItem>
                  <ProjectCard
                    title="Recipe Finder"
                    description="An application that helps users find recipes based on ingredients they have."
                    image="/placeholder.svg?height=300&width=400"
                    tags={["React", "API Integration", "Responsive Design"]}
                    link="https://example.com"
                  />
                </StaggerItem>
                <StaggerItem>
                  <ProjectCard
                    title="Love Letter"
                    description="A love letter for your love one."
                    image="/love_letter.svg"
                    tags={["Next.js", "TailwindCSS"]}
                    link="https://love-letter-ivory.vercel.app/"
                  />
                </StaggerItem>
              </StaggerContainer>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <FadeIn direction="up">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Get In Touch</h2>
                  <p className="mx-auto max-w-[700px] text-muted-foreground text-base md:text-xl">
                    Interested in working together? Feel free to reach out!
                  </p>
                </div>
              </FadeIn>
              <div className="mx-auto grid w-full max-w-3xl gap-6 md:grid-cols-2">
                <FadeIn direction="left" delay={0.2}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex flex-col items-center space-y-4">
                        <Mail className="h-12 w-12 text-primary" />
                        <h3 className="text-xl font-bold">Email</h3>
                        <p className="text-muted-foreground">su8403335@gmail.com</p>
                        <Button asChild variant="outline">
                          <Link href="mailto:your.email@example.com">Send Email</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </FadeIn>
                <FadeIn direction="right" delay={0.2}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex flex-col items-center space-y-4">
                        <Facebook className="h-12 w-12 text-primary" />
                        <h3 className="text-xl font-bold">Facebook</h3>
                        <p className="text-muted-foreground">Connect with me</p>
                        <Button asChild variant="outline">
                          <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                            View Profile
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </FadeIn>
              </div>
              <FadeIn direction="up" delay={0.4} className="w-full max-w-3xl pt-6">
                <Card>
                  <CardContent className="p-6">
                    <form className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <label
                            htmlFor="name"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            Name
                          </label>
                          <input
                            id="name"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="Your name"
                          />
                        </div>
                        <div className="space-y-2">
                          <label
                            htmlFor="email"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            Email
                          </label>
                          <input
                            id="email"
                            type="email"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="Your email"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="subject"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Subject
                        </label>
                        <input
                          id="subject"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Subject"
                        />
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="message"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Message
                        </label>
                        <textarea
                          id="message"
                          className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Your message"
                        />
                      </div>
                      <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                        <Button type="submit" className="w-full">
                          Send Message
                        </Button>
                      </motion.div>
                    </form>
                  </CardContent>
                </Card>
              </FadeIn>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t py-6">
        <div className="container px-4 md:px-6 flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {new Date().getFullYear()} hanabiwork21. All rights reserved.
          </p>
          <div className="flex gap-4">
            <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
              <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="icon">
                  <Github className="h-4 w-4" />
                  <span className="sr-only">GitHub</span>
                </Button>
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
              <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="icon">
                  <Facebook className="h-4 w-4" />
                  <span className="sr-only">Facebook</span>
                </Button>
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
              <Link href="mailto:your.email@example.com">
                <Button variant="ghost" size="icon">
                  <Mail className="h-4 w-4" />
                  <span className="sr-only">Email</span>
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </footer>

      {/* Scroll to top button */}
      <ScrollToTop />
    </div>
  )
}
