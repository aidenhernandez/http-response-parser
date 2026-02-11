interface RawInputProps {
  value: string
  onChange: (value: string) => void
  onParse: () => void
  placeholder: string
}

export default function RawInput({ value, onChange, onParse, placeholder }: RawInputProps) {
  return (
    <>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-56 font-mono text-sm bg-white border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
      />

      <button
        onClick={onParse}
        className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors cursor-pointer"
      >
        Parse
      </button>
    </>
  )
}
