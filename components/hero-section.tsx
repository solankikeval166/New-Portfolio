"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import NeuralNetwork from "./neural-network";

export default function HeroSection() {
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const fullText = "Keval Solanki";
  const subtitle = "AI Engineer & Machine Learning Specialist";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 150);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => clearInterval(cursorTimer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative pt-12">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="font-mono">
            <p className="text-[#00ffff] text-sm mb-2">{">"} Initializing...</p>
            <h1 className="text-4xl lg:text-6xl font-bold text-[#e5e5e5] mb-4">
              {displayText}
              <span
                className={`text-[#00ffff] ${
                  showCursor ? "opacity-100" : "opacity-0"
                }`}
              >
                |
              </span>
            </h1>
            <h2 className="text-xl lg:text-2xl text-[#00ff41] mb-6">
              {subtitle}
            </h2>
            <div className="text-sm text-[#e5e5e5] space-y-1 mb-6">
              <p className="text-[#00ffff]">work.keval.solanki@gmail.com</p>
              <p className="text-[#00ffff]">+91-8347066732</p>
              <div className="flex space-x-4 mt-2">
                <a
                  href="https://github.com/solankikeval166"
                  className="text-[#00ff41] hover:text-[#00ffff] transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://leetcode.com/KevalSolanki"
                  className="text-[#00ff41] hover:text-[#00ffff] transition-colors"
                >
                  LeetCode
                </a>
                <a
                  href="https://x.com/SolankiKevalS1"
                  className="text-[#00ff41] hover:text-[#00ffff] transition-colors"
                >
                  Twitter
                </a>
                <a
                  href="https://linkedin.com/in/kevalsolanki3003"
                  className="text-[#00ff41] hover:text-[#00ffff] transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.6 }}
            className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-4 font-mono text-sm"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-[#00ffff]">System Metrics</span>
              <span className="text-[#00ff41] animate-pulse">●</span>
            </div>
            <div className="space-y-1 text-[#e5e5e5]">
              <div className="flex justify-between">
                <span>Experience:</span>
                <span className="text-[#00ffff]">2+ Years</span>
              </div>
              <div className="flex justify-between">
                <span>CGPA:</span>
                <span className="text-[#00ff41]">8.5/10</span>
              </div>
              <div className="flex justify-between">
                <span>Projects:</span>
                <span className="text-[#00ffff]">15+</span>
              </div>
              <div className="flex justify-between">
                <span>Coffee Consumed:</span>
                <span className="text-[#00ff41]">∞</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-center space-y-8"
        >
          {/* Neural Network */}
          <NeuralNetwork />
          {/* Tech Stack Logos Row */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-4"
          >
            {/* OpenAI */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-3 backdrop-blur-sm flex items-center justify-center"
            >
              <img
                src="https://cdn.worldvectorlogo.com/logos/openai-2.svg"
                alt="OpenAI"
                className="w-12 h-12 object-contain brightness-0 invert"
              />
            </motion.div>

            {/* Gemini */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-3 backdrop-blur-sm flex items-center justify-center"
            >
              <img
                src="https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg"
                alt="Gemini"
                className="w-12 h-12 object-contain"
              />
            </motion.div>

            {/* Mistral AI */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-3 backdrop-blur-sm flex items-center justify-center"
            >
              <img
                src="https://mistral.ai/_next/image?url=%2Fstatic%2Fbranding%2Fm%2Fm-rainbow.png&w=640&q=75"
                alt="Mistral AI"
                className="w-12 h-12 object-contain"
              />
            </motion.div>

            {/* HuggingFace */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-3 backdrop-blur-sm flex items-center justify-center"
            >
              <img
                src="https://huggingface.co/datasets/huggingface/brand-assets/resolve/main/hf-logo.svg"
                alt="HuggingFace"
                className="w-12 h-12 object-contain"
              />
            </motion.div>

            {/* TensorFlow */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-3 backdrop-blur-sm flex items-center justify-center"
            >
              <img
                src="https://www.vectorlogo.zone/logos/tensorflow/tensorflow-icon.svg"
                alt="TensorFlow"
                className="w-12 h-12 object-contain"
              />
            </motion.div>

            {/* PyTorch */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="bg-[#111111] border border-[#00ffff]/20 rounded-lg p-3 backdrop-blur-sm flex items-center justify-center"
            >
              <img
                src="https://www.vectorlogo.zone/logos/pytorch/pytorch-icon.svg"
                alt="PyTorch"
                className="w-12 h-12 object-contain"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
