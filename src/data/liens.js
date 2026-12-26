import {
  ArrowLeftRight,
  BarChart2,
  Bell,
  ClipboardList,
  CreditCard,
  DollarSign,
  FileText,
  Filter,
  FolderOpen,
  LayoutGrid,
  TrendingUp,
  User,
  UserCircle,
  Users
} from "lucide-react";

// — Général —
export const liensGeneral = [
  {
    id: "dashboard",
    lien: "/",
    label: "Dashboard",
    icone: LayoutGrid,
    etat: true,
  },
  {
    id: "notifs",
    lien: "notifications",
    label: "Notifications",
    icone: Bell,
    etat: false,
  },
];

// — Projets —
export const liensProjets = [
  {
    id: "mes-projets",
    lien: "projets",
    label: "Mes projets",
    icone: FolderOpen,
    etat: false,
  },
  /*{
    id: "creer-projet",
    lien: "creer-projet",
    label: "Créer un projet",
    icone: PlusCircle,
    etat: false,
  },
  {
    id: "taches",
    lien: "taches",
    label: "Tâches",
    icone: CheckSquare,
    etat: false,
  },*/
];

// — Finances —
export const liensFinances = [
  {
    id: "vue-emsemble",
    lien: "vue-ensemble",
    label: "Vue d'ensemble",
    icone: DollarSign,
    etat: false,
  },
  {
    id: "transactions",
    lien: "transactions",
    label: "Transactions",
    icone: ArrowLeftRight,
    etat: false,
  },
  {
    id: "revenus",
    lien: "revenus",
    label: "Revenus / Dépenses",
    icone: TrendingUp,
    etat: false,
  },
  {
    id: "factures",
    lien: "factures",
    label: "Factures",
    icone: FileText,
    etat: false,
  },
];

// — CRM —
export const liensCRM = [
  {
    id: "clients",
    lien: "clients",
    label: "Clients",
    icone: Users,
    etat: false,
  },
  {
    id: "contacts",
    lien: "contacts",
    label: "Contacts",
    icone: User,
    etat: false,
  },
  {
    id: "pipeline",
    lien: "pipeline",
    label: "Pipeline",
    icone: Filter,
    etat: false,
  },
];

// — Analytics —
export const liensAnalytics = [
  {
    id: "rapports",
    lien: "rapports",
    label: "Rapports",
    icone: ClipboardList,
    etat: false,
  },
  {
    id: "statistiques",
    lien: "stats",
    label: "Statistiques",
    icone: BarChart2,
    etat: false,
  },
];

// — Paramètres —
export const liensSettings = [
  {
    id: "compte",
    lien: "compte",
    label: "Mon compte",
    icone: UserCircle,
    etat: false,
  },
  {
    id: "membres",
    lien: "membres",
    label: "Membres / Rôles",
    icone: Users,
    etat: false,
  },
  {
    id: "abonnement",
    lien: "abonnement",
    label: "Abonnement",
    icone: CreditCard,
    etat: false,
  },
];