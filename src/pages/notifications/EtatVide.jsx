// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from 'framer-motion'

export default function EtatVide({ icone: Icone, message, padding = "60px 0" }) {
  return (
    <AnimatePresence>
      <motion.div
        key="vide"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className="aff-flex fd-col ai-mil jc-mil gap-3"
        style={{ padding, color: "var(--text-muted)" }}
      >
        {Icone && <Icone size={40} strokeWidth={1.25} />}
        <p style={{ fontSize: "14px" }}>{message}</p>
      </motion.div>
    </AnimatePresence>
  )
}