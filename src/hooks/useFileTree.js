import { useEffect, useRef } from 'react'
import { getFileTree } from '../api/filesApi'
import { useExplorerStore } from '../store/explorerStore'

export function useFileTree(intervalMs = 3000) {
  const setFileTree = useExplorerStore((s) => s.setFileTree)
  const timerRef = useRef(null)

  const fetch = async () => {
    try {
      const tree = await getFileTree()
      setFileTree(tree)
    } catch {
      // backend not ready yet
    }
  }

  useEffect(() => {
    fetch()
    timerRef.current = setInterval(fetch, intervalMs)
    return () => clearInterval(timerRef.current)
  }, [])
}
