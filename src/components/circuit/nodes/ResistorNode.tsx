"use client"

import { Handle, Position, type NodeProps } from "@xyflow/react"

export function ResistorNode({ data, selected }: NodeProps) {
  return (
    <div className={`relative ${selected ? "ring-2 ring-primary ring-offset-1 rounded" : ""}`}>
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-slate-500" />
      <svg width="60" height="32" viewBox="0 0 60 32">
        <line x1="0" y1="16" x2="12" y2="16" stroke="#334155" strokeWidth="2" />
        <rect x="12" y="8" width="36" height="16" rx="2" fill="white" stroke="#334155" strokeWidth="2" />
        <line x1="48" y1="16" x2="60" y2="16" stroke="#334155" strokeWidth="2" />
        <text x="30" y="21" textAnchor="middle" fontSize="9" fill="#1d4ed8" fontFamily="monospace">
          {String(data?.label ?? "R")}
        </text>
      </svg>
      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-slate-500" />
    </div>
  )
}
