"use client"

import { Handle, Position, type NodeProps } from "@xyflow/react"

export function SwitchNode({ data, selected }: NodeProps) {
  return (
    <div className={`relative ${selected ? "ring-2 ring-primary ring-offset-1 rounded" : ""}`}>
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-slate-500" />
      <svg width="54" height="32" viewBox="0 0 54 32">
        <line x1="0" y1="20" x2="12" y2="20" stroke="#334155" strokeWidth="2" />
        <circle cx="12" cy="20" r="2.5" fill="white" stroke="#334155" strokeWidth="1.5" />
        {/* open switch arm */}
        <line x1="12" y1="20" x2="40" y2="8" stroke="#334155" strokeWidth="2" />
        <circle cx="42" cy="20" r="2.5" fill="white" stroke="#334155" strokeWidth="1.5" />
        <line x1="42" y1="20" x2="54" y2="20" stroke="#334155" strokeWidth="2" />
        <text x="27" y="30" textAnchor="middle" fontSize="8" fill="#1d4ed8" fontFamily="monospace">
          {String(data?.label ?? "SW")}
        </text>
      </svg>
      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-slate-500" />
    </div>
  )
}
