/* eslint-disable no-unused-vars */
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useState } from "react";

import Bouton from "./Bouton";
import TexteDegrade from "./TexteDegrade";

export default function Navigateur({ logo, texte }) {
  const [activeur, setActiveur] = useState(false);

  const ouverture = () => setActiveur(!activeur);


  // Synchronisation DOM + stockage

  
  return (
    <nav style={{background: "var(--bg-app)"}} className={"conteneur fixe haut-0 navigateur  z-50"}>
      <div className="elements">
        <div className="logo aff-flex ai-mil gap-2">
          
          <TexteDegrade
            as="h3"
            className="bricolage"
           
          >
            {texte}
          </TexteDegrade>
        </div>
        <div className="actions-btn">
          <div className="bt-user"></div>

          <div className="bt-hamburge aff-flex  ai-mil gap-5 aff-myn-none">
            {/*<Menu size={30} />*/}

            <div className="tag survol curseur-pointeur">
              <span className="tag-dot"></span>
              <p>Orion v0.1-alpha</p>
            </div>
           
          </div>
        </div>
      </div>

      <div className={`menu-conteneur ${activeur ? "activeur" : ""}`}>
        <ul className="menu">
          <li className="aff-flex ai-mil gap-5">
           
            <div className="tag survol curseur-pointeur">
              <span className="tag-dot"></span>
              <p>Orion v0.1-alpha </p>
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
}

const ToggleSwitch = ({ toggleTheme, theme }) => {
  return (
    <Bouton
      onClick={toggleTheme}
      taille={"min"}
      theme={theme === "dark" ? "sombre" : "claire"}
      className={"bouton-icone ronde-1"}
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === "dark" ? (
          <motion.div
            key="sun"
            initial={{ rotate: -90, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            exit={{ rotate: 90, scale: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Sun size={14} />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ rotate: 90, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            exit={{ rotate: -90, scale: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Moon size={14} />
          </motion.div>
        )}
      </AnimatePresence>
    </Bouton>
  );
};
