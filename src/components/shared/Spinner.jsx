export default function Spinner({ size = 4 }) {
  return (
    <div
      className={`w-${size} h-${size} border-2 border-gray-600 border-t-purple-400 rounded-full animate-spin`}
    />
  )
}
