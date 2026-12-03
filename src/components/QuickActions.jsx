import { useState } from 'react'
import { Baby, Package, Moon, Activity, Pill, Plus } from 'lucide-react'
import ActionModal from './ActionModal'
import { ACTION_OPTIONS } from '../utils/eventOptions'

const QuickActions = ({ onAddEvent }) => {
  const [activeModal, setActiveModal] = useState(null)

  const actions = [
    {
      id: 'breastfeed',
      icon: Baby,
      label: 'הנקה',
      color: 'breastfeed',
      options: ACTION_OPTIONS.breastfeed
    },
    {
      id: 'diaper',
      icon: Package,
      label: 'החתלה',
      color: 'diaper',
      options: ACTION_OPTIONS.diaper
    },
    {
      id: 'sleep',
      icon: Moon,
      label: 'שינה',
      color: 'sleep',
      options: ACTION_OPTIONS.sleep
    },
    {
      id: 'tummy',
      icon: Activity,
      label: 'זמן בטן',
      color: 'tummy',
      durationOptions: [5, 10, 20, 30]
    },
    {
      id: 'medication',
      icon: Pill,
      label: 'תרופות',
      color: 'medication',
      options: ACTION_OPTIONS.medication
    },
    {
      id: 'other',
      icon: Plus,
      label: 'אחר',
      color: 'other',
      customInput: true
    }
  ]

  const handleActionClick = (action) => {
    setActiveModal(action.id)
  }

  const handleModalSubmit = async (eventType, details) => {
    await onAddEvent(eventType, details)
    setActiveModal(null)
  }

  return (
    <>
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-800 mb-3">פעולות מהירות</h2>
        <div className="grid grid-cols-2 gap-2.5">
          {actions.map((action) => {
            const Icon = action.icon
            const bgColors = getColorClasses(action.color)

            return (
              <button
                key={action.id}
                onClick={() => handleActionClick(action)}
                className={`${bgColors} 
                  hover:shadow-lg active:scale-95 transition-all duration-200 
                  rounded-xl p-4 flex flex-col items-center justify-center gap-2 
                  font-semibold shadow-md touch-manipulation
                  min-h-[88px]`}
              >
                <Icon size={26} strokeWidth={2} className="text-white drop-shadow-md" />
                <span className="text-sm text-white drop-shadow-md">{action.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Modals */}
      {activeModal && (
        <ActionModal
          action={actions.find(a => a.id === activeModal)}
          onClose={() => setActiveModal(null)}
          onSubmit={handleModalSubmit}
        />
      )}
    </>
  )
}

// Helper function to get color classes
const getColorClasses = (color) => {
  const colorMap = {
    breastfeed: 'bg-gradient-to-br from-pink-200 to-pink-400',
    diaper: 'bg-gradient-to-br from-amber-200 to-amber-400',
    sleep: 'bg-gradient-to-br from-purple-300 to-purple-500',
    tummy: 'bg-gradient-to-br from-emerald-200 to-emerald-400',
    medication: 'bg-gradient-to-br from-red-200 to-red-400',
    other: 'bg-gradient-to-br from-indigo-300 to-indigo-500'
  }
  return colorMap[color] || colorMap.other
}

export default QuickActions
