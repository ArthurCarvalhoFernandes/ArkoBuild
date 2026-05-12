import { useNavigate, useLocation } from 'react-router-dom'
import ArkoLogo from '../../components/ui/ArkoLogo'
import styles from './AppShell.module.css'

/* ═══════════════════════════════════════════════════════════
   RAIL — coluna vertical estreita (60px)
   Logo + atalhos principais + adicionar server
   ═══════════════════════════════════════════════════════ */

const Rail = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const isHome = location.pathname === '/app' || location.pathname === '/app/'
  const isDM = location.pathname.startsWith('/app/dm')

  return (
    <nav className={styles.rail}>
      {/* Logo ARKO — clica pra ir pra home */}
      <button className={styles.railLogo}
        onClick={() => navigate('/app')}
        title="início">
        <ArkoLogo size={28} color="#1a1610" />
      </button>

      <div className={styles.railDiv} />

      <button
        className={`${styles.railBtn} ${isHome ? styles.railBtnOn : ''}`}
        onClick={() => navigate('/app')}
        title="início"
      >
        ★
      </button>

      <button
        className={`${styles.railBtn} ${isDM ? styles.railBtnOn : ''}`}
        onClick={() => navigate('/app')}
        title="mensagens"
      >
        ◆
      </button>

      <button className={styles.railBtn}
        title="descobrir (em breve)"
        disabled>
        ◉
      </button>

      <div className={styles.railSpacer} />

      <button className={styles.railAdd}
        title="adicionar servidor (em breve)"
        disabled>
        +
      </button>

      <button className={styles.railProfile}
        onClick={() => navigate('/profile')}
        title="meu perfil">
        <svg width="18" height="18" viewBox="0 0 13 13"
          style={{ imageRendering: 'pixelated', display: 'block' }}>
          <rect x="2" y="2" width="9" height="9" fill="#d0ff41" />
          <rect x="4" y="5" width="1" height="2" fill="#06060f" />
          <rect x="8" y="5" width="1" height="2" fill="#06060f" />
          <rect x="5" y="8" width="3" height="1" fill="#06060f" />
        </svg>
      </button>
    </nav>
  )
}

export default Rail
