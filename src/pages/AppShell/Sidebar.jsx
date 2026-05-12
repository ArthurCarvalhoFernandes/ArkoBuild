import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { PixelAvatar, PRESENCES, ME } from './_shared'
import styles from './AppShell.module.css'

/* ═══════════════════════════════════════════════════════════
   SIDEBAR — segunda coluna (280px)
   Busca + lista de DMs + lista de servidores + user bar
   ═══════════════════════════════════════════════════════ */

const Sidebar = ({ dms, onGoHome, isHome }) => {
  const navigate = useNavigate()
  const { callsign: activeCallsign } = useParams()
  const [search, setSearch] = useState('')

  const filteredDms = search.trim()
    ? dms.filter(d =>
        d.callsign.toLowerCase().includes(search.toLowerCase()) ||
        d.displayName.toLowerCase().includes(search.toLowerCase())
      )
    : dms

  const totalUnread = dms.reduce((sum, d) => sum + d.unread, 0)

  return (
    <aside className={styles.sidebar}>
      {/* Search */}
      <div className={styles.sidebarSearch}>
        <span className={styles.sidebarSearchPrefix}>/</span>
        <input
          className={styles.sidebarSearchInput}
          placeholder="buscar amigos..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Home shortcut */}
      <button
        className={`${styles.sidebarHomeBtn} ${isHome ? styles.sidebarHomeBtnOn : ''}`}
        onClick={onGoHome}
      >
        <span className={styles.sidebarHomeIcon}>★</span>
        <span className={styles.sidebarHomeTxt}>início</span>
        {totalUnread > 0 && (
          <span className={styles.sidebarHomeBadge}>{totalUnread}</span>
        )}
      </button>

      {/* Seção AMIGOS (DMs) */}
      <div className={styles.sidebarSection}>
        <div className={styles.sidebarSectionHead}>
          <span className={styles.sidebarSectionLabel}>◆ AMIGOS</span>
          <span className={styles.sidebarSectionCount}>{dms.length}</span>
        </div>

        <div className={styles.sidebarList}>
          {filteredDms.map(dm => {
            const presence = PRESENCES[dm.presence]
            const on = dm.callsign === activeCallsign
            return (
              <button
                key={dm.id}
                className={`${styles.dmItem} ${on ? styles.dmItemOn : ''}`}
                onClick={() => navigate(`/app/dm/${dm.callsign}`)}
              >
                <div className={styles.dmItemAvatarWrap}>
                  <div className={styles.dmItemAvatar} style={{ borderColor: dm.color }}>
                    <PixelAvatar id={dm.avatarId} color={dm.color} size={26} />
                  </div>
                  <span
                    className={`${styles.dmItemPresenceDot} ${presence.blink ? styles.presenceDotBlink : ''}`}
                    style={{ background: presence.color }}
                  />
                </div>

                <div className={styles.dmItemMain}>
                  <div className={styles.dmItemName}
                    style={{ color: on ? dm.color : undefined }}>
                    @{dm.callsign}
                  </div>
                  <div className={styles.dmItemPreview}>
                    {dm.lastMessage}
                  </div>
                </div>

                {dm.unread > 0 && (
                  <span className={styles.dmItemUnread} style={{ background: dm.color }}>
                    {dm.unread}
                  </span>
                )}
              </button>
            )
          })}

          {filteredDms.length === 0 && search && (
            <div className={styles.sidebarEmpty}>
              nenhum amigo com "{search}"
            </div>
          )}
        </div>
      </div>

      {/* Seção SERVIDORES (placeholder) */}
      <div className={styles.sidebarSection}>
        <div className={styles.sidebarSectionHead}>
          <span className={styles.sidebarSectionLabel}>◉ SERVIDORES</span>
        </div>

        <div className={styles.sidebarList}>
          <button className={styles.serverItem} disabled>
            <span className={styles.serverItemIcon}>★</span>
            <span className={styles.serverItemName}>ARKO INC.</span>
            <span className={styles.serverItemMeta}>em breve</span>
          </button>

          <button className={styles.serverItemAdd} disabled>
            + adicionar servidor
          </button>
        </div>
      </div>

      {/* User bar (rodapé) */}
      <div className={styles.sidebarUserBar}>
        <button
          className={styles.userBarAvatar}
          onClick={() => navigate('/profile')}
          title="editar perfil"
        >
          <PixelAvatar id={ME.avatarId} color={ME.color} size={30} />
          <span className={styles.userBarPresence}
            style={{ background: PRESENCES[ME.presence].color }} />
        </button>
        <div className={styles.userBarInfo}>
          <div className={styles.userBarName} style={{ color: ME.color }}>
            @{ME.callsign}
          </div>
          <div className={styles.userBarStatus}>
            <span className={styles.userBarStatusDot}
              style={{ background: PRESENCES[ME.presence].color }} />
            {PRESENCES[ME.presence].label}
          </div>
        </div>
        <button
          className={styles.userBarGear}
          onClick={() => navigate('/profile')}
          title="configurações"
        >
          ⚙
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
