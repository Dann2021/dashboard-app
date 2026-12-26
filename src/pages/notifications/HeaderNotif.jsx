import { CheckCheck, Filter } from 'lucide-react'
import Btn from '../../composants/Btn'

export default function HeaderNotif({ nonLues }) {
  return (
      <div className="aff-flex ai-mil jc-sb my-3">
                <div className="aff-flex ai-mil gap-2">
                    <h2>Notifications</h2>
                    {nonLues.length > 0 && (
                        <span className='taille-pt te-moyen ronde' style={{
                            padding: "2px 8px",
                            background: "rgba(56,189,248,0.12)",
                            color: "#38BDF8",
                        }}>
                            {nonLues.length} nouvelles
                        </span>
                    )}
                </div>
                <div className="aff-flex ai-mil gap-2">
                    <Btn title={"Filtrer"} icon={Filter} />
                    <Btn title={"Tout marquer comme lu"} icon={CheckCheck} />
                </div>
            </div>
  )
}
