"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useState } from "react"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "$ Initialize connection protocol...",
    "$ Awaiting user input...",
  ])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate terminal output
    const outputs = [
      "$ Validating input parameters...",
      "$ Establishing secure connection...",
      "$ Encrypting message payload...",
      "$ Transmitting data packets...",
      "$ Connection established ✓",
      "$ Message delivered successfully ✓",
      "$ Awaiting response from target system...",
    ]

    for (let i = 0; i < outputs.length; i++) {
      setTimeout(() => {
        setTerminalOutput((prev) => [...prev, outputs[i]])
      }, i * 500)
    }

    setTimeout(() => {
      setSubmitted(true)
      setIsSubmitting(false)
      setTerminalOutput((prev) => [...prev, "$ Thank you for your message! Response incoming..."])
    }, outputs.length * 500)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (value && !terminalOutput.includes(`$ ${name} parameter updated`)) {
      setTerminalOutput((prev) => [...prev, `$ ${name} parameter updated`])
    }
  }

  return (
    <section className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-[#00ffff] mb-4 font-mono">
            {">"} Initialize Connection
          </h2>
          <div className="text-[#00ffff]/60 font-mono text-sm mb-2">
            ~/portfolio/contact.sh
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Terminal Interface */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-[#111111] border border-[#00ffff]/20 rounded-lg overflow-hidden"
          >
            <div className="bg-[#1a1a1a] px-4 py-2 flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27ca3f]"></div>
              <span className="ml-4 font-mono text-sm text-[#e5e5e5]">
                terminal — contact
              </span>
            </div>

            <div className="p-4 h-64 overflow-y-auto bg-[#0a0a0a] font-mono text-sm">
              {terminalOutput.map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-[#00ffff] mb-1"
                >
                  {line}
                </motion.div>
              ))}
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1 }}
                className="text-[#00ffff]"
              >
                |
              </motion.span>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[#00ffff] font-mono text-sm mb-2">
                  $ name --required
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-[#111111] border border-[#00ffff]/20 rounded px-3 py-2 text-[#e5e5e5] font-mono focus:border-[#00ffff] focus:outline-none"
                  placeholder="Enter your name..."
                />
              </div>

              <div>
                <label className="block text-[#00ffff] font-mono text-sm mb-2">
                  $ email --required
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-[#111111] border border-[#00ffff]/20 rounded px-3 py-2 text-[#e5e5e5] font-mono focus:border-[#00ffff] focus:outline-none"
                  placeholder="your.email@domain.com"
                />
              </div>

              <div>
                <label className="block text-[#00ffff] font-mono text-sm mb-2">
                  $ message --required
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full bg-[#111111] border border-[#00ffff]/20 rounded px-3 py-2 text-[#e5e5e5] font-mono focus:border-[#00ffff] focus:outline-none resize-none"
                  placeholder="Type your message here..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting || submitted}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 px-4 rounded font-mono transition-all duration-200 ${
                  submitted
                    ? "bg-[#00ff41] text-[#0a0a0a] cursor-not-allowed"
                    : isSubmitting
                    ? "bg-[#00ffff]/50 text-[#e5e5e5] cursor-not-allowed"
                    : "bg-[#00ffff] text-[#0a0a0a] hover:bg-[#00ffff]/80"
                }`}
              >
                {submitted
                  ? "$ Connection established ✓"
                  : isSubmitting
                  ? "$ Establishing connection..."
                  : "$ ./send_message.sh"}
              </motion.button>
            </form>

            {/* Social Links */}
            <div className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-6">
              <h3 className="text-xl text-[#00ff41] mb-4 font-mono">
                Social Protocols
              </h3>
              <div className="space-y-2">
                {[
                  {
                    command: "$ open github",
                    url: "https://github.com/solankikeval166",
                    label: "GitHub",
                  },
                  {
                    command: "$ open linkedin",
                    url: "https://linkedin.com/in/kevalsolanki3003",
                    label: "LinkedIn",
                  },
                  {
                    command: "$ open leetcode",
                    url: "https://leetcode.com/KevalSolanki",
                    label: "LeetCode",
                  },
                  {
                    command: "$ open email",
                    url: "mailto:work.keval.solanki@gmail.com",
                    label: "Email",
                  },
                ].map((link) => (
                  <motion.a
                    key={link.command}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 10 }}
                    className="block text-[#00ffff] font-mono text-sm hover:text-[#00ff41] transition-colors"
                  >
                    {link.command}
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-6">
              <h3 className="text-xl text-[#00ff41] mb-4 font-mono">
                Direct Contact
              </h3>
              <div className="space-y-2 font-mono text-sm">
                <div className="flex items-center space-x-2">
                  <span className="text-[#00ffff]">📧</span>
                  <span className="text-[#e5e5e5]">
                    work.keval.solanki@gmail.com
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[#00ffff]">📱</span>
                  <span className="text-[#e5e5e5]">+91-8347066732</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[#00ffff]">📍</span>
                  <span className="text-[#e5e5e5]">Gujarat, India</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
