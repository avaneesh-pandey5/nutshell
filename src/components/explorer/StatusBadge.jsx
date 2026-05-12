const cfg = {
  A: { label: 'A', cls: 'text-green-400' },
  M: { label: 'M', cls: 'text-yellow-400' },
  D: { label: 'D', cls: 'text-red-400' },
  U: { label: 'U', cls: 'text-blue-400' },
}

export default function StatusBadge({ status }) {
  if (!status) return null
  const { label, cls } = cfg[status] || {}
  if (!label) return null
  return <span className={`text-xs font-bold ml-1 ${cls}`}>{label}</span>
}
