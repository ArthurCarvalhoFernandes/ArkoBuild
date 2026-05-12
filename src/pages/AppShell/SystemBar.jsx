import { useParams } from 'react-router-dom'
import { ME } from './_shared'
import styles from './AppShell.module.css'

/* ═══════════════════════════════════════════════════════════
   SYSTEM BAR — rodapé com comandos + contexto
   ═══════════════════════════════════════════════════════ */

const SystemBar = ({ activeDm, isHome }) => (
  <div className={styles.systemBar}>
    <div className={styles.systemBarLeft}>
      <span className={styles.systemBarCmd}>
        <span className={styles.systemBarKey}>[⌘K]</span> busca
      </span>
      <span className={styles.systemBarCmd}>
        <span className={styles.systemBarKey}>[↑/↓]</span> navega
      </span>
      <span className={styles.systemBarCmd}>
        <span className={styles.systemBarKey}>[ESC]</span> sair
      </span>
      <span className={styles.systemBarCmd}>
        <span className={styles.systemBarKey}>[TAB]</span> atalhos
      </span>
    </div>
    <div className={styles.systemBarRight}>
      {isHome ? (
        <span className={styles.systemBarDm}>no início</span>
      ) : activeDm ? (
        <span className={styles.systemBarDm}>
          em conversa com <strong style={{ color: activeDm.color }}>@{activeDm.callsign}</strong>
        </span>
      ) : null}
      <span className={styles.systemBarMe}>@{ME.callsign}</span>
    </div>
  </div>
)

export default SystemBar
