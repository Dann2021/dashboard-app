import { Camera, CreditCard, KeyRound, Mail, Phone, Save, Shield, Trash2, User, UserCircle } from "lucide-react"
import { useState } from "react"
import { Card } from "../../composants"
import Btn from "../../composants/Btn"
import Input from "../../composants/ui/Input"

// ---- Sections de navigation ----
const sections = [
    { id: "profil",    label: "Profil",          icone: UserCircle },
    { id: "securite",  label: "Sécurité",         icone: Shield },
    { id: "abonnement",label: "Abonnement",        icone: CreditCard },
]

export default function Compte() {
    const [section, setSection] = useState("profil")

    return (
        <div className="mh-6">

            {/* Header */}
            <div className="aff-flex ai-mil jc-sb my-3">
                <h2>Mon compte</h2>
                <Btn theme="clair" className="ronde bouton-icone" icon={Save}  >Sauvegarder</Btn>
            </div>

            <div className="aff-flex jc-sb ai-deb gap-4 fd-col fd-myn-ligne">

                {/* Sidebar navigation */}
                <Card className={"bloc-myn-2 w-full"} style={{ border: "1px solid var(--border)", flexShrink: 0, padding: "8px" }}>
                   
                   <Card.Corps>
                     {sections.map(s => {
                        const Icone = s.icone
                        const actif = section === s.id
                        return (
                            <div
                                key={s.id}
                                onClick={() => setSection(s.id)}
                                className="aff-flex ai-mil gap-2 ronde-1 px-2 py-1 mb-1"
                                style={{
                                    cursor: "pointer",
                                    background: actif ? "rgba(56,189,248,0.08)" : "transparent",
                                    color: actif ? "#38BDF8" : "var(--text-muted)",
                                    transition: "all .15s",
                                }}
                            >
                                <Icone size={15} strokeWidth={1.5} />
                                <span className="taille-pt" style={{ fontWeight: actif ? 500 : 400 }}>
                                    {s.label}
                                </span>
                            </div>
                        )
                    })}

                   </Card.Corps>
                   
                </Card>

                {/* Contenu */}
                <div className="bloc-myn-10  w-full" style={{flex: 1}}>
                    {section === "profil"     && <SectionProfil />}
                    {section === "securite"   && <SectionSecurite />}
                    {section === "abonnement" && <SectionAbonnement />}
                </div>

            </div>
        </div>
    )
}

// ---- Section Profil ----
const SectionProfil = () => (
    <div className="aff-flex fd-col gap-3">

        {/* Avatar */}
        <Card style={{ border: "1px solid var(--border)" }}>
            <Card.Corps>
                <p className="te-gras mb-3" style={{ color: "var(--text-primary)" }}>Photo de profil</p>
                <div className="aff-flex ai-mil  gap-4">
                    <div className="aff-flex ai-mil jc-mil cercle" style={{
                        width: "72px", height: "72px",
                        background: "rgba(56,189,248,0.12)",
                        flexShrink: 0,
                        border: "2px solid rgba(56,189,248,0.3)",
                    }}>
                        <User size={32} strokeWidth={1.25} style={{ color: "#38BDF8" }} />
                    </div>
                    <div className="aff-flex fd-col gap-2">
                        <Btn theme="clair" className="ronde bouton-icone" icon={Camera}>
                            Changer la photo
                        </Btn>
                        <p className="taille-pt" style={{ color: "var(--text-muted)" }}>
                            JPG, PNG. Max 2MB.
                        </p>
                    </div>
                </div>
            </Card.Corps>
        </Card>

        {/* Infos personnelles */}
        <Card style={{ border: "1px solid var(--border)" }}>
            <Card.Corps>
                <p className="te-gras mb-3" style={{ color: "var(--text-primary)" }}>
                    Informations personnelles
                </p>
                <div className="aff-flex fd-col gap-3 mh-2">
                    <div className="aff-flex gap-6 fd-col jc-pt-sb jc-myn-deb fd-myn-ligne fd-pt-ligne mh-2">
                        <Input
                           
                            placeholder="Dann"
                            classNameSurcharge="bloc-12 bloc-myn-5 bloc-pt-6 "
                            dataType="arrondie"
                            simple
                        >
                            <User size={14} className="iconeElement" />
                        </Input>
                        <Input
                          
                            placeholder="Sloann"
                            classNameSurcharge="bloc-12 bloc-myn-5 bloc-pt-6"
                            dataType="arrondie"
                            simple
                        >
                            <User size={14} className="iconeElement" />
                        </Input>
                    </div>
                    <Input
                       
                        type="email"
                        placeholder="dann@example.com"
                        classNameSurcharge="bloc-12 bloc-myn-5 bloc-pt-12"
                        dataType="arrondie"
                        simple
                    >
                        <Mail size={14} className="iconeElement" />
                    </Input>
                    <Input
                     
                        type="tel"
                        placeholder="+241 00 00 00 00"
                        classNameSurcharge="bloc-12 bloc-myn-5 bloc-pt-12"
                        dataType="arrondie"
                        simple
                    >
                        <Phone size={14} className="iconeElement" />
                    </Input>
                </div>
            </Card.Corps>
        </Card>

        {/* Danger zone */}
        <Card style={{ border: "1px solid rgba(239,68,68,0.2)" }}>
            <Card.Corps>
                <p className="te-gras mb-1" style={{ color: "#EF4444" }}>Zone dangereuse</p>
                <p className="taille-pt mb-3" style={{ color: "var(--text-muted)" }}>
                    La suppression de ton compte est irréversible.
                </p>
                <Btn icon={Trash2} style={{
                    background: "rgba(239,68,68,0.08)",
                    color: "#EF4444",
                    border: "1px solid rgba(239,68,68,0.2)",
                }}>
                    Supprimer mon compte
                </Btn>
            </Card.Corps>
        </Card>

    </div>
)

// ---- Section Sécurité ----
const SectionSecurite = () => (
    <div className="aff-flex fd-col gap-3">

        {/* Mot de passe */}
        <Card style={{ border: "1px solid var(--border)" }}>
            <Card.Corps>
                <p className="te-gras mb-3" style={{ color: "var(--text-primary)" }}>
                    Changer le mot de passe
                </p>
                <div className="aff-flex fd-col gap-9 mh-6 p-2">
                    <Input
                        label="Mot de passe actuel"
                        type="password"
                        placeholder="••••••••"
                        classNameSurcharge="bloc-12 bloc-myn-5 bloc-pt-10"
                        dataType="arrondie"
                        simple
                    >
                        <KeyRound size={14} className="iconeElement" />
                    </Input>
                    <Input
                        label="Nouveau mot de passe"
                        type="password"
                        placeholder="••••••••"
                        classNameSurcharge="bloc-12 bloc-myn-5 bloc-pt-10"
                        dataType="arrondie"
                        simple
                    >
                        <KeyRound size={14} className="iconeElement" />
                    </Input>
                    <Input
                        label="Confirmer le mot de passe"
                        type="password"
                        placeholder="••••••••"
                        classNameSurcharge="bloc-12 bloc-myn-5 bloc-pt-10"
                        dataType="arrondie"
                        simple
                    >
                        <KeyRound size={14} className="iconeElement" />
                    </Input>
                    <div>
                        <Btn theme="clair" className="ronde bouton-icone" icon={Save}>
                            Mettre à jour
                        </Btn>
                    </div>
                </div>
            </Card.Corps>
        </Card>

        {/* Sessions */}
        <Card style={{ border: "1px solid var(--border)" }}>
            <Card.Corps>
                <p className="te-gras mb-3" style={{ color: "var(--text-primary)" }}>
                    Sessions actives
                </p>
                {[
                    { device: "Chrome · Windows", lieu: "Libreville, Gabon", actif: true },
                    { device: "Firefox · Android", lieu: "Port-Gentil, Gabon", actif: false },
                ].map((s, i) => (
                    <div
                        key={i}
                        className="aff-flex ai-mil jc-sb mb-2"
                        style={{
                            padding: "10px 12px",
                            borderRadius: "8px",
                            background: "var(--bg-surface-2)",
                        }}
                    >
                        <div>
                            <p className="taille-pt te-gras" style={{ color: "var(--text-primary)" }}>
                                {s.device}
                            </p>
                            <p className="taille-pt" style={{ color: "var(--text-muted)" }}>{s.lieu}</p>
                        </div>
                        {s.actif
                            ? <span className="badge taille-pt te-gras" style={{
                                background: "rgba(34,197,94,.12)", color: "#16A34A"
                              }}>Session actuelle</span>
                            : <Btn icon={Trash2} style={{ color: "#EF4444" }} />
                        }
                    </div>
                ))}
            </Card.Corps>
        </Card>

    </div>
)

// ---- Section Abonnement ----
const SectionAbonnement = () => (
    <div className="aff-flex fd-col gap-3">

        {/* Plan actuel */}
        <Card style={{ border: "1px solid rgba(56,189,248,0.3)", background: "rgba(56,189,248,0.04)" }}>
            <Card.Corps>
                <div className="aff-flex ai-mil jc-sb mb-2">
                    <p className="te-gras" style={{ color: "var(--text-primary)" }}>Plan actuel</p>
                    <span className="badge taille-pt te-gras" style={{
                        background: "rgba(56,189,248,0.12)", color: "#38BDF8"
                    }}>
                        Pro
                    </span>
                </div>
                <p className="taille-pt mb-3" style={{ color: "var(--text-muted)" }}>
                    Renouvellement le 21 juin 2026
                </p>
                <div className="aff-flex ai-mil gap-2">
                    <Btn theme="clair" className="ronde" icon={CreditCard}>
                        Changer de plan
                    </Btn>
                    <Btn icon={Trash2} style={{ color: "#EF4444" }}>
                        Annuler
                    </Btn>
                </div>
            </Card.Corps>
        </Card>

        {/* Fonctionnalités incluses */}
        <Card style={{ border: "1px solid var(--border)" }}>
            <Card.Corps>
                <p className="te-gras mb-3" style={{ color: "var(--text-primary)" }}>
                    Inclus dans ton plan
                </p>
                {[
                    "Projets illimités",
                    "Gestion CRM complète",
                    "Analytics avancés",
                    "Support prioritaire",
                    "Export de données",
                ].map((f, i) => (
                    <div key={i} className="aff-flex ai-mil gap-2 mb-2">
                        <span style={{
                            width: "18px", height: "18px",
                            borderRadius: "50%",
                            background: "rgba(34,197,94,.12)",
                            color: "#16A34A",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: "11px", flexShrink: 0,
                        }}>✓</span>
                        <span className="taille-pt" style={{ color: "var(--text-secondary)" }}>{f}</span>
                    </div>
                ))}
            </Card.Corps>
        </Card>

        {/* Historique facturation */}
        <Card style={{ border: "1px solid var(--border)" }}>
            <Card.Corps >
                <p className="te-gras mb-3" style={{ color: "var(--text-primary)" }}>
                    Historique de facturation
                </p>
                {[
                    { date: "21 mai 2026",  montant: "9 900 FCFA", statut: "Payé" },
                    { date: "21 avr. 2026", montant: "9 900 FCFA", statut: "Payé" },
                    { date: "21 mar. 2026", montant: "9 900 FCFA", statut: "Payé" },
                ].map((f, i) => (
                    <div
                        key={i}
                        className="aff-flex ai-mil jc-sb"
                        style={{
                            padding: "9px 0",
                            borderBottom: i < 2 ? "1px solid var(--border)" : "none",
                        }}
                    >
                        <p className="taille-pt" style={{ color: "var(--text-muted)" }}>{f.date}</p>
                        <p className="taille-pt te-gras" style={{ color: "var(--text-primary)" }}>
                            {f.montant}
                        </p>
                        <span className="badge taille-pt te-gras" style={{
                            background: "rgba(34,197,94,.12)", color: "#16A34A"
                        }}>
                            {f.statut}
                        </span>
                    </div>
                ))}
            </Card.Corps>
        </Card>

    </div>
)