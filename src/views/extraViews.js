import { Activity } from 'lucide-react'
import TummyProgressView from '../components/TummyProgressView'

// Extra screens opened from the top menu. Add a row here to get a new menu item.
export const EXTRA_VIEWS = [
  {
    id: 'tummy',
    label: 'מעקב זמן בטן',
    icon: Activity,
    component: TummyProgressView
  }
]
