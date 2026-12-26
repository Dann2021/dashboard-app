/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion'
import { useState } from 'react'
import '../styles/virtualcard.css'

export default function VirtualCard({
  holder = 'Dann Moukouri',
  number = '4271 •••• •••• 8934',
  expires = '09 / 28',
  cvv = '352',
  network = 'VISA',
}) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className="card-scene">
      <motion.div
        className="card-wrap"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        onClick={() => setFlipped(f => !f)}
        style={{ transformStyle: 'preserve-3d', cursor: 'pointer' }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* ── FACE AVANT ── */}
        <div className="card-face card-front">
          <div className="shimmer" />
          <div className="card-top">
            <span className="bank-name">NeoBank</span>
            <span className="virtual-badge">Virtual</span>
          </div>
          <div className="chip-row">
            <div className="chip" />
            <ContactlessIcon />
          </div>
          <p className="card-number">{number}</p>
          <div className="card-bottom">
            <div>
              <p className="label">Card holder</p>
              <p className="value">{holder}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p className="label">Expires</p>
              <p className="value">{expires}</p>
            </div>
            <span className="network">{network}</span>
          </div>
        </div>

        {/* ── FACE ARRIÈRE ── */}
        <div className="card-face card-back">
          <div className="magstrip" />
          <div className="cvv-area">
            <span className="cvv-label">CVV</span>
            <span className="cvv-box">{cvv}</span>
          </div>
          <div className="back-network">
            <span className="network">{network}</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function ContactlessIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 2 Q18 8 18 12 Q18 16 12 22" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12 5 Q16 9 16 12 Q16 15 12 19" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12 8 Q14 10 14 12 Q14 14 12 16" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}