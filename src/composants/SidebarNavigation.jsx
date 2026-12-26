import clsx from "clsx";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import Lien from "./ui/Lien";

export default function SidebarNavigation({ liens, title }) {
  const location = useLocation();

  const itemVariants = {
    hover: { background: "var(--bg-surface-2)" },
  };

  return (
    <div className="mh-1">
      <p
        className="taille-pt fira tt-maj"
        style={{ color: "var(--text-muted)" }}
      >
        {title}
      </p>
      <ul className="lst-aucun mh-2">
        {liens.map((element) => {
          const actif = location.pathname.endsWith(element.lien);
          const Icone = element.icone; // composant icône

          return (
            <motion.li
              key={element.id}
              whileHover="hover"
              variants={itemVariants}
              transition={{ duration: 0.2 }}
              className={clsx(
                "ronde-1 mb-1 aff-flex jc-sb ai-mil gap-2 px-2 py-1 curseur-pointeur",
              )}
              style={{
                background: actif
                  ? "rgba(56, 189, 248, 0.12)"
                  : "rgba(0,0,0,0)",
              }}
            >
              <div className="aff-flex ai-mil gap-3">
                <Icone
                  className={clsx(
                    actif ? "couleur-primaire" : "couleur-texte-mute",
                  )}
                  strokeWidth={1.25}
                  size={16}
                />
                <Lien
                  style={{ fontSize: "0.875rem" }}
                  className={clsx(
                    actif ? "couleur-primaire" : "couleur-texte-mute",
                    "inter",
                  )}
                  chemin={element.lien}
                >
                  {element.label}
                </Lien>
              </div>
              {actif && <span className="tag-dot-2"></span>}
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
