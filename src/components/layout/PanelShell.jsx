import { useCallback, useState } from 'react'
import ResizeHandle from './ResizeHandle'

const MIN = 180
const MAX = 600

export default function PanelShell({ left, center, right }) {
  const [leftW, setLeftW] = useState(260)
  const [rightW, setRightW] = useState(380)

  const dragLeft = useCallback((dx) => setLeftW((w) => Math.max(MIN, Math.min(MAX, w + dx))), [])
  const dragRight = useCallback((dx) => setRightW((w) => Math.max(MIN, Math.min(MAX, w - dx))), [])

  return (
    <div className="flex flex-1 overflow-hidden">
      <div style={{ width: leftW }} className="shrink-0 flex flex-col overflow-hidden bg-gray-950">
        {left}
      </div>
      <ResizeHandle onDrag={dragLeft} />
      <div className="flex-1 min-w-0 flex flex-col overflow-hidden bg-gray-950">
        {center}
      </div>
      <ResizeHandle onDrag={dragRight} />
      <div style={{ width: rightW }} className="shrink-0 flex flex-col overflow-hidden bg-gray-950">
        {right}
      </div>
    </div>
  )
}
