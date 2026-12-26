import { Bell, Search, User2 } from 'lucide-react'
import Btn from './Btn'

export default function Toolbar() {
  return (
    <div className='aff-flex ai-mil gap-3'>
     <Btn icon={Search} />
     <Btn icon={Bell} />
     <Btn icon={User2} />
    </div>
  )
}
