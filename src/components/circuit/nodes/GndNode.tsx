"use client"

import { Handle, Position, type NodeProps } from "@xyflow/react"

export function GndNode({ selected }: NodeProps) {
  return (
    <div className={`relative ${selected ? "ring-2 ring-primary ring-offset-1 rounded" : ""}`}>
      <Handle type="target" position={Position.Top} className="!w-2 !h-2 !bg-slate-500" />
      <svg width="36" height="28" viewBox="0 0 36 28">
        <line x1="18" y1="0" x2="18" y2="8" stroke="#334155" strokeWidth="2" />
        <line x1="4" y1="8" x2="32" y2="8" stroke="#334155" strokeWidth="2.5" />
        <line x1="9" y1="14" x2="27" y2="14" stroke="#334155" strokeWidth="2" />
        <line x1="14" y1="20" x2="22" y2="20" stroke="#334155" strokeWidth="2" />
        <text x="18" y="28" textAnchor="middle" fontSize="9" fill="#64748b" fontFamily="monospace">GND</text>
      </svg>
    </div>
  )
}
