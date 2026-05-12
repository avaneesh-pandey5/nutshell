export default function Button({ children, onClick, variant = 'default', size = 'sm', disabled, className = '' }) {
  const base = 'inline-flex items-center gap-1 rounded font-medium transition-colors focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer'
  const sizes = { xs: 'px-2 py-0.5 text-xs', sm: 'px-3 py-1 text-xs', md: 'px-4 py-1.5 text-sm' }
  const variants = {
    default: 'bg-gray-700 hover:bg-gray-600 text-gray-100',
    primary: 'bg-purple-600 hover:bg-purple-500 text-white',
    ghost: 'bg-transparent hover:bg-gray-800 text-gray-400 hover:text-gray-200',
    danger: 'bg-red-800 hover:bg-red-700 text-white',
  }
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}
