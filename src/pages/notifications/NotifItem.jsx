import { Check, Trash2 } from "lucide-react";
import { Card } from "../../composants";
import Btn from "../../composants/Btn";

export default function NotifItem({ notif, onDelete, iconeType }) {
    return (
        <Card
            style={{
                border: "1px solid var(--border)",
                opacity: notif.lu ? 0.6 : 1,
                transition: "opacity .15s",
            }}
        >
            <Card.Corps>
                <div className="aff-flex ai-mil gap-3">
                    {/* Icône type */}
                    <div className="w-1 h-1 ronde aff-flex jc-mil ai-mil taille-myn" style={{
                        background: `${notif.couleur}18`,
                        flexShrink: 0,
                    }}>
                        {iconeType[notif.type]}
                    </div>

                    {/* Contenu */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="aff-flex ai-mil gap-2 mb-1">
                            <p className="te-moyen" style={{ fontSize: "13px",
                                color: "var(--text-primary)" }}>
                                {notif.titre}
                            </p>
                            {!notif.lu && (
                                <span className="cercle" style={{
                                    width: "6px", height: "6px",
                                    background: "#38BDF8",
                                    flexShrink: 0,
                                }} />
                            )}
                        </div>
                        <p className="over-cache" style={{ fontSize: "12px", color: "var(--text-muted)",
                            whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
                            {notif.description}
                        </p>
                    </div>

                    {/* Temps + actions */}
                    <div className="aff-flex fd-col ai-fin gap-2" style={{ flexShrink: 0 }}>
                        <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                            {notif.temps}
                        </span>
                        <div className="aff-flex ai-mil gap-1">
                            {!notif.lu && <Btn icon={Check} title={"Marquer comme lu"} />}
                            <Btn icon={Trash2} title={"Supprimer"} onClick={() => onDelete(notif.id)} />
                        </div>
                    </div>

                </div>
            </Card.Corps>
        </Card>
    )
}