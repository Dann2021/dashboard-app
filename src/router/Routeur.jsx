import { Route, Routes } from "react-router-dom";

// Imports directs (plus de lazy)
import Rapports from "../pages/analytics/Rapports";
import Statistiques from "../pages/analytics/Statistiques";
import Clients from "../pages/crm/Clients";
import Contacts from "../pages/crm/Contacts";
import Pipeline from "../pages/crm/Pipeline";
import Dashboard from "../pages/dashboard/Dashboard";
import Factures from "../pages/finances/Factures";
import Revenus from "../pages/finances/Revenus";
import Transactions from "../pages/finances/Transactions";
import VueEnsemble from "../pages/finances/VueEnsemble";
import Home from "../pages/home/Home";
import Notifications from "../pages/notifications/Notifications";
import Abonnement from "../pages/parametres/Abonnement";
import Compte from "../pages/parametres/Compte";
import Membres from "../pages/parametres/Membres";
import NouveauProjet from "../pages/projets/NouveauProjet";
import Projets from "../pages/projets/Projets";
import Taches from "../pages/taches/Taches";


function Routeur() {
  return (
    <Routes>
     
      <Route path="/" element={<Home />}> 

        <Route index  element={<Dashboard />}/>
        <Route path="notifications"  element={<Notifications />}/>
        <Route path="projets"  element={<Projets />}/>
        <Route path="creer-projet"  element={<NouveauProjet />}/>
        <Route path="taches"  element={<Taches />}/>
        <Route path="vue-ensemble"  element={<VueEnsemble />}/>
        <Route path="transactions"  element={<Transactions />}/>
        <Route path="revenus"  element={<Revenus />}/>
        <Route path="factures"  element={<Factures />}/>
        <Route path="clients"  element={<Clients />}/>
        <Route path="contacts"  element={<Contacts />}/>
        <Route path="pipeline"  element={<Pipeline />}/>
        <Route path="rapports"  element={<Rapports />}/>
        <Route path="stats"  element={<Statistiques />}/>
        <Route path="compte"  element={<Compte />}/>
        <Route path="membres"  element={<Membres />}/>
        <Route path="abonnement"  element={<Abonnement />}/>
      </Route>
        
    
    </Routes>
  );
}

export default Routeur;