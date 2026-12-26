// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion";
import {
  Filter,
  FolderOpen,
  LayoutGrid,
  List,
  MoreHorizontal,
  Plus,
} from "lucide-react";
import { useState } from "react";
import { Card } from "../../composants";
import Btn from "../../composants/Btn";

// ---- Config statuts ----
const statutConfig = {
  Actif: { bg: "rgba(34,197,94,.12)", color: "#16A34A" },
  "En cours": { bg: "rgba(56,189,248,.12)", color: "#0284C7" },
  "En pause": { bg: "rgba(249,115,22,.12)", color: "#C2410C" },
  Terminé: { bg: "rgba(148,163,184,.12)", color: "#64748B" },
};

const fadeIn = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.25 },
};

const fmt = (n) => n.toLocaleString("fr-FR");

// ---- Données ----
const projets = [
  {
    id: 1,
    nom: "AirLiv",
    description: "Livraison peer-to-peer",
    statut: "Actif",
    revenus: 845000,
    couleur: "#38BDF8",
  },
  {
    id: 2,
    nom: "Orion",
    description: "Génération de code backend",
    statut: "En cours",
    revenus: 120000,
    couleur: "#A78BFA",
  },
  {
    id: 3,
    nom: "ColisGo",
    description: "Précurseur d'AirLiv",
    statut: "En pause",
    revenus: 30000,
    couleur: "#F97316",
  },
  {
    id: 4,
    nom: "Hub Business",
    description: "Dashboard multi-projets",
    statut: "Actif",
    revenus: 0,
    couleur: "#34D399",
  },
];

// ---- Page ----
export default function Projets() {
  const [vue, setVue] = useState("grille");

  return (
    <div className="mh-5">
      {/* Header */}
      <div className="aff-flex ai-mil jc-sb my-3">
        <div className="aff-flex ai-mil gap-2">
          <h2>Mes projets</h2>
          <span
            className="badge taille-pt te-gras"
            style={{
              background: "rgba(56,189,248,0.12)",
              color: "#38BDF8",
            }}
          >
            {projets.length}
          </span>
        </div>

        <div className="aff-flex ai-mil gap-2">
          <Btn icon={Filter} title="Filtrer" />

          {/* Toggle grille / liste */}
          <div
            className="aff-flex ai-mil"
            style={{
              border: "1px solid var(--border)",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <button
              onClick={() => setVue("grille")}
              className="aff-flex ai-mil jc-mil px-2 py-1"
              style={{
                background:
                  vue === "grille" ? "var(--bg-surface-2)" : "transparent",
                border: "none",
                borderRight: "1px solid var(--border)",
                cursor: "pointer",
                color:
                  vue === "grille"
                    ? "var(--text-primary)"
                    : "var(--text-muted)",
              }}
            >
              <LayoutGrid size={15} strokeWidth={1.5} />
            </button>
            <button
              onClick={() => setVue("liste")}
              className="aff-flex ai-mil jc-mil px-2 py-1"
              style={{
                background:
                  vue === "liste" ? "var(--bg-surface-2)" : "transparent",
                border: "none",
                cursor: "pointer",
                color:
                  vue === "liste" ? "var(--text-primary)" : "var(--text-muted)",
              }}
            >
              <List size={15} strokeWidth={1.5} />
            </button>
          </div>

          <Btn theme="clair" className="ronde  bouton-icone" icon={Plus}>
            Nouveau
          </Btn>
        </div>
      </div>

      {/* Vues avec animation */}
      <AnimatePresence mode="wait">
        {/* Vue grille */}
        {vue === "grille" && (
          <motion.div
            key="grille"
            {...fadeIn}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: "12px",
            }}
          >
            {projets.map((p) => (
              <ProjetCard key={p.id} projet={p} />
            ))}

            {/* Card créer */}
            <div
              className="aff-flex fd-col ai-mil jc-mil gap-2 ronde p-4"
              style={{
                border: "1px dashed var(--border)",
                cursor: "pointer",
                color: "var(--text-muted)",
                minHeight: "140px",
                transition: "border-color .15s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = "#38BDF8")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = "var(--border)")
              }
            >
              <Plus size={24} strokeWidth={1.25} />
              <span className="taille-pt">Créer un projet</span>
            </div>
          </motion.div>
        )}

        {/* Vue liste */}
        {vue === "liste" && (
          <motion.div key="liste" {...fadeIn}>
            <Card
              style={{
                border: "1px solid var(--border)",
                padding: 0,
                overflow: "hidden",
              }}
            >
              {/* En-tête */}
              <div
                className="taille-pt tt-maj"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 110px 150px 40px",
                  padding: "8px 16px",
                  borderBottom: "1px solid var(--border)",
                  color: "var(--text-muted)",
                  letterSpacing: "0.07em",
                  fontWeight: 500,
                }}
              >
                <span>Projet</span>
                <span>Statut</span>
                <span>Revenus</span>
                <span></span>
              </div>

              {/* Lignes */}
              {projets.map((p, i) => (
                <div
                  key={p.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 110px 150px 40px",
                    padding: "10px 16px",
                    borderBottom:
                      i < projets.length - 1
                        ? "1px solid var(--border)"
                        : "none",
                    alignItems: "center",
                    cursor: "pointer",
                    transition: "background .15s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "var(--bg-surface-2)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  {/* Nom + description */}
                  <div className="aff-flex ai-mil gap-2">
                    <div
                      className="aff-flex ai-mil jc-mil ronde-1"
                      style={{
                        width: "32px",
                        height: "32px",
                        background: `${p.couleur}18`,
                        flexShrink: 0,
                      }}
                    >
                      <FolderOpen
                        size={15}
                        strokeWidth={1.5}
                        style={{ color: p.couleur }}
                      />
                    </div>
                    <div>
                      <p
                        className="taille-pt te-gras"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {p.nom}
                      </p>
                      <p
                        className="taille-pt"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {p.description}
                      </p>
                    </div>
                  </div>

                  {/* Statut */}
                  <span
                    className="badge taille-pt te-gras"
                    style={{
                      background: statutConfig[p.statut]?.bg,
                      color: statutConfig[p.statut]?.color,
                      width: "fit-content",
                    }}
                  >
                    {p.statut}
                  </span>

                  {/* Revenus */}
                  <p
                    className="taille-pt te-gras"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {p.revenus > 0 ? `${fmt(p.revenus)} FCFA` : "—"}
                  </p>

                  {/* Actions */}
                  <Btn icon={MoreHorizontal} />
                </div>
              ))}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* État vide */}
      {projets.length === 0 && (
        <div
          className="aff-flex fd-col ai-mil jc-mil gap-3 my-6"
          style={{ color: "var(--text-muted)" }}
        >
          <FolderOpen size={40} strokeWidth={1.25} />
          <p className="taille-pt">Aucun projet pour le moment</p>
          <Btn theme="clair" className="ronde" icon={Plus}>
            Créer un projet
          </Btn>
        </div>
      )}
    </div>
  );
}

// ---- Card projet (grille) ----
const ProjetCard = ({ projet: p }) => (
  <Card
    className="w-full"
    style={{ border: "1px solid var(--border)", cursor: "pointer" }}
  >
    <Card.Corps>
      <div className="aff-flex jc-sb ai-mil mb-2">
        <div
          className="aff-flex ai-mil jc-mil ronde-1"
          style={{
            width: "36px",
            height: "36px",
            background: `${p.couleur}18`,
          }}
        >
          <FolderOpen
            size={18}
            strokeWidth={1.5}
            style={{ color: p.couleur }}
          />
        </div>
        <Btn icon={MoreHorizontal} />
      </div>

      <p className="te-gras mb-1" style={{ color: "var(--text-primary)" }}>
        {p.nom}
      </p>
      <p className="taille-pt mb-3" style={{ color: "var(--text-muted)" }}>
        {p.description}
      </p>
    </Card.Corps>

    <Card.Bas>
      <div
        className="aff-flex ai-mil jc-sb"
        style={{
          borderTop: "1px solid var(--border)",
          paddingTop: "10px",
        }}
      >
        <span
          className="badge taille-pt te-gras"
          style={{
            background: statutConfig[p.statut]?.bg,
            color: statutConfig[p.statut]?.color,
          }}
        >
          {p.statut}
        </span>
        <span
          className="taille-pt te-gras"
          style={{ color: "var(--text-primary)" }}
        >
          {p.revenus > 0 ? `${fmt(p.revenus)} FCFA` : "—"}
        </span>
      </div>
    </Card.Bas>
  </Card>
);
