"use client"

import { useEffect, useRef, useState } from "react"

interface Node {
  x: number
  y: number
  layer: number
  active: boolean
  id: string
}

interface Connection {
  from: Node
  to: Node
  active: boolean
  weight: number
}

export default function NeuralNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [nodes, setNodes] = useState<Node[]>([])
  const [connections, setConnections] = useState<Connection[]>([])
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = 528
    canvas.height = 400

    // Create nodes
    const layers = [4, 6, 6, 3] // Input, Hidden1, Hidden2, Output
    const newNodes: Node[] = []
    const newConnections: Connection[] = []

    layers.forEach((nodeCount, layerIndex) => {
      const layerX = (layerIndex / (layers.length - 1)) * (canvas.width - 60) + 30

      for (let i = 0; i < nodeCount; i++) {
        const nodeY = ((i + 1) / (nodeCount + 1)) * (canvas.height - 60) + 30
        newNodes.push({
          x: layerX,
          y: nodeY,
          layer: layerIndex,
          active: false,
          id: `${layerIndex}-${i}`,
        })
      }
    })

    // Create connections
    for (let i = 0; i < layers.length - 1; i++) {
      const currentLayerNodes = newNodes.filter((n) => n.layer === i)
      const nextLayerNodes = newNodes.filter((n) => n.layer === i + 1)

      currentLayerNodes.forEach((fromNode) => {
        nextLayerNodes.forEach((toNode) => {
          newConnections.push({
            from: fromNode,
            to: toNode,
            active: false,
            weight: Math.random(),
          })
        })
      })
    }

    setNodes(newNodes)
    setConnections(newConnections)

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw connections
      newConnections.forEach((conn) => {
        ctx.beginPath()
        ctx.moveTo(conn.from.x, conn.from.y)
        ctx.lineTo(conn.to.x, conn.to.y)
        ctx.strokeStyle = conn.active ? `rgba(0, 255, 255, ${conn.weight * 0.8})` : `rgba(0, 255, 255, 0.1)`
        ctx.lineWidth = conn.active ? 2 : 0.5
        ctx.stroke()
      })

      // Draw nodes
      newNodes.forEach((node) => {
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.active ? 8 : 5, 0, Math.PI * 2)
        ctx.fillStyle = node.active ? "#00ffff" : "#1a1a1a"
        ctx.fill()
        ctx.strokeStyle = "#00ffff"
        ctx.lineWidth = 1
        ctx.stroke()

        if (node.active) {
          ctx.beginPath()
          ctx.arc(node.x, node.y, 12, 0, Math.PI * 2)
          ctx.strokeStyle = "rgba(0, 255, 255, 0.3)"
          ctx.lineWidth = 2
          ctx.stroke()
        }
      })

      requestAnimationFrame(animate)
    }

    animate()

    // Periodic activation
    const activationInterval = setInterval(() => {
      // Reset all
      newNodes.forEach((node) => (node.active = false))
      newConnections.forEach((conn) => (conn.active = false))

      // Activate input layer
      const inputNodes = newNodes.filter((n) => n.layer === 0)
      inputNodes.forEach((node) => (node.active = true))

      // Propagate through layers with delay
      for (let layer = 1; layer < layers.length; layer++) {
        setTimeout(() => {
          const layerNodes = newNodes.filter((n) => n.layer === layer)
          layerNodes.forEach((node) => {
            node.active = Math.random() > 0.3
          })

          // Activate connections to this layer
          newConnections.forEach((conn) => {
            if (conn.to.layer === layer && conn.from.active && conn.to.active) {
              conn.active = true
            }
          })
        }, layer * 300)
      }
    }, 3000)

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const mouseX = e.clientX - rect.left
      const mouseY = e.clientY - rect.top

      let foundNode = null
      newNodes.forEach((node) => {
        const distance = Math.sqrt((mouseX - node.x) ** 2 + (mouseY - node.y) ** 2)
        if (distance < 15) {
          foundNode = node.id
          node.active = true

          // Activate connected nodes
          newConnections.forEach((conn) => {
            if (conn.from.id === node.id || conn.to.id === node.id) {
              conn.active = true
              conn.from.active = true
              conn.to.active = true
            }
          })
        }
      })

      setHoveredNode(foundNode)
    }

    canvas.addEventListener("mousemove", handleMouseMove)

    return () => {
      clearInterval(activationInterval)
      canvas.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <div className="relative">
      <canvas ref={canvasRef} className="border border-[#00ffff]/20 rounded-lg bg-[#111111] cursor-crosshair" />
      {/* <div className="absolute -bottom-8 left-0 right-0 text-center">
        <p className="text-[#00ffff]/60 text-xs font-mono">Neural Network Visualization</p>
      </div> */}
    </div>
  )
}
