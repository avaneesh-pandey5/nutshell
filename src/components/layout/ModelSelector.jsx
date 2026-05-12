import { useEffect, useRef, useState } from 'react'
import { getConfig, setModel } from '../../api/configApi'
import { useAppStore } from '../../store/appStore'

const PROVIDER_LABELS = { claude: 'Claude', openai: 'OpenAI' }
const PROVIDER_COLORS = {
  claude: 'text-purple-400',
  openai: 'text-green-400',
}
const PROVIDER_DOT = {
  claude: 'bg-purple-400',
  openai: 'bg-green-400',
}

export default function ModelSelector() {
  const { activeProvider, activeModel, availableModels, setActiveConfig, setAvailableModels } =
    useAppStore()
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const ref = useRef()

  // Load config on mount
  useEffect(() => {
    getConfig()
      .then(({ active, models }) => {
        setAvailableModels(models)
        setActiveConfig(active.provider, active.model)
      })
      .catch(() => {})
  }, [])

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const select = async (provider, model) => {
    setOpen(false)
    if (provider === activeProvider && model === activeModel) return
    setSaving(true)
    try {
      await setModel(provider, model)
      setActiveConfig(provider, model)
    } catch {
      // best-effort
    } finally {
      setSaving(false)
    }
  }

  // Group models by provider, preserving order: claude first, then openai
  const groups = availableModels.reduce((acc, m) => {
    if (!acc[m.provider]) acc[m.provider] = []
    acc[m.provider].push(m)
    return acc
  }, {})
  const providerOrder = ['claude', 'openai'].filter((p) => groups[p])

  // Find label for active model
  const activeEntry = availableModels.find(
    (m) => m.provider === activeProvider && m.model === activeModel
  )
  const activeLabel = activeEntry?.label ?? activeModel

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        disabled={saving}
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-600 transition-colors text-xs text-gray-300 cursor-pointer disabled:opacity-50"
      >
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${PROVIDER_DOT[activeProvider] ?? 'bg-gray-400'}`} />
        <span className="max-w-28 truncate">{activeLabel}</span>
        <svg
          className={`w-3 h-3 text-gray-500 transition-transform shrink-0 ${open ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 w-52 bg-gray-900 border border-gray-700 rounded-lg shadow-2xl z-50 overflow-hidden py-1">
          {providerOrder.map((provider) => (
            <div key={provider}>
              <div className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest ${PROVIDER_COLORS[provider] ?? 'text-gray-400'}`}>
                {PROVIDER_LABELS[provider] ?? provider}
              </div>
              {groups[provider].map(({ model, label }) => {
                const isActive = provider === activeProvider && model === activeModel
                return (
                  <button
                    key={model}
                    onClick={() => select(provider, model)}
                    className={`w-full text-left flex items-center gap-2 px-3 py-1.5 text-xs transition-colors cursor-pointer
                      ${isActive
                        ? 'bg-gray-800 text-gray-100'
                        : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                      }`}
                  >
                    {isActive && (
                      <svg className="w-3 h-3 text-purple-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    )}
                    {!isActive && <span className="w-3 shrink-0" />}
                    <span>{label}</span>
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
