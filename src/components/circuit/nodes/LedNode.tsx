"use client"

import { Handle, Position, type NodeProps } from "@xyflow/react"

export function LedNode({ data, selected }: NodeProps) {
  return (
    <div className={`relative ${selected ? "ring-2 ring-primary ring-offset-1 rounded" : ""}`}>
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-slate-500" />
      <svg width="52" height="36" viewBox="0 0 52 36">
        <line x1="0" y1="18" x2="10" y2="18" stroke="#334155" strokeWidth="2" />
        {/* triangle (anode→cathode) */}
        <polygon points="10,8 10,28 30,18" fill="#fbbf24" stroke="#334155" strokeWidth="1.5" />
        {/* vertical line (cathode bar) */}
        <line x1="30" y1="8" x2="30" y2="28" stroke="#334155" strokeWidth="2" />
        {/* light rays */}
        <line x1="33" y1="6" x2="38" y2="2" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="37" y1="10" x2="43" y2="7" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="30" y1="18" x2="52" y2="18" stroke="#334155" strokeWidth="2" />
        <text x="20" y="34" textAnchor="middle" fontSize="8" fill="#1d4ed8" fontFamily="monospace">
          {String(data?.label ?? "LED")}
        </text>
      </svg>
      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-slate-500" />
    </div>
  )
}
