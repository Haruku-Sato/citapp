"use client"

import { Handle, Position, type NodeProps } from "@xyflow/react"

export function OpAmpNode({ data, selected }: NodeProps) {
  return (
    <div className={`relative ${selected ? "ring-2 ring-primary ring-offset-1 rounded" : ""}`}>
      {/* IN+ */}
      <Handle
        id="in_pos"
        type="target"
        position={Position.Left}
        style={{ top: "30%" }}
        className="!w-2 !h-2 !bg-slate-500"
      />
      {/* IN- */}
      <Handle
        id="in_neg"
        type="target"
        position={Position.Left}
        style={{ top: "70%" }}
        className="!w-2 !h-2 !bg-slate-500"
      />
      {/* OUT */}
      <Handle
        id="out"
        type="source"
        position={Position.Right}
        className="!w-2 !h-2 !bg-slate-500"
      />
      <svg width="64" height="54" viewBox="0 0 64 54">
        <polygon
          points="8,4 8,50 58,27"
          fill="white"
          stroke="#334155"
          strokeWidth="2"
        />
        <text x="14" y="22" fontSize="10" fill="#059669" fontWeight="bold">+</text>
        <text x="14" y="38" fontSize="10" fill="#dc2626" fontWeight="bold">-</text>
        <text x="32" y="30" fontSize="8" fill="#1d4ed8" fontFamily="monospace">
          {String(data?.label ?? "OA")}
        </text>
      </svg>
    </div>
  )
}
