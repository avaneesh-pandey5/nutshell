import { useCallback, useRef } from 'react'

export default function ResizeHandle({ onDrag }) {
  const dragging = useRef(false)

  const onMouseDown = useCallback(
    (e) => {
      e.preventDefault()
      dragging.current = true

      const move = (ev) => {
        if (dragging.current) onDrag(ev.movementX)
      }
      const up = () => {
        dragging.current = false
        window.removeEventListener('mousemove', move)
        window.removeEventListener('mouseup', up)
      }

      window.addEventListener('mousemove', move)
      window.addEventListener('mouseup', up)
    },
    [onDrag]
  )

  return (
    <div
      onMouseDown={onMouseDown}
      className="w-1 shrink-0 cursor-col-resize bg-gray-800 hover:bg-purple-600 transition-colors"
    />
  )
}
