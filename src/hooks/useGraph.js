import { useEffect } from 'react'
import { getGraph } from '../api/graphApi'
import { useGraphStore } from '../store/graphStore'

export function useGraph() {
  const setGraph = useGraphStore((s) => s.setGraph)

  useEffect(() => {
    getGraph()
      .then(setGraph)
      .catch(() => {})
  }, [])
}
