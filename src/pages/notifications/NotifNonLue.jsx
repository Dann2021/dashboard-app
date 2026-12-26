// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from 'framer-motion'
import NotifItem from './NotifItem'

export default function NotifNonLue({ nonLues, onDelete, iconeType }) {
  return (
    <AnimatePresence>
      {nonLues.length > 0 && (
        <motion.div
          key="non-lues"
          layout
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
          className="mh-6"
        >
          <p className="tt-maj mb-3 ls-4" style={{
            fontSize: "12px",
            fontWeight: 500,
            color: "var(--text-muted)"
          }}>
            Non lues
          </p>

          <div className="aff-flex fd-col gap-2">
            <AnimatePresence>
              {nonLues.map((n, i) => (
                <motion.div
                  key={n.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10, height: 0 }}
                  transition={{ duration: 0.25, delay: i * 0.05 }}
                >
                  <NotifItem
                    iconeType={iconeType}
                    onDelete={onDelete}
                    notif={n}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}