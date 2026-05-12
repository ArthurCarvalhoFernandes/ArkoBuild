import { useState, useEffect } from 'react'
import { Routes, Route, useLocation, useNavigate, useParams } from 'react-router-dom'
import AppWindow from '../../components/ui/AppWindow'
import { DMS, INITIAL_MESSAGES } from './_shared'
import Rail from './Rail'
import Sidebar from './Sidebar'
import HomeView from './HomeView'
import DMView from './DMView'
import SystemBar from './SystemBar'
import styles from './AppShell.module.css'

/* ═══════════════════════════════════════════════════════════
   APP SHELL
   Rail (60px) | Sidebar (280px) | Content (flex)
   System bar fica na ordem natural do flow (32px)
   ═══════════════════════════════════════════════════════ */

const AppShell = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [notification, setNotification] = useState(null)

  const isHome = location.pathname === '/app' || location.pathname === '/app/'
  const isDM = location.pathname.startsWith('/app/dm')

  const callsignFromUrl = isDM ? location.pathname.split('/app/dm/')[1] : null
  const activeDm = callsignFromUrl ? DMS.find(d => d.callsign === callsignFromUrl) : null

  const handleNotify = (msg) => {
    setNotification(msg)
    setTimeout(() => setNotification(null), 2400)
  }

  return (
    <div className={styles.root}>
      <div className={styles.bgGrid} />
      <div className={styles.watermark}>ARKO</div>

      <AppWindow title={isHome ? 'ARKO · INÍCIO' : `ARKO · MESSENGER · @${callsignFromUrl || 'dm'}`}
        className={styles.window}>
        <div className={styles.layout}>
          <Rail />

          <Sidebar
            dms={DMS}
            onGoHome={() => navigate('/app')}
            isHome={isHome}
          />

          <main className={styles.content}>
            <Routes>
              <Route index element={<HomeView dms={DMS} onNotify={handleNotify} />} />
              <Route path="dm/:callsign" element={
                <DMView
                  dms={DMS}
                  messages={messages}
                  setMessages={setMessages}
                  onNotify={handleNotify}
                />
              } />
            </Routes>
          </main>
        </div>
      </AppWindow>

      <SystemBar activeDm={activeDm} isHome={isHome} />

      {notification && (
        <div className={styles.toast}>{notification}</div>
      )}
    </div>
  )
}

export default AppShell
