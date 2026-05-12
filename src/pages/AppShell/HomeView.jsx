import { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { PixelAvatar, PRESENCES, MOOD_GLYPHS, ME, DMS } from './_shared'
import styles from './AppShell.module.css'

/* ═══════════════════════════════════════════════════════════
   HOME VIEW — Dashboard retrô com módulos
   Inspirações: BeOS, NeXTSTEP, MSN main panel
   Cada card é uma "janela" temática com função única
   ═══════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────────────────
   ATALHOS — eventos fake do feed (em produção viriam do server)
   ───────────────────────────────────────────────────── */
const ACTIVITY_EVENTS = [
  { id: 'e1', kind: 'mood',   from: 'nocturne', text: 'mudou status pra night 🌙', at: '5min',  glyph: '🌙' },
  { id: 'e2', kind: 'spark',  from: 'kernel',   text: 'ganhou 1 spark de @aurora',  at: '8min',  glyph: '✦' },
  { id: 'e3', kind: 'play',   from: 'aurora',   text: 'tá ouvindo Solar Power',     at: '12min', glyph: '♪' },
  { id: 'e4', kind: 'login',  from: 'vela',     text: 'entrou no ARKO',             at: '24min', glyph: '◆' },
  { id: 'e5', kind: 'card',   from: 'nocturne', text: 'editou seu profile card',    at: '1h',    glyph: '◈' },
  { id: 'e6', kind: 'mood',   from: 'kernel',   text: 'mudou activity pra Factorio', at: '2h',   glyph: '🎮' },
]

const ANNOUNCEMENTS = [
  { id: 'a1', tag: 'NEW',    title: 'tema âmbar disponível', text: 'ative em → perfil → tema' },
  { id: 'a2', tag: 'EVENT',  title: '002 dias pro aniversário', text: 'do ARKO. Convide alguém.' },
  { id: 'a3', tag: 'V1.0.3', title: 'changelog', text: 'salas de voz · efeito VHS · emojis pixel' },
]

const MY_PLAYLIST = [
  { artist: 'Vanessa Carlton', track: 'A Thousand Miles' },
  { artist: 'Daft Punk',       track: 'Something About Us' },
  { artist: 'Air',             track: 'Talisman' },
  { artist: 'Boards of Canada', track: 'Roygbiv' },
  { artist: 'Tycho',           track: 'A Walk' },
]

/* ─────────────────────────────────────────────────────────
   COMPONENTES INTERNOS
   ───────────────────────────────────────────────────── */

/* Window / módulo / card retrô */
const RetroWindow = ({ title, glyph = '◆', children, className = '', onClose }) => (
  <section className={`${styles.retroWindow} ${className}`}>
    <header className={styles.retroWindowBar}>
      <span className={styles.retroWindowTitle}>
        <span className={styles.retroWindowGlyph}>{glyph}</span>
        {title}
      </span>
      <span className={styles.retroWindowDots}>
        <span /><span /><span />
      </span>
    </header>
    <div className={styles.retroWindowBody}>
      {children}
    </div>
  </section>
)

/* Buddy item compacto */
const BuddyItem = ({ dm, onClick }) => {
  const presence = PRESENCES[dm.presence]
  return (
    <button className={styles.buddyItem} onClick={onClick}>
      <span className={styles.buddyDot}
        style={{ background: presence.color }} />
      <div className={styles.buddyAvatar}
        style={{ borderColor: dm.color }}>
        <PixelAvatar id={dm.avatarId} color={dm.color} size={20} />
      </div>
      <span className={styles.buddyName}
        style={{ color: dm.color }}>
        @{dm.callsign}
      </span>
      {dm.activity && (
        <span className={styles.buddyActivity}>
          ▶ {dm.activity}
        </span>
      )}
      {dm.unread > 0 && (
        <span className={styles.buddyUnread}
          style={{ background: dm.color }}>
          {dm.unread}
        </span>
      )}
    </button>
  )
}

/* ─────────────────────────────────────────────────────────
   HOME VIEW
   ───────────────────────────────────────────────────── */

const HomeView = ({ dms, onNotify }) => {
  const navigate = useNavigate()
  const [eqTick, setEqTick] = useState(0)

  // Tick pra equalizer (faz ele se sentir vivo)
  useEffect(() => {
    const t = setInterval(() => setEqTick(x => x + 1), 600)
    return () => clearInterval(t)
  }, [])

  const onlineDms  = useMemo(() => dms.filter(d =>
    d.presence === 'online' || d.presence === 'away' || d.presence === 'dnd'
  ), [dms])

  const offlineDms = useMemo(() => dms.filter(d =>
    d.presence === 'invis'
  ), [dms])

  const dmsWithUnread = useMemo(() =>
    dms.filter(d => d.unread > 0)
       .sort((a, b) => b.unread - a.unread),
    [dms]
  )

  const totalUnread = dms.reduce((sum, d) => sum + d.unread, 0)

  /* Saudação dinâmica baseada na hora */
  const hour = new Date().getHours()
  const greeting = hour < 6  ? 'madrugada de'
                 : hour < 12 ? 'manhã de'
                 : hour < 18 ? 'tarde de'
                 :             'noite de'

  const dateStr = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long', day: '2-digit', month: 'short',
  }).toLowerCase()

  return (
    <div className={styles.homeView}>
      {/* Greeting bar — compacta, uma linha */}
      <div className={styles.homeGreetingBar}>
        <span className={styles.homeGreetingGlyph}>◆</span>
        <span className={styles.homeGreetingTxt}>
          <span className={styles.homeGreetingHi}>{greeting}</span>
          <span className={styles.homeGreetingName}
            style={{ color: ME.color, filter: 'drop-shadow(0 0 4px currentColor)' }}>
            @{ME.callsign}
          </span>
          <span className={styles.homeGreetingDate}>· {dateStr}</span>
          {totalUnread > 0 && (
            <span className={styles.homeGreetingUnread}>
              ({totalUnread} {totalUnread === 1 ? 'mensagem nova' : 'mensagens novas'})
            </span>
          )}
        </span>
        <span className={styles.homeGreetingMeta}>
          {ME.presence} · {ME.mood && MOOD_GLYPHS[ME.mood]} {ME.mood}
        </span>
      </div>

      {/* Grid de módulos */}
      <div className={styles.homeDashboard}>

        {/* ─── BUDDY LIST ─── */}
        <RetroWindow
          title="buddy_list.exe"
          glyph="◆"
          className={styles.modBuddyList}>
          <div className={styles.buddySection}>
            <div className={styles.buddySectionLabel}>
              <span>★ FAVORITOS</span>
              <span className={styles.buddySectionCount}>—</span>
            </div>
            <div className={styles.buddySectionEmpty}>
              <em>arraste amigos aqui</em>
            </div>
          </div>

          <div className={styles.buddySection}>
            <div className={styles.buddySectionLabel}>
              <span>◆ ONLINE</span>
              <span className={styles.buddySectionCount}>{onlineDms.length}</span>
            </div>
            <div className={styles.buddySectionList}>
              {onlineDms.map(dm => (
                <BuddyItem key={dm.id} dm={dm}
                  onClick={() => navigate(`/app/dm/${dm.callsign}`)} />
              ))}
            </div>
          </div>

          {offlineDms.length > 0 && (
            <div className={styles.buddySection}>
              <div className={styles.buddySectionLabel}>
                <span>◇ OFFLINE</span>
                <span className={styles.buddySectionCount}>{offlineDms.length}</span>
              </div>
              <div className={styles.buddySectionList}>
                {offlineDms.map(dm => (
                  <BuddyItem key={dm.id} dm={dm}
                    onClick={() => navigate(`/app/dm/${dm.callsign}`)} />
                ))}
              </div>
            </div>
          )}
        </RetroWindow>

        {/* ─── ACTIVITY FEED ─── */}
        <RetroWindow
          title="activity_feed.exe"
          glyph="✦"
          className={styles.modActivity}>
          <div className={styles.activityList}>
            {ACTIVITY_EVENTS.map(ev => {
              const dm = DMS.find(d => d.callsign === ev.from)
              if (!dm) return null
              return (
                <button
                  key={ev.id}
                  className={styles.activityItem}
                  onClick={() => navigate(`/app/dm/${dm.callsign}`)}>
                  <span className={styles.activityGlyph}>{ev.glyph}</span>
                  <div className={styles.activityBody}>
                    <span className={styles.activityName}
                      style={{ color: dm.color }}>
                      @{dm.callsign}
                    </span>
                    <span className={styles.activityText}>{ev.text}</span>
                  </div>
                  <span className={styles.activityTime}>{ev.at}</span>
                </button>
              )
            })}
          </div>
        </RetroWindow>

        {/* ─── MAILBOX ─── */}
        <RetroWindow
          title="mailbox.exe"
          glyph="◈"
          className={styles.modMailbox}>
          {dmsWithUnread.length === 0 ? (
            <div className={styles.mailboxEmpty}>
              <div className={styles.mailboxEmptyGlyph}>◇</div>
              <em>nenhuma mensagem nova</em>
              <span>caixa em paz</span>
            </div>
          ) : (
            <div className={styles.mailboxList}>
              {dmsWithUnread.map(dm => (
                <button key={dm.id} className={styles.mailboxItem}
                  onClick={() => navigate(`/app/dm/${dm.callsign}`)}
                  style={{ '--card-accent': dm.color }}>
                  <div className={styles.mailboxAvatar}
                    style={{ borderColor: dm.color }}>
                    <PixelAvatar id={dm.avatarId} color={dm.color} size={28} />
                  </div>
                  <div className={styles.mailboxInfo}>
                    <span className={styles.mailboxName}
                      style={{ color: dm.color }}>
                      @{dm.callsign}
                    </span>
                    <span className={styles.mailboxPreview}>
                      {dm.lastMessage}
                    </span>
                  </div>
                  <span className={styles.mailboxUnread}
                    style={{ background: dm.color }}>
                    {dm.unread}
                  </span>
                </button>
              ))}
            </div>
          )}
        </RetroWindow>

        {/* ─── NOW PLAYING ─── */}
        <RetroWindow
          title="now_playing.exe"
          glyph="♪"
          className={styles.modPlaying}>
          <div className={styles.playingNow}>
            <div className={styles.playingEqualizer}>
              <span style={{ height: `${30 + (eqTick % 3) * 22}%` }} />
              <span style={{ height: `${50 + ((eqTick + 1) % 3) * 22}%` }} />
              <span style={{ height: `${20 + ((eqTick + 2) % 3) * 30}%` }} />
              <span style={{ height: `${60 + ((eqTick + 1) % 4) * 12}%` }} />
              <span style={{ height: `${40 + ((eqTick + 3) % 3) * 18}%` }} />
            </div>

            <div className={styles.playingInfo}>
              <div className={styles.playingTrack}>
                {MY_PLAYLIST[0].track}
              </div>
              <div className={styles.playingArtist}>
                {MY_PLAYLIST[0].artist}
              </div>
            </div>

            <span className={styles.playingBadge}
              style={{ color: ME.color, borderColor: ME.color }}>
              ◆ ON AIR
            </span>
          </div>

          <div className={styles.playingDivider}>// SIDE B — UPCOMING</div>

          <div className={styles.playingQueue}>
            {MY_PLAYLIST.slice(1, 4).map((t, i) => (
              <div key={i} className={styles.playingQueueItem}>
                <span className={styles.playingQueueNum}>0{i + 2}</span>
                <span className={styles.playingQueueTrack}>{t.track}</span>
                <span className={styles.playingQueueArtist}>— {t.artist}</span>
              </div>
            ))}
          </div>
        </RetroWindow>

        {/* ─── ANNOUNCEMENTS ─── */}
        <RetroWindow
          title="announcements.txt"
          glyph="◉"
          className={styles.modAnnounce}>
          <div className={styles.announceList}>
            {ANNOUNCEMENTS.map(a => (
              <article key={a.id} className={styles.announceItem}>
                <span className={styles.announceTag}>{a.tag}</span>
                <div className={styles.announceBody}>
                  <span className={styles.announceTitle}>{a.title}</span>
                  <span className={styles.announceText}>{a.text}</span>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.announceFooter}>
            <em>// próxima atualização: real-time + grupos</em>
          </div>
        </RetroWindow>

      </div>
    </div>
  )
}

export default HomeView
