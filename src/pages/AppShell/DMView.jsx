import { useState, useEffect, useRef, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PixelAvatar, PRESENCES, MOOD_GLYPHS, ME, groupMessages, now } from './_shared'
import styles from './AppShell.module.css'

/* ═══════════════════════════════════════════════════════════
   DM VIEW — uma conversa
   Header EXPANDIDO (170px) com cover area + perfil compacto
   Body + Input abaixo.
   ═══════════════════════════════════════════════════════ */

/* Gera padrão de cover baseado na cor phosphor do amigo.
   Futuro: usuário poderá subir imagem/escolher padrão manualmente. */
const getCoverStyle = (color) => ({
  background: `
    radial-gradient(ellipse 80% 60% at 20% 30%, ${color}33 0%, transparent 50%),
    radial-gradient(ellipse 70% 50% at 80% 70%, ${color}22 0%, transparent 50%),
    radial-gradient(circle at 50% 50%, ${color}0f 0%, transparent 70%),
    linear-gradient(135deg, #1a1610 0%, #0d0a06 100%)
  `,
})

/* ═══════════════════════════════════════════════════════════
   HEADER EXPANDIDO
   ═══════════════════════════════════════════════════════ */

const DMHeader = ({ dm, onAction, onExpandCard }) => {
  const presence = PRESENCES[dm.presence]

  return (
    <header className={styles.dmHeader}>
      {/* Cover area — fundo personalizável do amigo (hoje gerado a partir da cor) */}
      <div className={styles.dmCover} style={getCoverStyle(dm.color)}>
        {/* Padrão de stars sutil por cima */}
        <div className={styles.dmCoverPattern} style={{ '--cover-accent': dm.color }} />

        {/* Stripe decorativa na borda superior */}
        <div className={styles.dmCoverStripe}
          style={{ background: `linear-gradient(90deg, ${dm.color}, transparent 60%)` }} />

        {/* Botões de ação no canto superior direito, flutuando sobre o cover */}
        <div className={styles.dmHeaderActions}>
          <button className={styles.dmHeaderBtn} onClick={() => onAction('poke')}
            title="poke — atenção rápida">
            <span className={styles.dmHeaderBtnKey}>[P]</span>
            <span className={styles.dmHeaderBtnLabel}>Poke</span>
          </button>
          <button className={styles.dmHeaderBtn} onClick={() => onAction('spark')}
            title="spark — like + notif">
            <span className={styles.dmHeaderBtnKey}>[S]</span>
            <span className={styles.dmHeaderBtnLabel}>Spark</span>
          </button>
          <button className={styles.dmHeaderBtn} onClick={onExpandCard}
            title="ver card completo">
            <span className={styles.dmHeaderBtnKey}>[C]</span>
            <span className={styles.dmHeaderBtnLabel}>Card</span>
          </button>
          <button className={styles.dmHeaderBtnIcon} onClick={() => onAction('more')}
            title="mais">
            ⋯
          </button>
        </div>
      </div>

      {/* Linha do perfil — sobrepõe o cover na parte de baixo */}
      <div className={styles.dmProfileRow}>
        <div className={styles.dmAvatarWrap}
          onClick={onExpandCard}
          title="ver card completo">
          <div className={styles.dmAvatar}
            style={{ borderColor: dm.color, boxShadow: `5px 5px 0 rgba(0,0,0,0.8), 0 0 32px ${dm.color}77` }}>
            <PixelAvatar id={dm.avatarId} color={dm.color} size={72} />
          </div>
          <span
            className={`${styles.dmPresenceDot} ${presence.blink ? styles.presenceDotBlink : ''}`}
            style={{ background: presence.color, boxShadow: `0 0 10px ${presence.color}` }}
            title={presence.label}
          />
        </div>

        <div className={styles.dmProfileInfo}>
          <div className={styles.dmNameLine}>
            <span className={styles.dmCallsign} style={{ color: dm.color }}>
              @{dm.callsign}
            </span>
            <span className={styles.dmPresenceTxt}>
              <span className={styles.dmPresenceDotSmall}
                style={{ background: presence.color }} />
              {presence.label}
            </span>
            {dm.mood && (
              <span className={styles.dmMood} title={`mood: ${dm.mood}`}>
                {MOOD_GLYPHS[dm.mood]}
              </span>
            )}
          </div>

          <div className={styles.dmDisplayName}>{dm.displayName}</div>

          {dm.activity ? (
            <div className={styles.dmActivity}>
              <span className={styles.dmActivityPrefix}>▶</span>
              {dm.activity}
            </div>
          ) : (
            <div className={styles.dmTagline}>« {dm.tagline} »</div>
          )}

          <div className={styles.dmTags}>
            {dm.tags.slice(0, 2).map((t, i) => (
              <span key={i} className={styles.dmTag}
                style={{
                  background: i === 0 ? dm.color : 'transparent',
                  color: i === 0 ? '#1a1610' : 'rgba(245,241,230,0.55)',
                  borderColor: i === 0 ? dm.color : 'rgba(245,241,230,0.25)',
                }}>
                ◆ {t}
              </span>
            ))}
            <span className={styles.dmSince}>SINCE {dm.since}</span>
          </div>
        </div>
      </div>
    </header>
  )
}

/* ═══════════════════════════════════════════════════════════
   MENSAGEM (bloco)
   ═══════════════════════════════════════════════════════ */

const MessageBlock = ({ block, author }) => {
  const isMe = author.callsign === ME.callsign
  const first = block.messages[0]

  return (
    <div className={`${styles.msgBlock} ${isMe ? styles.msgBlockMe : ''}`}>
      <div className={styles.msgAvatarCol}>
        <div className={styles.msgAvatar}
          style={{ borderColor: author.color }}>
          <PixelAvatar id={author.avatarId} color={author.color} size={28} />
        </div>
      </div>

      <div className={styles.msgContent}>
        <div className={styles.msgHeader}>
          <span className={styles.msgAuthor} style={{ color: author.color }}>
            @{author.callsign}
          </span>
          {author.mood && (
            <span className={styles.msgAuthorMood} title={author.mood}>
              {MOOD_GLYPHS[author.mood]}
            </span>
          )}
          <span className={styles.msgTime}>{first.at}</span>
        </div>

        {block.messages.map(m => (
          <div key={m.id} className={styles.msgText}>
            {m.text}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   BODY
   ═══════════════════════════════════════════════════════ */

const DMBody = ({ messages, author }) => {
  const groups = useMemo(() => groupMessages(messages, ME.callsign), [messages])
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages.length])

  if (messages.length === 0) {
    return (
      <div className={styles.dmBody}>
        <div className={styles.emptyState}>
          <div className={styles.emptyStateGlyph}>◆</div>
          <div className={styles.emptyStateText}>
            // este é o começo da sua conversa com{' '}
            <strong style={{ color: author.color }}>@{author.callsign}</strong>
          </div>
          <div className={styles.emptyStateHint}>diz oi.</div>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.dmBody}>
      {groups.map(g => {
        if (g.type === 'divider') {
          return (
            <div key={g.id} className={styles.dayDivider}>
              <span className={styles.dayDividerLine} />
              <span className={styles.dayDividerLabel}>─── {g.day} ───</span>
              <span className={styles.dayDividerLine} />
            </div>
          )
        }
        const blockAuthor = g.from === ME.callsign ? ME : author
        return <MessageBlock key={g.id} block={g} author={blockAuthor} />
      })}
      <div ref={endRef} />
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   INPUT
   ═══════════════════════════════════════════════════════ */

const DMInput = ({ onSend, author }) => {
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  const inputRef = useRef(null)

  const handleSend = () => {
    const trimmed = value.trim()
    if (!trimmed) return
    onSend(trimmed)
    setValue('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const isCommand = value.startsWith('/')

  return (
    <div className={`${styles.inputDock} ${focused ? styles.inputDockFocused : ''}`}>
      <div className={styles.inputRow}>
        <span className={styles.inputPrefix}
          style={{ color: isCommand ? '#ff9900' : 'var(--arko-arc)' }}>
          {isCommand ? '/' : '>'}
        </span>
        <input
          ref={inputRef}
          className={styles.inputField}
          placeholder={`mensagem pra @${author.callsign}...`}
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          maxLength={2000}
        />
        <div className={styles.inputActions}>
          <button className={styles.inputAction}
            title="anexar arquivo — em breve" disabled>◈</button>
          <button className={styles.inputAction}
            title="enviar spark — em breve" disabled>✦</button>
          <button
            className={styles.inputSendBtn}
            onClick={handleSend}
            disabled={!value.trim()}
          >
            enviar <span className={styles.inputSendArrow}>↗</span>
          </button>
        </div>
      </div>

      <div className={styles.inputMeta}>
        {isCommand ? (
          <span className={styles.inputHintCmd}>
            <strong>comando:</strong> /poke /spark /send-card /mood /theme
          </span>
        ) : (
          <span className={styles.inputHint}>
            enter p/ enviar · shift+enter nova linha · / p/ comandos
          </span>
        )}
        <span className={styles.inputCount}>{value.length} / 2000</span>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   CARD POPUP
   ═══════════════════════════════════════════════════════ */

const CardPopup = ({ dm, onClose }) => (
  <div className={styles.popupOverlay} onClick={onClose}>
    <div className={styles.popupCard}
      onClick={e => e.stopPropagation()}
      style={{ '--card-accent': dm.color }}>
      <div className={styles.popupClose} onClick={onClose}>✕</div>

      <div className={styles.popupKicker}>◆ ARKO · PROFILE</div>
      <div className={styles.popupSerial}>KEY {dm.key}</div>

      <div className={styles.popupAvatarWrap}>
        <div className={styles.popupAvatar} style={{ borderColor: dm.color }}>
          <PixelAvatar id={dm.avatarId} color={dm.color} size={140} />
        </div>
        {dm.mood && (
          <div className={styles.popupMoodBadge}
            style={{ background: dm.color, borderColor: '#1a1610' }}>
            {MOOD_GLYPHS[dm.mood]}
          </div>
        )}
      </div>

      <div className={styles.popupName}>{dm.displayName}</div>
      <div className={styles.popupCallsign} style={{ color: dm.color }}>
        @{dm.callsign}
      </div>
      <div className={styles.popupTagline}>« {dm.tagline} »</div>

      {dm.activity && (
        <div className={styles.popupActivity}>
          <span className={styles.popupActivityPrefix}>▶</span>
          {dm.activity}
        </div>
      )}

      <div className={styles.popupTags}>
        {dm.tags.map((t, i) => (
          <span key={i} className={styles.popupTag}
            style={i === 0 ? { background: dm.color, color: '#1a1610' } : {}}>
            ◆ {t}
          </span>
        ))}
      </div>

      <div className={styles.popupFooter}>
        <span>SINCE {dm.since}</span>
        <span>CARD Nº 0482/9999</span>
      </div>
    </div>
  </div>
)

/* ═══════════════════════════════════════════════════════════
   DM VIEW (principal)
   ═══════════════════════════════════════════════════════ */

const DMView = ({ dms, messages, setMessages, onNotify }) => {
  const { callsign } = useParams()
  const navigate = useNavigate()
  const [cardPopup, setCardPopup] = useState(false)

  const dm = dms.find(d => d.callsign === callsign)

  // Se callsign inválido, volta pra home
  useEffect(() => {
    if (callsign && !dm) navigate('/app', { replace: true })
  }, [callsign, dm, navigate])

  // ESC fecha popup
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && cardPopup) setCardPopup(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cardPopup])

  if (!dm) return null

  const currentMessages = messages[dm.id] || []

  const handleSend = (text) => {
    const msg = {
      id: `m-${Date.now()}`,
      from: ME.callsign,
      text,
      at: now(),
      day: 'hoje',
    }
    setMessages(prev => ({
      ...prev,
      [dm.id]: [...(prev[dm.id] || []), msg],
    }))
  }

  const handleAction = (action) => {
    if (action === 'poke')  onNotify(`◆ você cutucou @${dm.callsign}`)
    if (action === 'spark') onNotify(`✦ spark enviado pra @${dm.callsign}`)
    if (action === 'more')  onNotify('mais opções em breve')
  }

  return (
    <>
      <DMHeader
        dm={dm}
        onAction={handleAction}
        onExpandCard={() => setCardPopup(true)}
      />
      <DMBody messages={currentMessages} author={dm} />
      <DMInput onSend={handleSend} author={dm} />

      {cardPopup && (
        <CardPopup dm={dm} onClose={() => setCardPopup(false)} />
      )}
    </>
  )
}

export default DMView
