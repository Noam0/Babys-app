import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const SLIDE_MS = 220

const ViewsDrawer = ({ open, views, activeId, onSelect, onClose }) => {
  const [mounted, setMounted] = useState(open)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (open) {
      setMounted(true)
      const frame = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(frame)
    }

    setVisible(false)
    const timer = setTimeout(() => setMounted(false), SLIDE_MS)
    return () => clearTimeout(timer)
  }, [open])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 z-[60]" dir="rtl">
      <button
        type="button"
        aria-label="סגור תפריט"
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      <aside
        className={`absolute top-0 right-0 h-full w-72 max-w-[85vw] bg-white shadow-2xl flex flex-col pt-safe-top transition-transform duration-200 ease-out ${
          visible ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-800">עוד</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-600"
            aria-label="סגור"
          >
            <X size={18} />
          </button>
        </div>
        <nav className="p-3 space-y-1">
          {views.map(({ id, label, icon: Icon }) => {
            const active = id === activeId
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelect(id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-right transition-colors ${
                  active ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon size={18} />
                <span>{label}</span>
              </button>
            )
          })}
        </nav>
      </aside>
    </div>
  )
}

export default ViewsDrawer
