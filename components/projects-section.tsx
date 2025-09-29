"use client"

import { motion } from "framer-motion"
import { useState } from "react"

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  const projects = [
    {
      id: 1,
      title: "TaskPilot Labs",
      description: "AI-Enabled Task & Project Management Platform using FastAPI, LangChain, and Docker",
      tech: ["FastAPI", "LangChain", "Docker", "AWS", "GCP", "Azure", "Nginx"],
      metrics: {
        deployment: "Multi-cloud",
        automation: "95%",
        productivity: "+40%",
      },
      status: "Production",
      code: `
# TaskPilot AI Workflow Engine
class TaskPilotAI:
    def __init__(self):
        self.llm = ChatOpenAI(model="gpt-4")
        self.workflow_chain = LangChain.create_workflow()
    
    def automate_task_planning(self, project_desc):
        prompt = f"Create workflow for: {project_desc}"
        return self.llm.invoke(prompt)
    
    def generate_documentation(self, tasks):
        return self.workflow_chain.run(tasks)
      `,
    },
    {
      id: 2,
      title: "RAG-based PDF Chatbot",
      description: "Document Q&A system using Ollama & Meta AI (LLaMA3) with 95%+ accuracy",
      tech: ["Ollama", "LLaMA3", "RAG", "Vector DB", "Python"],
      metrics: {
        accuracy: "95%+",
        search_time: "-40%",
        response_time: "2s",
      },
      status: "Production",
      code: `
# RAG PDF Chatbot Implementation
class RAGChatbot:
    def __init__(self):
        self.llm = Ollama(model="llama3")
        self.embeddings = HuggingFaceEmbeddings()
        self.vector_store = Chroma()
    
    def process_pdf(self, pdf_path):
        docs = PyPDFLoader(pdf_path).load()
        chunks = RecursiveCharacterTextSplitter().split_documents(docs)
        self.vector_store.add_documents(chunks)
    
    def query(self, question):
        relevant_docs = self.vector_store.similarity_search(question)
        return self.llm.invoke(f"Context: {relevant_docs}\\nQuestion: {question}")
      `,
    },
    {
      id: 3,
      title: "Generative AI Chatbot",
      description: "LangChain & LangGraph powered chatbot with 25% improved accuracy and 30% faster response",
      tech: ["LangChain", "LangGraph", "Ollama", "MCP", "Flask"],
      metrics: {
        accuracy: "+25%",
        response_time: "+30%",
        deployment: "AWS/GCP",
      },
      status: "Production",
      code: `
# Generative AI Chatbot with LangGraph
class GenAIChatbot:
    def __init__(self):
        self.graph = StateGraph(ChatState)
        self.llm = ChatOllama(model="llama3")
        self.memory = ConversationBufferMemory()
    
    def create_workflow(self):
        self.graph.add_node("understand", self.understand_query)
        self.graph.add_node("generate", self.generate_response)
        self.graph.add_node("validate", self.validate_response)
        return self.graph.compile()
    
    def chat(self, message):
        return self.workflow.invoke({"message": message})
      `,
    },
    {
      id: 4,
      title: "Call Center Automation",
      description: "LLM-powered RAG solution for automating call centers, improving efficiency and customer experience",
      tech: ["LLM", "RAG", "NLP", "FastAPI", "PostgreSQL"],
      metrics: {
        efficiency: "+60%",
        customer_satisfaction: "+45%",
        response_time: "1.5s",
      },
      status: "Production",
      code: `
# Call Center Automation System
class CallCenterAI:
    def __init__(self):
        self.llm = ChatOpenAI(model="gpt-4")
        self.knowledge_base = VectorStore()
        self.intent_classifier = pipeline("text-classification")
    
    def process_call(self, transcript):
        intent = self.intent_classifier(transcript)
        context = self.knowledge_base.search(transcript)
        response = self.llm.invoke(f"Intent: {intent}\\nContext: {context}\\nQuery: {transcript}")
        return self.format_response(response)
      `,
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
          <h2 className="text-3xl font-bold text-[#00ffff] mb-4 font-mono">{">"} Model Repository</h2>
          <div className="text-[#00ffff]/60 font-mono text-sm mb-2">~/portfolio/projects/</div>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-[#111111] border border-[#00ffff]/20 rounded-lg overflow-hidden"
            >
              <div className="bg-[#1a1a1a] px-4 py-2 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#27ca3f]"></div>
                  <span className="ml-4 font-mono text-sm text-[#e5e5e5]">
                    {project.title.toLowerCase().replace(/\s+/g, "_")}.py
                  </span>
                </div>
                <span
                  className={`px-2 py-1 rounded text-xs font-mono ${
                    project.status === "Production"
                      ? "bg-[#00ff41]/20 text-[#00ff41]"
                      : "bg-[#00ffff]/20 text-[#00ffff]"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <div className="p-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#00ff41] mb-2 font-mono">{project.title}</h3>
                    <p className="text-[#e5e5e5] mb-4 leading-relaxed">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <span key={tech} className="px-2 py-1 bg-[#00ffff]/10 text-[#00ffff] rounded text-sm font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="bg-[#0a0a0a] border border-[#00ffff]/10 rounded p-3">
                      <h4 className="text-[#00ff41] font-mono text-sm mb-2">Performance Metrics:</h4>
                      <div className="space-y-1">
                        {Object.entries(project.metrics).map(([key, value]) => (
                          <div key={key} className="flex justify-between text-sm font-mono">
                            <span className="text-[#e5e5e5]">{key.replace(/_/g, " ")}:</span>
                            <span className="text-[#00ffff]">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <button
                      onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                      className="w-full text-left bg-[#0a0a0a] border border-[#00ffff]/20 rounded p-4 hover:border-[#00ffff]/40 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[#00ff41] font-mono text-sm">Code Preview</span>
                        <span className="text-[#00ffff] font-mono text-sm">
                          {selectedProject === project.id ? "[-]" : "[+]"}
                        </span>
                      </div>

                      {selectedProject === project.id && (
                        <motion.pre
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="text-xs font-mono text-[#e5e5e5] overflow-x-auto whitespace-pre-wrap"
                        >
                          <code>{project.code}</code>
                        </motion.pre>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
