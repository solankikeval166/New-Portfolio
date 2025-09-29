"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ExperienceSection() {
  const [hoveredExperience, setHoveredExperience] = useState<number | null>(
    null
  );
  const [selectedExperience, setSelectedExperience] = useState<number | null>(
    null
  );

  const experiencesData = [
    {
      id: 4,
      title: "Self-Learning & Projects",
      company: "Personal Development",
      period: "2019 – 2021",
      description: "Foundation building in programming and problem-solving",
      achievements: [
        "Achieved 91.5% in Higher Secondary Education",
        "Started programming journey with Python and Java",
        "Built strong foundation in algorithms and data structures",
        "Developed passion for AI and machine learning",
      ],
      skills: ["Python", "Java", "Algorithms", "Data Structures"],
      accuracy: 40,
      position: { x: 10, y: 40 },
      color: "#00ffff",
    },
    {
      id: 3,
      title: "Student & Researcher",
      company: "CHARUSAT University",
      period: "2021 – 2025",
      description:
        "Computer Engineering studies with focus on AI/ML and research",
      achievements: [
        "Published review paper on Leukemia Cancer Detection using AI",
        "Completed #100DaysOfCode challenge without missing a day",
        "Maintained CGPA of 8.5 throughout the program",
        "Specialized in Deep Learning and medical domain applications",
      ],
      skills: ["Deep Learning", "Research", "Medical AI", "Python"],
      accuracy: 65,
      position: { x: 40, y: 65 },
      color: "#00ff41",
    },
    {
      id: 2,
      title: "Machine Learning Intern",
      company: "Evoort Solutions",
      period: "Jun 2024 – Nov 2024",
      description:
        "Gained experience in NLP and Generative AI with focus on chatbot development",
      achievements: [
        "Built LLM-powered solutions integrating RAG for call center automation",
        "Improved efficiency and customer experience through AI solutions",
        "Contributed to deploying models tailored to domain-specific requirements",
        "Worked on projects across multiple domains with NLP focus",
      ],
      skills: ["NLP", "LLM", "RAG", "Chatbots"],
      accuracy: 82,
      position: { x: 70, y: 82 },
      color: "#ff00ff",
    },
    {
      id: 1,
      title: "AI Engineer",
      company: "Evoort Solutions",
      period: "Nov 2024 – Present",
      description:
        "Building and deploying Generative AI solutions using LangChain, LangGraph, and Ollama",
      achievements: [
        "Built Generative AI chatbot improving query resolution accuracy by 25%",
        "Developed scalable APIs with Flask and FastAPI",
        "Containerized services with Docker and deployed on AWS/GCP",
        "Used MCP for flexible model configurations and dynamic LLM workflows",
      ],
      skills: ["LangChain", "Docker", "AWS/GCP", "FastAPI"],
      accuracy: 92,
      position: { x: 90, y: 92 },
      color: "#ffd700",
    },
  ];

  // For display: latest first
  const experiences = [...experiencesData].reverse();
  // For chart: chronological order (oldest to newest)
  const chartExperiences = experiencesData;

  const stats = [
    { label: "Years Experience", value: "5+", color: "#00ffff" },
    { label: "Projects Completed", value: "20+", color: "#00ff41" },
    { label: "Current Skill Level", value: "92%", color: "#ffd700" },
    { label: "Publications", value: "1", color: "#ff00ff" },
  ];

  return (
    <section className="min-h-screen py-20 bg-gradient-to-b from-black to-[#0a0a0a]">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#00ffff]/10 border border-[#00ffff] rounded-lg flex items-center justify-center">
              <span className="text-[#00ffff] font-mono text-xl">📊</span>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-[#00ffff] font-mono">
                Training History
              </h2>
              <div className="text-[#00ffff]/60 font-mono text-sm mt-1">
                ~/portfolio/experience.json
              </div>
            </div>
          </div>
          <p className="text-[#e5e5e5]/80 text-lg max-w-3xl">
            A chronological journey through my evolution in AI and software
            engineering, visualizing skill progression from fundamentals to
            advanced implementations.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-4 hover:border-[#00ffff]/40 transition-all"
              style={{ borderColor: `${stat.color}30` }}
            >
              <div
                className="text-3xl font-bold font-mono mb-1"
                style={{ color: stat.color }}
              >
                {stat.value}
              </div>
              <div className="text-[#e5e5e5]/60 text-sm font-mono">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Performance Curve - Takes 3 columns */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 bg-[#111111] border border-[#00ffff]/20 rounded-xl p-6 hover:border-[#00ffff]/40 transition-all"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl text-[#00ff41] font-mono font-bold">
                Performance Curve
              </h3>
              <div className="flex items-center gap-2 text-xs font-mono text-[#00ffff]/60">
                <span className="w-3 h-3 bg-[#00ffff] rounded-full animate-pulse"></span>
                Live Tracking
              </div>
            </div>

            <div className="relative h-96 bg-[#0a0a0a] rounded-lg border border-[#00ffff]/10 p-6">
              <svg
                className="absolute inset-0 w-full h-full"
                style={{ padding: "24px" }}
              >
                <defs>
                  <linearGradient
                    id="curveGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#00ffff" />
                    <stop offset="50%" stopColor="#00ff41" />
                    <stop offset="100%" stopColor="#ffd700" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Grid lines */}
                {[0, 20, 40, 60, 80, 100].map((y) => (
                  <g key={`h-${y}`}>
                    <line
                      x1="0"
                      y1={`${100 - y}%`}
                      x2="100%"
                      y2={`${100 - y}%`}
                      stroke="rgba(0, 255, 255, 0.1)"
                      strokeWidth="1"
                      strokeDasharray="4,4"
                    />
                    <text
                      x="-5"
                      y={`${100 - y}%`}
                      fill="#00ffff"
                      fontSize="10"
                      textAnchor="end"
                      dominantBaseline="middle"
                      opacity="0.6"
                    >
                      {y}%
                    </text>
                  </g>
                ))}

                {[0, 20, 40, 60, 80, 100].map((x) => (
                  <line
                    key={`v-${x}`}
                    x1={`${x}%`}
                    y1="0"
                    x2={`${x}%`}
                    y2="100%"
                    stroke="rgba(0, 255, 255, 0.05)"
                    strokeWidth="1"
                    strokeDasharray="4,4"
                  />
                ))}

                {/* Area under curve */}
                <path
                  d={`M ${chartExperiences[0].position.x},100 
                      ${chartExperiences
                        .map(
                          (exp) => `L ${exp.position.x},${100 - exp.accuracy}`
                        )
                        .join(" ")}
                      L ${
                        chartExperiences[chartExperiences.length - 1].position.x
                      },100 Z`}
                  fill="url(#curveGradient)"
                  opacity="0.1"
                />

                {/* Performance curve */}
                <polyline
                  points={chartExperiences
                    .map((exp) => `${exp.position.x},${100 - exp.accuracy}`)
                    .join(" ")}
                  fill="none"
                  stroke="url(#curveGradient)"
                  strokeWidth="3"
                  filter="url(#glow)"
                />

                {/* Data points */}
                {chartExperiences.map((exp) => (
                  <g key={exp.id}>
                    <circle
                      cx={exp.position.x}
                      cy={100 - exp.accuracy}
                      r={
                        hoveredExperience === exp.id ||
                        selectedExperience === exp.id
                          ? "8"
                          : "5"
                      }
                      fill={exp.color}
                      className="cursor-pointer transition-all duration-200"
                      onMouseEnter={() => setHoveredExperience(exp.id)}
                      onMouseLeave={() => setHoveredExperience(null)}
                      onClick={() =>
                        setSelectedExperience(
                          exp.id === selectedExperience ? null : exp.id
                        )
                      }
                      filter="url(#glow)"
                    />
                    {(hoveredExperience === exp.id ||
                      selectedExperience === exp.id) && (
                      <>
                        <circle
                          cx={exp.position.x}
                          cy={100 - exp.accuracy}
                          r="12"
                          fill="none"
                          stroke={exp.color}
                          strokeWidth="2"
                          opacity="0.5"
                        >
                          <animate
                            attributeName="r"
                            from="12"
                            to="20"
                            dur="1.5s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            from="0.5"
                            to="0"
                            dur="1.5s"
                            repeatCount="indefinite"
                          />
                        </circle>
                        <text
                          x={exp.position.x}
                          y={100 - exp.accuracy - 20}
                          fill={exp.color}
                          fontSize="12"
                          fontWeight="bold"
                          textAnchor="middle"
                          className="font-mono"
                        >
                          {exp.accuracy}%
                        </text>
                      </>
                    )}
                  </g>
                ))}
              </svg>

              {/* Axis labels */}
              <div className="absolute bottom-2 left-6 text-[#00ffff] text-xs font-mono font-bold">
                2019
              </div>
              <div className="absolute bottom-2 right-6 text-[#ffd700] text-xs font-mono font-bold">
                2024
              </div>
              <div className="absolute top-1/2 left-1 text-[#00ffff]/80 text-xs font-mono -rotate-90 origin-left transform -translate-y-1/2">
                Skill Level →
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              {chartExperiences.map((exp) => (
                <button
                  key={exp.id}
                  onClick={() =>
                    setSelectedExperience(
                      exp.id === selectedExperience ? null : exp.id
                    )
                  }
                  className={`flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono transition-all ${
                    selectedExperience === exp.id
                      ? "border-opacity-100 shadow-lg"
                      : "border-opacity-30 hover:border-opacity-60"
                  }`}
                  style={{
                    borderColor: exp.color,
                    backgroundColor:
                      selectedExperience === exp.id
                        ? `${exp.color}20`
                        : "transparent",
                    color: exp.color,
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: exp.color }}
                  ></span>
                  {exp.period.split(" ")[0]}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Experience Details - Takes 2 columns */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar"
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-[#111111] border rounded-xl p-5 cursor-pointer transition-all duration-300 ${
                  hoveredExperience === exp.id || selectedExperience === exp.id
                    ? "shadow-xl"
                    : "hover:border-opacity-40"
                }`}
                style={{
                  borderColor:
                    hoveredExperience === exp.id ||
                    selectedExperience === exp.id
                      ? exp.color
                      : "rgba(0, 255, 255, 0.2)",
                  boxShadow:
                    hoveredExperience === exp.id ||
                    selectedExperience === exp.id
                      ? `0 0 30px ${exp.color}40`
                      : "none",
                }}
                onMouseEnter={() => setHoveredExperience(exp.id)}
                onMouseLeave={() => setHoveredExperience(null)}
                onClick={() =>
                  setSelectedExperience(
                    exp.id === selectedExperience ? null : exp.id
                  )
                }
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4
                      className="font-mono font-bold text-lg mb-1"
                      style={{ color: exp.color }}
                    >
                      {exp.title}
                    </h4>
                    <p className="text-[#00ffff] font-mono text-sm">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-[#e5e5e5]/60 font-mono text-xs bg-[#0a0a0a] px-2 py-1 rounded">
                      {exp.period}
                    </span>
                    <div
                      className="text-xs font-bold font-mono px-2 py-1 rounded"
                      style={{
                        backgroundColor: `${exp.color}20`,
                        color: exp.color,
                        border: `1px solid ${exp.color}40`,
                      }}
                    >
                      {exp.accuracy}%
                    </div>
                  </div>
                </div>

                <p className="text-[#e5e5e5]/90 text-sm mb-4 leading-relaxed">
                  {exp.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {exp.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono px-2 py-1 rounded border"
                      style={{
                        borderColor: `${exp.color}40`,
                        color: `${exp.color}`,
                        backgroundColor: `${exp.color}10`,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Achievements */}
                <div className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start text-sm group"
                    >
                      <span
                        className="mr-2 font-mono mt-0.5 group-hover:scale-125 transition-transform"
                        style={{ color: exp.color }}
                      >
                        ▹
                      </span>
                      <span className="text-[#e5e5e5]/90 leading-relaxed">
                        {achievement}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0a0a0a;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #00ffff40;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #00ffff;
        }
      `}</style>
    </section>
  );
}
