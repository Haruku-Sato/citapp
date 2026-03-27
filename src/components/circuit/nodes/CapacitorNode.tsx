"use client"

import { Handle, Position, type NodeProps } from "@xyflow/react"

export function CapacitorNode({ data, selected }: NodeProps) {
  return (
    <div className={`relative ${selected ? "ring-2 ring-primary ring-offset-1 rounded" : ""}`}>
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-slate-500" />
      <svg width="52" height="36" viewBox="0 0 52 36">
        <line x1="0" y1="18" x2="20" y2="18" stroke="#334155" strokeWidth="2" />
        <line x1="20" y1="6" x2="20" y2="30" stroke="#334155" strokeWidth="2.5" />
        <line x1="32" y1="6" x2="32" y2="30" stroke="#334155" strokeWidth="2.5" />
        <line x1="32" y1="18" x2="52" y2="18" stroke="#334155" strokeWidth="2" />
        <text x="26" y="34" textAnchor="middle" fontSize="8" fill="#1d4ed8" fontFamily="monospace">
          {String(data?.label ?? "C")}
        </text>
      </svg>
      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-slate-500" />
    </div>
  )
}
