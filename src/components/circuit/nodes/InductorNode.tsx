"use client"

import { Handle, Position, type NodeProps } from "@xyflow/react"

export function InductorNode({ data, selected }: NodeProps) {
  return (
    <div className={`relative ${selected ? "ring-2 ring-primary ring-offset-1 rounded" : ""}`}>
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-slate-500" />
      <svg width="64" height="32" viewBox="0 0 64 32">
        <line x1="0" y1="16" x2="10" y2="16" stroke="#334155" strokeWidth="2" />
        {/* coil arcs */}
        <path
          d="M10,16 A6,6 0 0,1 22,16"
          fill="none" stroke="#334155" strokeWidth="2"
        />
        <path
          d="M22,16 A6,6 0 0,1 34,16"
          fill="none" stroke="#334155" strokeWidth="2"
        />
        <path
          d="M34,16 A6,6 0 0,1 46,16"
          fill="none" stroke="#334155" strokeWidth="2"
        />
        <path
          d="M46,16 A6,6 0 0,1 54,16"
          fill="none" stroke="#334155" strokeWidth="2"
        />
        <line x1="54" y1="16" x2="64" y2="16" stroke="#334155" strokeWidth="2" />
        <text x="32" y="30" textAnchor="middle" fontSize="9" fill="#1d4ed8" fontFamily="monospace">
          {String(data?.label ?? "L")}
        </text>
      </svg>
      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-slate-500" />
    </div>
  )
}
