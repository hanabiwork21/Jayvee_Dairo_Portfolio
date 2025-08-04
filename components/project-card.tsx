"use client"

import Link from "next/link"
import { ExternalLink } from "lucide-react"
import { motion } from "framer-motion"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { HoverScale } from "@/components/motion-wrapper"

interface ProjectCardProps {
  title: string
  description: string
  image: string
  tags: string[]
  link: string
}

export default function ProjectCard({ title, description, image, tags, link }: ProjectCardProps) {
  return (
    <HoverScale>
      <Card className="overflow-hidden transition-all hover:shadow-lg h-full flex flex-col">
        <div className="aspect-video w-full overflow-hidden">
          <motion.img
            src={image || "/placeholder.svg"}
            alt={title}
            className="h-full w-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />
        </div>
        <CardContent className="p-4 flex-1 flex flex-col">
          <div className="space-y-2 flex-1 flex flex-col">
            <div className="flex items-center justify-between">
              <h3 className="font-bold line-clamp-1">{title}</h3>
              <Link
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                <motion.div whileHover={{ rotate: 15 }} transition={{ duration: 0.2 }}>
                  <ExternalLink className="h-4 w-4" />
                  <span className="sr-only">Visit project</span>
                </motion.div>
              </Link>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-3 flex-1">{description}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {tags.map((tag) => (
                <motion.div key={tag} whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
                  <Badge variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </HoverScale>
  )
}
