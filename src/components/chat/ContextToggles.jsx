import { useChatStore } from '../../store/chatStore'

function Toggle({ checked, onChange, label, color = 'purple' }) {
  const colors = {
    purple: { on: 'bg-purple-600', off: 'bg-gray-700' },
    blue: { on: 'bg-blue-600', off: 'bg-gray-700' },
  }
  const { on, off } = colors[color]

  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <div
        onClick={onChange}
        className={`relative w-8 h-4 rounded-full transition-colors ${checked ? on : off}`}
      >
        <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-4' : 'translate-x-0.5'}`}/>
      </div>
      <span className={`text-xs ${checked ? 'text-gray-200' : 'text-gray-500'}`}>{label}</span>
    </label>
  )
}

export default function ContextToggles() {
  const { useRefactoredDocs, referGraph, toggleRefactoredDocs, toggleReferGraph } = useChatStore()

  return (
    <div className="px-3 py-2 border-b border-gray-800 flex items-center gap-4 bg-gray-950">
      <Toggle checked={useRefactoredDocs} onChange={toggleRefactoredDocs} label="Docs" color="blue" />
      <Toggle checked={referGraph} onChange={toggleReferGraph} label="Graph" color="purple" />
    </div>
  )
}
