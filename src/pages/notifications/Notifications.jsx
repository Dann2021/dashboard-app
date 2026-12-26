
import { Bell } from "lucide-react"
import { useState } from "react"
import EtatVide from "./EtatVide"
import HeaderNotif from "./HeaderNotif"
import NotifLues from "./NotifLues"
import NotifNonLue from "./NotifNonLue"

// ---- Données ----
const notifications = [
    {
        id: 1,
        type: "paiement",
        titre: "Facture #1042 payée",
        description: "Ngomo Mba a réglé 45 000 FCFA pour le projet AirLiv.",
        temps: "il y a 2h",
        lu: false,
        couleur: "#38BDF8",
    },
    {
        id: 2,
        type: "projet",
        titre: "Nouveau projet créé",
        description: "Le projet Orion v0.1 a été ajouté avec succès.",
        temps: "il y a 5h",
        lu: false,
        couleur: "#A78BFA",
    },
    {
        id: 3,
        type: "client",
        titre: "Nouveau client enregistré",
        description: "Ange Loemba a été ajouté à la liste des clients.",
        temps: "hier",
        lu: false,
        couleur: "#34D399",
    },
    {
        id: 4,
        type: "alerte",
        titre: "Échéance de facture proche",
        description: "La facture #1038 expire dans 2 jours.",
        temps: "hier",
        lu: true,
        couleur: "#F97316",
    },
    {
        id: 5,
        type: "paiement",
        titre: "Facture #1035 payée",
        description: "Marie Obame a réglé 75 000 FCFA pour le projet AirLiv.",
        temps: "il y a 3 jours",
        lu: true,
        couleur: "#38BDF8",
    },
    {
        id: 6,
        type: "projet",
        titre: "Tâche complétée",
        description: "La tâche \"Intégration API\" du projet Orion est terminée.",
        temps: "il y a 5 jours",
        lu: true,
        couleur: "#A78BFA",
    },
]

const iconeType = {
    paiement: "💳",
    projet: "📁",
    client: "👤",
    alerte: "⚠️",
}

// ---- Page ----
export default function Notifications() {
    const [notifs, setNotifs] = useState(notifications)
    const nonLues = notifs.filter(n => !n.lu)
    const lues = notifs.filter(n => n.lu)


    const onDelete = (id) => {
        setNotifs(notifs.filter(n => n.id !== id))
    }

    return (
        <div className="mh-5 p-1">

            {/* Header */}

            <HeaderNotif nonLues={nonLues} />
            {/* Non lues */}
            <NotifNonLue iconeType={iconeType} nonLues={nonLues} onDelete={onDelete} />
            {/* Lues */}
            <NotifLues iconeType={iconeType} lues={lues} onDelete={onDelete} />

            {/* Vide */}
            {notifs.length === 0 && <EtatVide icone={Bell} message={"Aucune notifications"} />
            }

        </div>
    )
}
