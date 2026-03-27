"use client"

import { Handle, Position, type NodeProps } from "@xyflow/react"

export function VoltageSourceNode({ data, selected }: NodeProps) {
  return (
    <div className={`relative ${selected ? "ring-2 ring-primary ring-offset-1 rounded" : ""}`}>
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-slate-500" />
      <svg width="52" height="40" viewBox="0 0 52 40">
        <line x1="0" y1="20" x2="10" y2="20" stroke="#334155" strokeWidth="2" />
        <circle cx="26" cy="20" r="14" fill="white" stroke="#334155" strokeWidth="2" />
        <text x="21" y="17" fontSize="9" fill="#059669" fontWeight="bold">+</text>
        <text x="27" y="26" fontSize="9" fill="#dc2626" fontWeight="bold">-</text>
        <line x1="42" y1="20" x2="52" y2="20" stroke="#334155" strokeWidth="2" />
        <text x="26" y="38" textAnchor="middle" fontSize="8" fill="#1d4ed8" fontFamily="monospace">
          {String(data?.label ?? "V")}
        </text>
      </svg>
      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-slate-500" />
    </div>
  )
}
