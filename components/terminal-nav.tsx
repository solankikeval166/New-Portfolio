"use client"

import { motion } from "framer-motion"

interface TerminalNavProps {
  activeSection: string
}

export default function TerminalNav({ activeSection }: TerminalNavProps) {
  const sections = [
    { id: "home", label: "home.py", path: "~/portfolio/" },
    { id: "about", label: "about.md", path: "~/portfolio/" },
    { id: "projects", label: "projects/", path: "~/portfolio/" },
    { id: "experience", label: "experience.json", path: "~/portfolio/" },
    { id: "skills", label: "skills.yml", path: "~/portfolio/" },
    { id: "contact", label: "contact.sh", path: "~/portfolio/" },
  ]

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-40 bg-[#111111]/90 backdrop-blur-sm border-b border-[#00ffff]/20"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center h-12 space-x-1">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`px-3 py-1 text-sm font-mono transition-colors relative ${
                activeSection === section.id
                  ? "bg-[#1a1a1a] text-[#00ffff] border-t-2 border-[#00ffff]"
                  : "text-[#e5e5e5] hover:text-[#00ffff] hover:bg-[#1a1a1a]/50"
              }`}
            >
              <span className="text-[#00ffff]/60">{section.path}</span>
              {section.label}
              {activeSection === section.id && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1 }}
                  className="ml-1 text-[#00ffff]"
                >
                  |
                </motion.span>
              )}
            </button>
          ))}
        </div>
      </div>
    </motion.nav>
  )
}
