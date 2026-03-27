"use client"

import { ZapIcon } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export const componentTypes = [
  {
    type: "resistor",
    label: "抵抗",
    symbol: "R",
    description: "Resistor (IEC)",
    defaultData: { label: "R1" },
  },
  {
    type: "capacitor",
    label: "コンデンサ",
    symbol: "C",
    description: "Capacitor",
    defaultData: { label: "C1" },
  },
  {
    type: "inductor",
    label: "インダクタ",
    symbol: "L",
    description: "Inductor / Coil",
    defaultData: { label: "L1" },
  },
  {
    type: "voltageSource",
    label: "電圧源",
    symbol: "V",
    description: "Voltage Source",
    defaultData: { label: "5V" },
  },
  {
    type: "led",
    label: "LED",
    symbol: "D",
    description: "Light-Emitting Diode",
    defaultData: { label: "D1" },
  },
  {
    type: "switch",
    label: "スイッチ",
    symbol: "SW",
    description: "Switch",
    defaultData: { label: "SW1" },
  },
  {
    type: "opamp",
    label: "OP-AMP",
    symbol: "⊕",
    description: "Operational Amplifier",
    defaultData: { label: "U1" },
  },
  {
    type: "vcc",
    label: "VCC",
    symbol: "▲",
    description: "Power Supply Rail",
    defaultData: { label: "VCC" },
  },
  {
    type: "gnd",
    label: "GND",
    symbol: "⏚",
    description: "Ground",
    defaultData: {},
  },
]

interface ComponentPaletteProps {
  onDragStart: (e: React.DragEvent, type: string, defaultData: Record<string, unknown>) => void
}

export function ComponentPalette({ onDragStart }: ComponentPaletteProps) {
  return (
    <aside className="w-52 shrink-0 border-r border-border bg-muted/20 flex flex-col">
      <div className="px-3 py-3 border-b border-border">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <ZapIcon className="h-4 w-4 text-primary" />
          素子パネル
        </div>
        <p className="text-xs text-muted-foreground mt-1">ドラッグしてキャンバスへ追加</p>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        <p className="text-xs font-medium text-muted-foreground px-1 pt-1">基本素子</p>
        {componentTypes.map((comp) => (
          <div
            key={comp.type}
            draggable
            onDragStart={(e) => onDragStart(e, comp.type, comp.defaultData)}
            className="flex items-center gap-3 rounded-md px-2 py-2 cursor-grab hover:bg-accent hover:text-accent-foreground transition-colors select-none active:cursor-grabbing border border-transparent hover:border-border"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-white border border-border font-mono text-xs font-bold text-primary shadow-sm">
              {comp.symbol}
            </div>
            <div>
              <p className="text-xs font-medium text-foreground">{comp.label}</p>
              <p className="text-xs text-muted-foreground">{comp.description}</p>
            </div>
          </div>
        ))}
        <Separator className="my-2" />
        <p className="text-xs text-muted-foreground px-1">
          💡 素子同士のハンドルをドラッグして接続
        </p>
      </div>
    </aside>
  )
}
