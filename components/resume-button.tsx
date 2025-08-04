"use client"

import { FileDown } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface ResumeButtonProps {
  resumeUrl: string
  className?: string
  variant?: "default" | "outline" | "secondary" | "ghost" | "link" | "destructive"
  size?: "default" | "sm" | "lg" | "icon"
}

export default function ResumeButton({
  resumeUrl,
  className = "",
  variant = "default",
  size = "default",
}: ResumeButtonProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={className}>
            <Button variant={variant} size={size} className="group" asChild>
              <a href={resumeUrl} download="YourName_Resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileDown className="mr-2 h-4 w-4 group-hover:animate-bounce" />
                Download CV
              </a>
            </Button>
          </motion.div>
        </TooltipTrigger>
        <TooltipContent>
          <p>Download my resume (PDF)</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
