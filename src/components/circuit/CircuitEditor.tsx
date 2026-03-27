"use client"

import { useCallback, useRef, useState } from "react"
import {
  ReactFlow,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
  type Connection,
  type Node,
  type Edge,
  type ReactFlowInstance,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"

import { Trash2, RotateCcw, Download, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ComponentPalette } from "./ComponentPalette"
import { ResistorNode } from "./nodes/ResistorNode"
import { CapacitorNode } from "./nodes/CapacitorNode"
import { InductorNode } from "./nodes/InductorNode"
import { VoltageSourceNode } from "./nodes/VoltageSourceNode"
import { GndNode } from "./nodes/GndNode"
import { VccNode } from "./nodes/VccNode"
import { LedNode } from "./nodes/LedNode"
import { OpAmpNode } from "./nodes/OpAmpNode"
import { SwitchNode } from "./nodes/SwitchNode"

const nodeTypes = {
  resistor: ResistorNode,
  capacitor: CapacitorNode,
  inductor: InductorNode,
  voltageSource: VoltageSourceNode,
  gnd: GndNode,
  vcc: VccNode,
  led: LedNode,
  opamp: OpAmpNode,
  switch: SwitchNode,
}

const initialNodes: Node[] = [
  {
    id: "v1",
    type: "voltageSource",
    position: { x: 80, y: 160 },
    data: { label: "5V" },
  },
  {
    id: "r1",
    type: "resistor",
    position: { x: 240, y: 160 },
    data: { label: "R1" },
  },
  {
    id: "led1",
    type: "led",
    position: { x: 400, y: 160 },
    data: { label: "D1" },
  },
  {
    id: "gnd1",
    type: "gnd",
    position: { x: 530, y: 220 },
    data: {},
  },
]

const initialEdges: Edge[] = [
  { id: "e1", source: "v1", target: "r1", type: "smoothstep" },
  { id: "e2", source: "r1", target: "led1", type: "smoothstep" },
]

let nodeIdCounter = 10

export function CircuitEditor() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [rfInstance, setRfInstance] = useState<ReactFlowInstance<Node, Edge> | null>(null)
  const [selectedCount, setSelectedCount] = useState(0)

  const onConnect = useCallback(
    (params: Connection) =>
      setEdges((eds) => addEdge({ ...params, type: "smoothstep" }, eds)),
    [setEdges]
  )

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }, [])

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      if (!rfInstance || !reactFlowWrapper.current) return

      const type = e.dataTransfer.getData("application/reactflow-type")
      const rawData = e.dataTransfer.getData("application/reactflow-data")
      if (!type) return

      const data = rawData ? JSON.parse(rawData) : {}

      const rect = reactFlowWrapper.current.getBoundingClientRect()
      const position = rfInstance.screenToFlowPosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })

      const newNode: Node = {
        id: `node_${++nodeIdCounter}`,
        type,
        position,
        data,
      }

      setNodes((nds) => [...nds, newNode])
    },
    [rfInstance, setNodes]
  )

  const onDragStart = useCallback(
    (e: React.DragEvent, type: string, defaultData: Record<string, unknown>) => {
      e.dataTransfer.setData("application/reactflow-type", type)
      e.dataTransfer.setData("application/reactflow-data", JSON.stringify(defaultData))
      e.dataTransfer.effectAllowed = "move"
    },
    []
  )

  const handleClear = () => {
    setNodes([])
    setEdges([])
  }

  const handleReset = () => {
    setNodes(initialNodes)
    setEdges(initialEdges)
  }

  const handleDeleteSelected = () => {
    setNodes((nds) => nds.filter((n) => !n.selected))
    setEdges((eds) => eds.filter((e) => !(e as { selected?: boolean }).selected))
  }

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-background">
        <span className="text-sm font-medium text-foreground mr-2">回路図エディタ</span>
        <div className="flex-1" />
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 text-xs"
          onClick={handleDeleteSelected}
        >
          <Trash2 className="h-3.5 w-3.5" />
          選択削除
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 text-xs"
          onClick={handleClear}
        >
          <Trash2 className="h-3.5 w-3.5 text-destructive" />
          全消去
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 text-xs"
          onClick={handleReset}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          リセット
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5 text-xs" disabled>
          <Download className="h-3.5 w-3.5" />
          書き出し
        </Button>
      </div>

      {/* Editor Body */}
      <div className="flex flex-1 min-h-0">
        <ComponentPalette onDragStart={onDragStart} />

        {/* Canvas */}
        <div ref={reactFlowWrapper} className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={(instance) => setRfInstance(instance as ReactFlowInstance<Node, Edge>)}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            fitView
            className="bg-slate-50"
            onSelectionChange={({ nodes: sel }) => setSelectedCount(sel.length)}
            deleteKeyCode="Delete"
          >
            <Controls className="!bottom-4 !left-4" />
            <MiniMap
              className="!bottom-4 !right-4"
              nodeColor="#3b82f6"
              maskColor="rgba(248,250,252,0.7)"
            />
            <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#cbd5e1" />
          </ReactFlow>

          {/* Hint overlay */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-md bg-white/90 border border-border px-3 py-1.5 text-xs text-muted-foreground shadow-sm backdrop-blur pointer-events-none">
            <Info className="h-3.5 w-3.5" />
            Delete キーで選択素子を削除
          </div>

          {selectedCount > 0 && (
            <div className="absolute top-3 left-56 flex items-center gap-1.5 rounded-md bg-primary/10 border border-primary/20 px-3 py-1.5 text-xs text-primary shadow-sm backdrop-blur pointer-events-none">
              {selectedCount} 個の素子を選択中
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
