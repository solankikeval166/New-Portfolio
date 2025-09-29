"use client"

import { motion } from "framer-motion"
import { useState } from "react"

export default function AboutSection() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)

  const skills = [
    { name: "Python", level: 95, category: "Programming" },
    { name: "TensorFlow", level: 90, category: "DL/ML" },
    { name: "Keras", level: 88, category: "DL/ML" },
    { name: "Scikit-learn", level: 92, category: "DL/ML" },
    { name: "LangChain", level: 85, category: "GenAI" },
    { name: "FastAPI", level: 88, category: "Backend/API" },
    { name: "Docker", level: 85, category: "Cloud/MLOps" },
    { name: "AWS", level: 80, category: "Cloud/MLOps" },
    { name: "PostgreSQL", level: 85, category: "Databases" },
    { name: "Java", level: 75, category: "Programming" },
  ]

  return (
    <section className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-[#00ffff] mb-4 font-mono">{">"} System Overview</h2>
          <div className="text-[#00ffff]/60 font-mono text-sm mb-2">~/portfolio/about.md</div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-6">
              <h3 className="text-xl text-[#00ff41] mb-4 font-mono">Model Card</h3>
              <div className="space-y-3 text-[#e5e5e5] font-mono text-sm">
                <div className="flex justify-between">
                  <span>Architecture:</span>
                  <span className="text-[#00ffff]">Human Neural Network</span>
                </div>
                <div className="flex justify-between">
                  <span>Training Data:</span>
                  <span className="text-[#00ffff]">2+ years experience</span>
                </div>
                <div className="flex justify-between">
                  <span>Specialization:</span>
                  <span className="text-[#00ffff]">Deep Learning & GenAI</span>
                </div>
                <div className="flex justify-between">
                  <span>Education:</span>
                  <span className="text-[#00ffff]">B.Tech CSE (CHARUSAT)</span>
                </div>
                <div className="flex justify-between">
                  <span>Performance:</span>
                  <span className="text-[#00ff41]">Production Ready</span>
                </div>
              </div>
            </div>

            <div className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-6">
              <h3 className="text-xl text-[#00ff41] mb-4 font-mono">Description</h3>
              <p className="text-[#e5e5e5] leading-relaxed">
                A highly motivated and self-driven AI engineer with 2 years of hands-on experience in Deep Learning and
                Machine Learning, particularly in the medical domain. Skilled in building scalable AI solutions using
                Python, TensorFlow, and NLP libraries, with experience in deploying cloud-based applications. Known for
                strong problem solving and communication skills, with the ability to multitask in fast-paced
                environments and collaborate across teams. Passionate about driving innovation and contributing to
                impactful projects.
              </p>
            </div>

            <div className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-6">
              <h3 className="text-xl text-[#00ff41] mb-4 font-mono">Education</h3>
              <div className="space-y-4 text-[#e5e5e5]">
                <div>
                  <h4 className="text-[#00ffff] font-mono">B.Tech in Computer Engineering</h4>
                  <p className="text-sm">Charotar University of Science and Technology (CHARUSAT)</p>
                  <p className="text-sm text-[#00ffff]/60">2021 – 2025 | CGPA: 8.5</p>
                </div>
                <div>
                  <h4 className="text-[#00ffff] font-mono">Higher Secondary Education</h4>
                  <p className="text-sm">Royal Science School, Rajkot</p>
                  <p className="text-sm text-[#00ffff]/60">2019 – 2021 | Percentage: 91.5%</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-6">
              <h3 className="text-xl text-[#00ff41] mb-4 font-mono">Performance Metrics</h3>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="cursor-pointer"
                    onMouseEnter={() => setSelectedSkill(skill.name)}
                    onMouseLeave={() => setSelectedSkill(null)}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[#e5e5e5] font-mono text-sm">{skill.name}</span>
                      <span className="text-[#00ffff] font-mono text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-[#1a1a1a] rounded-full h-2 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${
                          selectedSkill === skill.name ? "bg-[#00ff41]" : "bg-[#00ffff]"
                        }`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                      />
                    </div>
                    <div className="text-[#00ffff]/60 text-xs mt-1 font-mono">{skill.category}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
