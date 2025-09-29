"use client"

import { motion } from "framer-motion"
import { useState } from "react"

export default function SkillsSection() {
  const [selectedLayer, setSelectedLayer] = useState<string | null>(null)

  const skillLayers = [
    {
      id: "programming",
      name: "Programming Languages",
      skills: ["Python", "Java", "C++", "SQL"],
      color: "#00ffff",
      description: "Core programming languages and database querying",
    },
    {
      id: "ml_dl",
      name: "ML/DL Frameworks",
      skills: ["TensorFlow", "Keras", "Scikit-learn", "Transformers", "NLTK"],
      color: "#00ff41",
      description: "Machine learning and deep learning model development",
    },
    {
      id: "genai",
      name: "GenAI & LLM",
      skills: ["LangChain", "LangGraph", "OpenAI", "Hugging Face", "Vertex AI"],
      color: "#ff6b6b",
      description: "Generative AI and large language model integration",
    },
    {
      id: "cloud_ops",
      name: "Cloud & MLOps",
      skills: ["Docker", "Kubernetes", "Nginx", "AWS", "GCP", "Azure"],
      color: "#ffd93d",
      description: "Cloud deployment and MLOps infrastructure",
    },
    {
      id: "backend",
      name: "Backend & APIs",
      skills: ["Flask", "FastAPI", "Postman", "Swagger UI", "Apache Airflow"],
      color: "#ff9500",
      description: "API development and workflow orchestration",
    },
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
          <h2 className="text-3xl font-bold text-[#00ffff] mb-4 font-mono">{">"} Model Architecture</h2>
          <div className="text-[#00ffff]/60 font-mono text-sm mb-2">~/portfolio/skills.yml</div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Architecture Diagram */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-6"
          >
            <h3 className="text-xl text-[#00ff41] mb-6 font-mono">Neural Architecture</h3>
            <div className="space-y-8">
              {skillLayers.map((layer, index) => (
                <motion.div
                  key={layer.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className={`relative cursor-pointer transition-all duration-300 ${
                    selectedLayer === layer.id ? "scale-105" : ""
                  }`}
                  onClick={() => setSelectedLayer(selectedLayer === layer.id ? null : layer.id)}
                >
                  <div
                    className={`border-2 rounded-lg p-4 ${
                      selectedLayer === layer.id
                        ? `border-[${layer.color}] shadow-lg`
                        : "border-[#00ffff]/20 hover:border-[#00ffff]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-mono font-bold" style={{ color: layer.color }}>
                        {layer.name}
                      </h4>
                      <span className="text-[#00ffff] font-mono text-sm">
                        {selectedLayer === layer.id ? "[-]" : "[+]"}
                      </span>
                    </div>

                    <p className="text-[#e5e5e5]/60 text-sm mb-3">{layer.description}</p>

                    {/* Layer visualization */}
                    <div className="flex justify-center space-x-2 mb-3">
                      {Array.from({ length: layer.skills.length }).map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: layer.color }}
                          animate={{
                            scale: selectedLayer === layer.id ? [1, 1.2, 1] : 1,
                            opacity: selectedLayer === layer.id ? [0.5, 1, 0.5] : 0.7,
                          }}
                          transition={{
                            duration: 2,
                            repeat: selectedLayer === layer.id ? Number.POSITIVE_INFINITY : 0,
                            delay: i * 0.1,
                          }}
                        />
                      ))}
                    </div>

                    {selectedLayer === layer.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="border-t border-[#00ffff]/10 pt-3"
                      >
                        <div className="flex flex-wrap gap-2">
                          {layer.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-1 rounded text-xs font-mono"
                              style={{
                                backgroundColor: `${layer.color}20`,
                                color: layer.color,
                              }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Connection lines */}
                  {index < skillLayers.length - 1 && (
                    <div className="flex justify-center mt-4">
                      <div className="w-px h-8 bg-gradient-to-b from-[#00ffff] to-transparent"></div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Detailed Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-6">
              <h3 className="text-xl text-[#00ff41] mb-4 font-mono">Specializations</h3>
              <div className="space-y-4">
                {[
                  { name: "Generative AI & LLMs", level: 92, projects: 8 },
                  { name: "Natural Language Processing", level: 88, projects: 12 },
                  { name: "Deep Learning", level: 85, projects: 15 },
                  { name: "Medical AI Applications", level: 80, projects: 5 },
                  { name: "MLOps & Deployment", level: 85, projects: 10 },
                ].map((spec, index) => (
                  <motion.div
                    key={spec.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[#e5e5e5] font-mono">{spec.name}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-[#00ffff] font-mono text-sm">{spec.level}%</span>
                        <span className="text-[#00ff41] font-mono text-xs">{spec.projects} projects</span>
                      </div>
                    </div>
                    <div className="w-full bg-[#1a1a1a] rounded-full h-2">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#00ffff] to-[#00ff41] rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${spec.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-6">
              <h3 className="text-xl text-[#00ff41] mb-4 font-mono">Certifications</h3>
              <div className="space-y-3">
                {[
                  "Java (Basic) – HackerRank",
                  "Machine Learning – IIIT Delhi (NPTEL)",
                  "Introduction to Machine Learning – Kaggle",
                  "Intermediate Machine Learning – Kaggle",
                  "Introduction to Algorithm and Analysis – IIT Kharagpur (NPTEL)",
                  "ChatGPT Prompt Engineering for Developers – DeepLearning.AI",
                  "Programming, Data Structures & Algorithms Using Python – IIT Madras (NPTEL)",
                ].map((cert, index) => (
                  <motion.div
                    key={cert}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-2"
                  >
                    <span className="text-[#00ff41] font-mono">✓</span>
                    <span className="text-[#e5e5e5] text-sm">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-6">
              <h3 className="text-xl text-[#00ff41] mb-4 font-mono">Achievements</h3>
              <div className="space-y-3">
                {[
                  "Completed #100DaysOfCode challenge without missing a day",
                  "Published review paper: 'A Review on Leukemia Cancer Detection and Classification'",
                  "Integrating Classical Approaches to Advanced AI Techniques",
                ].map((achievement, index) => (
                  <motion.div
                    key={achievement}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-2"
                  >
                    <span className="text-[#00ff41] font-mono mt-1">★</span>
                    <span className="text-[#e5e5e5] text-sm leading-relaxed">{achievement}</span>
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
