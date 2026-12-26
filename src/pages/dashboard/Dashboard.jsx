import {
  Filter,
  LayoutGrid,
  MoreHorizontal,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { Card, Table } from "../../composants";
import Btn from "../../composants/Btn";
import Histogramme from "../../composants/Histogramme";

export default function Dashboard() {
  return (
    <div className="mh-5">
      {/* Header page */}
      <div className="aff-flex ai-mil jc-sb my-3">
        <h2>Dashboard</h2>
        <div className="aff-flex ai-mil gap-3">
          <Btn title={"Filtrage"} icon={Filter} />
          <Btn title={"Affichage"} icon={LayoutGrid} />
        </div>
      </div>

      {/* KPI Cards */}
      <h4 className="mb-2">Usage</h4>
      <div
        className="aff-flex fd-col fd-pt-ligne fd-myn-ligne gap-3 mh-2"
        style={{ paddingLeft: 0, paddingRight: 0 }}
      >
        <CardApp
          title={"Montant total"}
          valeur={"845 000"}
          variation={+12}
          sub={"vs mois dernier"}
          couleur={"#38BDF8"}
          progress={72}
        />
        <CardApp
          title={"Projets actifs"}
          valeur={"7"}
          unite={"projets"}
          variation={+2}
          sub={"3 en attente"}
          couleur={"#A78BFA"}
          progress={58}
        />
        <CardApp
          title={"Revenus"}
          valeur={"124"}
          unite={"clients"}
          variation={-3}
          sub={"12 nouveaux"}
          couleur={"#34D399"}
          progress={45}
        />
      </div>

      {/* Graphique + résumé */}
      <div className="aff-flex fd-col fd-myn-ligne gap-3 jc-myn-sb mh-10">
        <Histogramme className={"bloc-myn-8"} />
        <CardApp
          title={"Revenus ce mois"}
          valeur={"845 000"}
          variation={+12}
          sub={"vs mois dernier"}
          couleur={"#38BDF8"}
          progress={72}
        />
      </div>

      {/* Tableau — limité en largeur */}
      <div className="mh-6" style={{ maxWidth: "100%" }}>
        <div className="aff-flex ai-mil jc-sb mb-2">
          <h4>Clients récents</h4>
          <span
            style={{
              fontSize: "12px",
              color: "var(--text-muted)",
              cursor: "pointer",
            }}
          >
            Voir tout →
          </span>
        </div>
        <Table data={datas} columns={colonnes} />
      </div>
    </div>
  );
}

// ---- CardApp améliorée ----
const CardApp = ({
  title,
  valeur,
  unite = "FCFA",
  variation,
  sub,
  couleur,
  progress,
}) => {
  const hausse = variation >= 0;

  return (
    <Card
      className={"w-full bloc-12 bloc-pt-4 bloc-myn-4"}
      style={{ border: "1px solid var(--border)" }}
    >
      <Card.Header>
        <div className="aff-flex jc-sb ai-mil mb-2">
          <h4 style={{ fontSize: "13px", color: "var(--text-muted)" }}>
            {title}
          </h4>
          <div className="aff-flex ai-mil gap-1">
            {/* Badge variation */}
            {variation !== undefined && (
              <span
                className="aff-flex ai-mil gap-3 te-moyen"
                style={{
                  fontSize: "11px",

                  padding: "2px 7px",
                  borderRadius: "99px",
                  background: hausse
                    ? "rgba(34,197,94,.12)"
                    : "rgba(239,68,68,.12)",
                  color: hausse ? "#16A34A" : "#DC2626",
                }}
              >
                {hausse ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {Math.abs(variation)}%
              </span>
            )}
            <Btn icon={MoreHorizontal} />
          </div>
        </div>

        {/* Valeur principale */}
        <div className="aff-flex ai-mil gap-1 mb-1">
          <span className="te-gras texte-4">{valeur}</span>
          <span
            className="tt-maj"
            style={{ fontSize: "11px", color: "var(--text-muted)" }}
          >
            {unite}
          </span>
        </div>

        {/* Sous-texte */}
        {sub && (
          <p
            style={{
              fontSize: "11px",
              color: "var(--text-muted)",
              marginBottom: "8px",
            }}
          >
            {sub}
          </p>
        )}

        {/* Barre de progression */}
        {progress !== undefined && (
          <div
            style={{
              height: "3px",
              background: "var(--border)",
              borderRadius: "99px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background: couleur || "#38BDF8",
                borderRadius: "99px",
              }}
            />
          </div>
        )}
      </Card.Header>
    </Card>
  );
};

// ---- Données et colonnes du tableau ----
const colonnes = [
  { key: "client", label: "Client" },
  { key: "projet", label: "Projet" },
  { key: "montant", label: "Montant" },
  { key: "statut", label: "Statut" },
];

const datas = [
  {
    id: 1,
    client: "Ngomo Mba",
    projet: "AirLiv",
    montant: "45 000 FCFA",
    statut: "Payé",
  },
  {
    id: 2,
    client: "Dann Sloann",
    projet: "Orion",
    montant: "120 000 FCFA",
    statut: "En attente",
  },
  {
    id: 3,
    client: "Ange Loemba",
    projet: "ColisGo",
    montant: "30 000 FCFA",
    statut: "En cours",
  },
  {
    id: 4,
    client: "Marie Obame",
    projet: "AirLiv",
    montant: "75 000 FCFA",
    statut: "Payé",
  },
];
