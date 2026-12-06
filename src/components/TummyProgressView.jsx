import { toLocalDateKey } from '../utils/dateUtils'

const DAYS = 14
const DAY_LETTERS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש']

const minutesOf = (event) => {
  const seconds = Number(event.details?.duration)
  if (!Number.isFinite(seconds) || seconds <= 0) return 0
  return seconds / 60
}

const buildDays = (events) => {
  const totals = new Map()
  events.forEach((event) => {
    if (event.event_type !== 'tummy') return
    const minutes = minutesOf(event)
    if (!minutes) return
    const key = toLocalDateKey(event.timestamp)
    totals.set(key, (totals.get(key) || 0) + minutes)
  })

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const days = []
  for (let offset = DAYS - 1; offset >= 0; offset -= 1) {
    const day = new Date(today)
    day.setDate(today.getDate() - offset)
    const key = toLocalDateKey(day)
    days.push({
      key,
      label: DAY_LETTERS[day.getDay()],
      minutes: Math.round(totals.get(key) || 0),
      isToday: offset === 0
    })
  }
  return days
}

const TummyProgressView = ({ events }) => {
  const hasAny = events.some((event) => event.event_type === 'tummy' && minutesOf(event) > 0)
  const days = buildDays(events)
  const maxMinutes = Math.max(...days.map((day) => day.minutes), 1)
  const todayMinutes = days[days.length - 1]?.minutes || 0
  const periodMinutes = days.reduce((sum, day) => sum + day.minutes, 0)

  return (
    <div className="mb-5 mt-2">
      <h2 className="text-lg font-bold text-gray-800 mb-1">מעקב זמן בטן</h2>
      <p className="text-sm text-gray-500 mb-4">דקות על הבטן בכל יום, 14 הימים האחרונים</p>

      {!hasAny ? (
        <div className="bg-white rounded-2xl shadow-sm p-6 text-center">
          <p className="text-gray-400">אין עדיין זמן בטן</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <p className="text-sm font-medium text-gray-700 mb-4">
            היום: <span className="font-bold text-emerald-600">{todayMinutes} דק&apos;</span>
          </p>
          <div className="flex items-end gap-1 h-40">
            {days.map((day) => {
              const height = day.minutes === 0 ? 4 : Math.max(8, (day.minutes / maxMinutes) * 100)
              return (
                <div key={day.key} className="flex-1 min-w-0 flex flex-col items-center justify-end h-full">
                  <span className="text-[10px] text-gray-500 mb-1 leading-none h-3">
                    {day.minutes || ''}
                  </span>
                  <div
                    className={`w-full max-w-[18px] rounded-t-md ${day.isToday ? 'bg-emerald-500' : 'bg-emerald-200'}`}
                    style={{ height: `${height}%` }}
                    title={`${day.minutes} דקות`}
                  />
                  <span className={`text-[10px] mt-1 ${day.isToday ? 'font-bold text-emerald-700' : 'text-gray-400'}`}>
                    {day.label}
                  </span>
                </div>
              )
            })}
          </div>
          <p className="text-xs text-gray-500 text-center mt-4">
            סה״כ 14 ימים: {periodMinutes} דקות
          </p>
        </div>
      )}
    </div>
  )
}

export default TummyProgressView
