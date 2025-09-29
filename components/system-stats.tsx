"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

export default function SystemStats() {
  const [stats, setStats] = useState({
    cpu: 0,
    memory: 0,
    network: 0,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setStats({
        cpu: Math.random() * 100,
        memory: 60 + Math.random() * 30,
        network: Math.random() * 50,
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed top-4 right-4 z-50 bg-[#111111] border border-[#00ffff]/20 rounded-lg p-3 font-mono text-xs"
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[#e5e5e5]">CPU:</span>
          <span className="text-[#00ffff]">{stats.cpu.toFixed(1)}%</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#e5e5e5]">MEM:</span>
          <span className="text-[#00ff41]">{stats.memory.toFixed(1)}%</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#e5e5e5]">NET:</span>
          <span className="text-[#00ffff]">{stats.network.toFixed(1)} MB/s</span>
        </div>
      </div>
    </motion.div>
  )
}
