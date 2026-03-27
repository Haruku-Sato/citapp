"use client"

import { Handle, Position, type NodeProps } from "@xyflow/react"

export function VccNode({ data, selected }: NodeProps) {
  return (
    <div className={`relative ${selected ? "ring-2 ring-primary ring-offset-1 rounded" : ""}`}>
      <svg width="36" height="28" viewBox="0 0 36 28">
        <line x1="18" y1="28" x2="18" y2="18" stroke="#334155" strokeWidth="2" />
        <line x1="4" y1="18" x2="32" y2="18" stroke="#334155" strokeWidth="2.5" />
        <text x="18" y="12" textAnchor="middle" fontSize="9" fill="#1d4ed8" fontWeight="bold" fontFamily="monospace">
          {String(data?.label ?? "VCC")}
        </text>
        <text x="18" y="4" textAnchor="middle" fontSize="10" fill="#059669">▲</text>
      </svg>
      <Handle type="source" position={Position.Bottom} className="!w-2 !h-2 !bg-slate-500" />
    </div>
  )
}
