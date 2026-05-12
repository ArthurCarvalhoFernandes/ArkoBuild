import { useState, useEffect, useRef, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import AppWindow from '../components/ui/AppWindow'
import { useTheme } from '../hooks/useTheme'
import styles from './ProfilePage.module.css'

/* ═══════════════════════════════════════════════════════════
   ARKO PROFILE EDITOR
   ─────────────────────────────────────────────────────────
   Tela de edição pós-setup. Diferente do wizard: acesso
   aleatório, tudo numa tela só com sidebar de navegação.
   ═══════════════════════════════════════════════════════ */

const SECTIONS = [
  { id: 'identity', code: 'ID',    label: 'Identidade',    sub: 'callsign & nome',         icon: '◆' },
  { id: 'card',     code: 'CARD',  label: 'Cara & Card',   sub: 'avatar · material · cor', icon: '◈' },
  { id: 'deco',     code: 'DECO',  label: 'Decoração',     sub: 'wallpaper & estilo',      icon: '✦' },
  { id: 'vibe',     code: 'VIBE',  label: 'Vibe & Tempo',  sub: 'mood · status · horário', icon: '◉' },
  { id: 'playlist', code: 'SIG',   label: 'Playlist',      sub: '5 faixas que te definem', icon: '♪' },
  { id: 'theme',    code: 'THEME', label: 'Tema',          sub: 'aparência do chat',       icon: '◐' },
  { id: 'account',  code: 'ACC',   label: 'Conta',         sub: 'email · senha · sessão',  icon: '⚷' },
]

/* ─────────────────────────────────────────────────────────
   Dados estáticos (espelhados do Setup)
   ───────────────────────────────────────────────────── */

const PIXEL_AVATARS = [
  { id: 'bit', label: 'bit', r: (c) => (
    <>
      <rect x="2" y="2" width="9" height="9" fill={c} />
      <rect x="1" y="3" width="1" height="7" fill={c} />
      <rect x="11" y="3" width="1" height="7" fill={c} />
      <rect x="3" y="1" width="7" height="1" fill={c} />
      <rect x="3" y="11" width="7" height="1" fill={c} />
      <rect x="4" y="5" width="1" height="2" fill="#06060f" />
      <rect x="8" y="5" width="1" height="2" fill="#06060f" />
      <rect x="5" y="8" width="3" height="1" fill="#06060f" />
      <rect x="4" y="7" width="1" height="1" fill="#06060f" />
      <rect x="8" y="7" width="1" height="1" fill="#06060f" />
    </>
  )},
  { id: 'floppy', label: 'disquete', r: (c) => (
    <>
      <rect x="1" y="1" width="11" height="11" fill={c} />
      <rect x="3" y="1" width="7" height="4" fill="#06060f" />
      <rect x="4" y="2" width="1" height="2" fill={c} />
      <rect x="2" y="6" width="9" height="5" fill="#f0ece0" />
      <rect x="4" y="7" width="1" height="1" fill="#06060f" />
      <rect x="8" y="7" width="1" height="1" fill="#06060f" />
      <rect x="5" y="9" width="3" height="1" fill="#06060f" />
    </>
  )},
  { id: 'crt', label: 'crt tv', r: (c) => (
    <>
      <rect x="1" y="2" width="11" height="8" fill="#1a1610" />
      <rect x="2" y="3" width="9" height="6" fill={c} />
      <rect x="3" y="4" width="1" height="1" fill="#06060f" />
      <rect x="5" y="4" width="1" height="1" fill="#06060f" />
      <rect x="4" y="7" width="3" height="1" fill="#06060f" />
      <rect x="3" y="10" width="7" height="1" fill="#1a1610" />
      <rect x="5" y="11" width="3" height="1" fill="#1a1610" />
    </>
  )},
  { id: 'cassette', label: 'fita k7', r: (c) => (
    <>
      <rect x="1" y="3" width="11" height="7" fill={c} />
      <rect x="3" y="5" width="2" height="2" fill="#06060f" />
      <rect x="8" y="5" width="2" height="2" fill="#06060f" />
      <rect x="2" y="4" width="9" height="1" fill="#06060f" opacity="0.4" />
      <rect x="5" y="8" width="3" height="1" fill="#06060f" />
      <rect x="2" y="10" width="1" height="2" fill="#1a1610" />
      <rect x="10" y="10" width="1" height="2" fill="#1a1610" />
    </>
  )},
  { id: 'duck', label: 'pato', r: (c) => (
    <>
      <rect x="4" y="2" width="5" height="5" fill={c} />
      <rect x="3" y="3" width="1" height="3" fill={c} />
      <rect x="9" y="3" width="1" height="3" fill={c} />
      <rect x="6" y="4" width="1" height="1" fill="#06060f" />
      <rect x="10" y="5" width="2" height="1" fill="#ff9900" />
      <rect x="2" y="7" width="9" height="4" fill={c} />
      <rect x="1" y="8" width="1" height="2" fill={c} />
      <rect x="11" y="8" width="1" height="2" fill={c} />
    </>
  )},
  { id: 'cd', label: 'cd', r: (c) => (
    <>
      <rect x="4" y="1" width="5" height="1" fill={c} />
      <rect x="2" y="2" width="9" height="1" fill={c} />
      <rect x="1" y="3" width="11" height="7" fill={c} />
      <rect x="2" y="10" width="9" height="1" fill={c} />
      <rect x="4" y="11" width="5" height="1" fill={c} />
      <rect x="5" y="5" width="3" height="3" fill="#06060f" />
      <rect x="6" y="6" width="1" height="1" fill={c} />
      <rect x="3" y="4" width="2" height="1" fill="#ffffff" opacity="0.5" />
    </>
  )},
  { id: 'ghost', label: 'ghost', r: (c) => (
    <>
      <rect x="3" y="1" width="7" height="1" fill={c} />
      <rect x="2" y="2" width="9" height="8" fill={c} />
      <rect x="4" y="4" width="1" height="2" fill="#06060f" />
      <rect x="8" y="4" width="1" height="2" fill="#06060f" />
      <rect x="5" y="7" width="3" height="1" fill="#06060f" />
      <rect x="2" y="10" width="2" height="2" fill={c} />
      <rect x="5" y="10" width="1" height="2" fill={c} />
      <rect x="7" y="10" width="1" height="2" fill={c} />
      <rect x="9" y="10" width="2" height="2" fill={c} />
    </>
  )},
  { id: 'alien', label: 'alien', r: (c) => (
    <>
      <rect x="3" y="2" width="7" height="1" fill={c} />
      <rect x="2" y="3" width="9" height="5" fill={c} />
      <rect x="3" y="8" width="7" height="1" fill={c} />
      <rect x="4" y="9" width="5" height="1" fill={c} />
      <rect x="3" y="4" width="2" height="2" fill="#06060f" />
      <rect x="8" y="4" width="2" height="2" fill="#06060f" />
      <rect x="5" y="6" width="1" height="1" fill="#06060f" />
      <rect x="7" y="6" width="1" height="1" fill="#06060f" />
      <rect x="5" y="10" width="1" height="2" fill={c} />
      <rect x="7" y="10" width="1" height="2" fill={c} />
    </>
  )},
  { id: 'joystick', label: 'joystick', r: (c) => (
    <>
      <rect x="6" y="1" width="1" height="4" fill="#1a1610" />
      <rect x="5" y="1" width="3" height="1" fill={c} />
      <rect x="2" y="5" width="9" height="6" fill={c} />
      <rect x="1" y="6" width="1" height="4" fill={c} />
      <rect x="11" y="6" width="1" height="4" fill={c} />
      <rect x="3" y="7" width="2" height="2" fill="#ff4444" />
      <rect x="8" y="7" width="2" height="2" fill="#ff9900" />
    </>
  )},
  { id: 'mail', label: 'envelope', r: (c) => (
    <>
      <rect x="1" y="3" width="11" height="7" fill={c} />
      <rect x="1" y="3" width="11" height="1" fill="#06060f" opacity="0.4" />
      <rect x="2" y="4" width="1" height="1" fill="#06060f" />
      <rect x="10" y="4" width="1" height="1" fill="#06060f" />
      <rect x="3" y="5" width="1" height="1" fill="#06060f" />
      <rect x="9" y="5" width="1" height="1" fill="#06060f" />
      <rect x="4" y="6" width="5" height="1" fill="#06060f" />
      <rect x="5" y="7" width="3" height="1" fill="#06060f" />
      <rect x="6" y="8" width="1" height="1" fill="#06060f" />
    </>
  )},
  { id: 'mushroom', label: 'cogumelo', r: (c) => (
    <>
      <rect x="3" y="2" width="7" height="1" fill={c} />
      <rect x="2" y="3" width="9" height="3" fill={c} />
      <rect x="4" y="4" width="1" height="1" fill="#ffffff" />
      <rect x="8" y="4" width="1" height="1" fill="#ffffff" />
      <rect x="6" y="4" width="1" height="1" fill="#ffffff" />
      <rect x="3" y="6" width="7" height="1" fill="#f0ece0" />
      <rect x="4" y="7" width="5" height="4" fill="#f0ece0" />
      <rect x="5" y="8" width="1" height="1" fill="#06060f" />
      <rect x="7" y="8" width="1" height="1" fill="#06060f" />
    </>
  )},
  { id: 'diskman', label: 'walkman', r: (c) => (
    <>
      <rect x="1" y="3" width="11" height="8" fill={c} />
      <rect x="2" y="4" width="4" height="4" fill="#06060f" />
      <rect x="3" y="5" width="2" height="2" fill={c} />
      <rect x="7" y="4" width="4" height="2" fill="#06060f" />
      <rect x="7" y="7" width="1" height="1" fill="#ff4444" />
      <rect x="9" y="7" width="1" height="1" fill="#44dd44" />
      <rect x="2" y="9" width="9" height="1" fill="#06060f" />
      <rect x="3" y="1" width="3" height="2" fill="#1a1610" />
      <rect x="7" y="1" width="3" height="2" fill="#1a1610" />
    </>
  )},
]

const CARD_MATERIALS = [
  { id: 'paper',    label: 'papel',    sub: 'yearbook' },
  { id: 'vinyl',    label: 'vinil',    sub: 'ranhuras' },
  { id: 'cassette', label: 'cassete',  sub: 'fita k7' },
  { id: 'floppy',   label: 'disquete', sub: 'plástico' },
]

const CARD_COLORS = [
  { id: 'arc',    label: 'neon',   value: '#d0ff41' },
  { id: 'ember',  label: 'ember',  value: '#ff9900' },
  { id: 'rose',   label: 'rose',   value: '#ff5d8f' },
  { id: 'cyan',   label: 'cyan',   value: '#44dde0' },
  { id: 'violet', label: 'violet', value: '#b57bff' },
  { id: 'cream',  label: 'cream',  value: '#f5deb3' },
]

const CARD_WALLPAPERS = [
  { id: 'none',  label: 'nenhum',   sub: 'limpo' },
  { id: 'noise', label: 'ruído',    sub: 'CRT' },
  { id: 'stars', label: 'estrelas', sub: 'glitter' },
  { id: 'grid',  label: 'grid',     sub: 'blueprint' },
  { id: 'waves', label: 'ondas',    sub: 'vaporwave' },
]

const NAME_STYLES = [
  { id: 'solid',  label: 'sólido',  sub: 'cor chapada' },
  { id: 'spark',  label: 'faísca',  sub: 'glow neon' },
  { id: 'shadow', label: 'sombra',  sub: 'drop 3D' },
  { id: 'chrome', label: 'cromado', sub: 'metálico' },
]

const MOODS = [
  { id: 'sleepy',   label: 'sleepy',   glyph: '☕' },
  { id: 'focused',  label: 'focused',  glyph: '🎧' },
  { id: 'night',    label: 'night',    glyph: '🌙' },
  { id: 'online',   label: 'online',   glyph: '⚡' },
  { id: 'chill',    label: 'chill',    glyph: '🪐' },
  { id: 'thinking', label: 'thinking', glyph: '💭' },
  { id: 'gaming',   label: 'gaming',   glyph: '🎮' },
  { id: 'creative', label: 'creative', glyph: '🎨' },
  { id: 'afk',      label: 'afk',      glyph: '🌿' },
]

const PERIODS = [
  { id: 'morning',   label: 'manhã',  range: '5h — 12h',  icon: '🌅' },
  { id: 'afternoon', label: 'tarde',  range: '12h — 18h', icon: '☀️' },
  { id: 'night',     label: 'noite',  range: '18h — 5h',  icon: '🌙' },
]

const THEMES = [
  { id: 'arko',  label: 'ARKO Default', sub: 'verde-neon clássico',
    accent: '#d0ff41', bg: '#06060f', surface: '#0d0d18' },
  { id: 'y2k',   label: 'Noite dos 90', sub: 'rosa/roxo Y2K',
    accent: '#ff44ff', bg: '#15061a', surface: '#220a2c' },
  { id: 'amber', label: 'Âmbar CRT',    sub: 'monocromático retro',
    accent: '#ff9900', bg: '#0a0805', surface: '#14100a' },
]

/* Estado inicial simulado (viria do backend/localStorage no real) */
const LOADED_PROFILE = {
  callsign:      'jupiter',
  displayName:   'Júpiter',
  email:         'jupiter@arko.dev',
  avatarMode:    'pixel',
  avatarPixelId: 'bit',
  avatarUrl:     null,
  cardMaterial:  'paper',
  cardColor:     'arc',
  cardWallpaper: 'stars',
  tagline:       'web dev · noctívago · ouço vinil digital',
  nameStyle:     'spark',
  statusLine:    'debugando em paz',
  mood:          'focused',
  timeSettings: {
    enabled: true,
    presets: {
      morning:   { mood: 'focused', line: 'café + lofi + foco' },
      afternoon: { mood: 'online',  line: 'disponível pra chat' },
      night:     { mood: 'chill',   line: 'vinil + vhs + vibe' },
    },
  },
  signature: [
    { artist: 'Vanessa Carlton', track: 'A Thousand Miles' },
    { artist: 'Daft Punk',       track: 'Something About Us' },
    { artist: '', track: '' },
    { artist: '', track: '' },
    { artist: '', track: '' },
  ],
  theme: 'default',
}

/* ═══════════════════════════════════════════════════════════
   Helpers
   ═══════════════════════════════════════════════════════ */

const PixelAvatar = ({ id, color = '#d0ff41', size = 48 }) => {
  const av = PIXEL_AVATARS.find(a => a.id === id) || PIXEL_AVATARS[0]
  return (
    <svg width={size} height={size} viewBox="0 0 13 13"
      style={{ imageRendering: 'pixelated', display: 'block' }}>
      {av.r(color)}
    </svg>
  )
}

const getActivePeriod = (timeSettings) => {
  const h = new Date().getHours()
  if (!timeSettings?.enabled) return 'default'
  if (h >= 5  && h < 12) return 'morning'
  if (h >= 12 && h < 18) return 'afternoon'
  return 'night'
}

/* Deep equality superficial pra detectar mudanças */
const isEqual = (a, b) => JSON.stringify(a) === JSON.stringify(b)

/* ═══════════════════════════════════════════════════════════
   PROFILE CARD (compacto, sidebar direita)
   ═══════════════════════════════════════════════════════ */

const ProfileCard = ({ form, flipped, onFlipToggle }) => {
  const color    = CARD_COLORS.find(c => c.id === form.cardColor)?.value || CARD_COLORS[0].value
  const material = form.cardMaterial || 'paper'
  const wallpaper = form.cardWallpaper || 'none'
  const nameStyle = form.nameStyle || 'solid'
  const theme    = THEMES.find(t => t.id === form.theme) || THEMES[0]
  const mood     = MOODS.find(m => m.id === form.mood) || MOODS[3]
  const displayName = form.displayName || form.callsign || '—'

  const activePeriod = getActivePeriod(form.timeSettings)
  const isDynamicActive = form.timeSettings?.enabled && activePeriod !== 'default'
  const activePreset = isDynamicActive
    ? form.timeSettings.presets?.[activePeriod]
    : null

  const currentMood = activePreset?.mood
    ? (MOODS.find(m => m.id === activePreset.mood) || mood)
    : mood
  const currentStatusLine = activePreset?.line || form.statusLine

  const getNameStyle = () => {
    switch (nameStyle) {
      case 'spark':
        return { color, textShadow: `0 0 8px ${color}, 0 0 16px ${color}80` }
      case 'shadow':
        return { color: '#1a1610', textShadow: `3px 3px 0 ${color}` }
      case 'chrome':
        return {
          background: `linear-gradient(180deg, #fff 0%, ${color} 50%, #666 100%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: `drop-shadow(1px 1px 0 rgba(0,0,0,0.4))`,
        }
      default:
        return {}
    }
  }

  return (
    <div
      className={`${styles.cardWrap} ${flipped ? styles.cardFlipped : ''}`}
      onClick={onFlipToggle}
    >
      <div className={styles.cardInner}>
        {/* FRENTE */}
        <div
          className={`${styles.cardFace} ${styles.cardFront} ${styles[`mat_${material}`]}`}
          style={{ '--card-accent': color }}
        >
          <div className={styles.cardTextureOverlay} />
          {wallpaper !== 'none' && (
            <div className={`${styles.cardWallpaper} ${styles[`wp_${wallpaper}`]}`} />
          )}

          <div className={styles.cardFrontTop}>
            <div className={styles.cardKicker}>◆ ARKO · PROFILE</div>
            <div className={styles.cardSerial}>Nº {form.callsign ? form.callsign.length.toString().padStart(2,'0') + '/12' : '00/12'}</div>
          </div>

          <div className={styles.cardAvatarWrap}>
            {form.avatarMode === 'upload' && form.avatarUrl ? (
              <img src={form.avatarUrl} alt="avatar" className={styles.cardAvatarImg} />
            ) : (
              <div className={styles.cardAvatarPixel} style={{ borderColor: color }}>
                <PixelAvatar id={form.avatarPixelId} color={color} size={140} />
              </div>
            )}
            <span className={styles.cardMoodBadge} style={{ background: color }}>
              {currentMood.glyph}
            </span>
            {isDynamicActive && (
              <span className={styles.cardTimeBadge}>
                {PERIODS.find(p => p.id === activePeriod)?.icon}
              </span>
            )}
          </div>

          <div className={styles.cardName} style={getNameStyle()}>
            {displayName}
          </div>
          <div className={styles.cardCallsign} style={{ color }}>
            @{form.callsign || 'seu_callsign'}
          </div>

          {form.tagline && (
            <div className={styles.cardTagline}>« {form.tagline} »</div>
          )}

          <div className={styles.cardStatusLine}>
            <span className={styles.cardStatusPrefix}>▶</span>
            {currentStatusLine || <span className={styles.cardStatusDim}>sem status</span>}
          </div>

          <div className={styles.cardFooter}>
            <span>♪ {form.signature.filter(s => s.artist || s.track).length} / 5</span>
            <span>{theme.label.split(' ')[0].toUpperCase()}</span>
          </div>

          <div className={styles.cardFlipHint}>↻ vira</div>
        </div>

        {/* VERSO */}
        <div
          className={`${styles.cardFace} ${styles.cardBack} ${styles[`mat_${material}`]}`}
          style={{ '--card-accent': color }}
        >
          <div className={styles.cardTextureOverlay} />
          {wallpaper !== 'none' && (
            <div className={`${styles.cardWallpaper} ${styles[`wp_${wallpaper}`]}`} />
          )}

          <div className={styles.cardFrontTop}>
            <div className={styles.cardKicker}>◆ SIDE B</div>
            <div className={styles.cardSerial}>signature</div>
          </div>

          <div className={styles.cardSection}>
            <div className={styles.cardSectionLabel}>// SUA VIBE EM 5 FAIXAS</div>
            <div className={styles.cardPlaylist}>
              {form.signature.map((s, i) => (
                <div key={i}
                  className={`${styles.cardTrack} ${i === 0 && (s.artist || s.track) ? styles.cardTrackPlaying : ''}`}
                >
                  <span className={styles.cardTrackNum}>{String(i + 1).padStart(2,'0')}</span>
                  <div className={styles.cardTrackInfo}>
                    {s.artist || s.track ? (
                      <>
                        <span className={styles.cardTrackName}>{s.track || 'sem título'}</span>
                        <span className={styles.cardTrackArtist}>{s.artist || '—'}</span>
                      </>
                    ) : (
                      <span className={styles.cardTrackEmpty}>— vazia —</span>
                    )}
                  </div>
                  {i === 0 && (s.artist || s.track) && (
                    <div className={styles.cardEqualizer}>
                      <span /><span /><span />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.cardStats}>
            <div className={styles.cardStat}>
              <span className={styles.cardStatVal}>0</span>
              <span className={styles.cardStatLbl}>sparks</span>
            </div>
            <div className={styles.cardStat}>
              <span className={styles.cardStatVal}>0</span>
              <span className={styles.cardStatLbl}>friends</span>
            </div>
            <div className={styles.cardStat}>
              <span className={styles.cardStatVal}>0</span>
              <span className={styles.cardStatLbl}>signed</span>
            </div>
          </div>

          <div className={styles.cardSignatures}>
            <div className={styles.cardSectionLabel}>// ASSINATURAS</div>
            <div className={styles.cardSignaturesEmpty}>
              &lt; amigos assinam aqui &gt;
            </div>
          </div>

          <div className={styles.cardFlipHint}>↻ volta</div>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   SEÇÃO — IDENTIDADE
   ═══════════════════════════════════════════════════════ */

const SectionIdentity = ({ form, setForm }) => (
  <div className={styles.sectionBody}>
    <SectionHeader
      icon="◆" title="Identidade"
      sub="Seu @ é pra sempre. O nome de exibição, você edita quando quiser."
    />

    <div className={styles.fieldBlock}>
      <div className={styles.fieldHead}>
        <label className={styles.fieldLabel}>CALLSIGN <span className={styles.fieldLabelSub}>— imutável</span></label>
        <span className={styles.fieldLockHint}>🔒 bloqueado</span>
      </div>
      <div className={`${styles.inputRow} ${styles.inputRowLocked}`}>
        <span className={styles.inputPrefix}>@</span>
        <input className={styles.input} value={form.callsign} disabled />
      </div>
      <p className={styles.fieldTip}>Contato o suporte se precisar migrar o callsign.</p>
    </div>

    <div className={styles.fieldBlock}>
      <div className={styles.fieldHead}>
        <label className={styles.fieldLabel}>NOME DE EXIBIÇÃO</label>
        <span className={styles.fieldHintDim}>{form.displayName.length}/32</span>
      </div>
      <div className={styles.inputRow}>
        <input className={styles.input}
          placeholder="como você quer aparecer"
          maxLength={32} value={form.displayName}
          onChange={e => setForm({ ...form, displayName: e.target.value })} />
      </div>
    </div>
  </div>
)

/* ═══════════════════════════════════════════════════════════
   SEÇÃO — CARA & CARD
   ═══════════════════════════════════════════════════════ */

const SectionCard = ({ form, setForm }) => {
  const fileRef = useRef(null)
  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file || !file.type.startsWith('image/')) return
    setForm({ ...form, avatarMode: 'upload', avatarUrl: URL.createObjectURL(file) })
  }

  return (
    <div className={styles.sectionBody}>
      <SectionHeader icon="◈" title="Cara & Card"
        sub="Avatar, material e cor. Tudo refletindo na sidebar em tempo real." />

      <div className={styles.fieldBlock}>
        <label className={styles.fieldLabel}>AVATAR</label>
        <div className={styles.avatarGrid}>
          {PIXEL_AVATARS.map(av => {
            const selected = form.avatarMode === 'pixel' && form.avatarPixelId === av.id
            return (
              <button key={av.id} type="button" title={av.label}
                className={`${styles.avatarCell} ${selected ? styles.avatarCellOn : ''}`}
                onClick={() => setForm({ ...form, avatarMode: 'pixel', avatarPixelId: av.id, avatarUrl: null })}>
                <PixelAvatar id={av.id} size={40} />
                <span className={styles.avatarLabel}>{av.label}</span>
              </button>
            )
          })}
        </div>

        <div className={styles.uploadInlineRow}>
          <div className={`${styles.uploadInline} ${form.avatarMode === 'upload' ? styles.uploadInlineOn : ''}`}
            onClick={() => fileRef.current?.click()}>
            {form.avatarUrl ? (
              <img src={form.avatarUrl} alt="" className={styles.uploadInlineImg} />
            ) : (
              <span className={styles.uploadInlineIcon}>⊕</span>
            )}
          </div>
          <div className={styles.uploadInlineInfo}>
            <span className={styles.uploadInlineLabel}>OU SUA IMAGEM</span>
            <span className={styles.uploadInlineSub}>PNG · JPG · GIF · máx 8MB</span>
          </div>
          <input ref={fileRef} type="file" accept="image/*"
            style={{ display: 'none' }} onChange={handleFile} />
        </div>
      </div>

      <div className={styles.fieldBlock}>
        <label className={styles.fieldLabel}>MATERIAL DO CARD</label>
        <div className={styles.materialGrid}>
          {CARD_MATERIALS.map(m => (
            <button key={m.id} type="button"
              className={`${styles.materialCell} ${styles[`matBg_${m.id}`]} ${form.cardMaterial === m.id ? styles.materialCellOn : ''}`}
              onClick={() => setForm({ ...form, cardMaterial: m.id })}>
              <span className={styles.materialLabel}>{m.label}</span>
              <span className={styles.materialSub}>{m.sub}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.fieldBlock}>
        <label className={styles.fieldLabel}>COR DO ACENTO</label>
        <div className={styles.colorRow}>
          {CARD_COLORS.map(c => (
            <button key={c.id} type="button" title={c.label}
              className={`${styles.colorChip} ${form.cardColor === c.id ? styles.colorChipOn : ''}`}
              onClick={() => setForm({ ...form, cardColor: c.id })}
              style={{ background: c.value, boxShadow: form.cardColor === c.id
                ? `2px 2px 0 #1a1610, 0 0 14px ${c.value}` : '2px 2px 0 #1a1610' }}>
              {form.cardColor === c.id && <span className={styles.colorCheck}>✓</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   SEÇÃO — DECO
   ═══════════════════════════════════════════════════════ */

const SectionDeco = ({ form, setForm }) => {
  const color = CARD_COLORS.find(c => c.id === form.cardColor)?.value || CARD_COLORS[0].value

  return (
    <div className={styles.sectionBody}>
      <SectionHeader icon="✦" title="Decoração"
        sub="Wallpaper, tagline e estilo do nome. Coisas que fazem seu card único." />

      <div className={styles.fieldBlock}>
        <label className={styles.fieldLabel}>WALLPAPER</label>
        <div className={styles.wallpaperGrid}>
          {CARD_WALLPAPERS.map(w => (
            <button key={w.id} type="button"
              className={`${styles.wallpaperCell} ${form.cardWallpaper === w.id ? styles.wallpaperCellOn : ''}`}
              onClick={() => setForm({ ...form, cardWallpaper: w.id })}>
              <div className={`${styles.wallpaperPreview} ${styles[`wpPrev_${w.id}`]}`}>
                {w.id === 'none' && <span className={styles.wallpaperNone}>—</span>}
              </div>
              <span className={styles.wallpaperLabel}>{w.label}</span>
              <span className={styles.wallpaperSub}>{w.sub}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.fieldBlock}>
        <div className={styles.fieldHead}>
          <label className={styles.fieldLabel}>TAGLINE <span className={styles.fieldLabelSub}>— 60 chars</span></label>
          <span className={styles.fieldHintDim}>{form.tagline.length}/60</span>
        </div>
        <div className={styles.inputRow}>
          <span className={styles.inputPrefix}>«</span>
          <input className={styles.input}
            placeholder="sua frase curta" maxLength={60}
            value={form.tagline}
            onChange={e => setForm({ ...form, tagline: e.target.value })} />
          <span className={styles.inputSuffix}>»</span>
        </div>
      </div>

      <div className={styles.fieldBlock}>
        <label className={styles.fieldLabel}>ESTILO DO NOME</label>
        <div className={styles.nameStyleGrid}>
          {NAME_STYLES.map(s => {
            const on = form.nameStyle === s.id
            return (
              <button key={s.id} type="button"
                className={`${styles.nameStyleCell} ${on ? styles.nameStyleCellOn : ''}`}
                onClick={() => setForm({ ...form, nameStyle: s.id })}>
                <div className={`${styles.nameStylePreview} ${styles[`ns_${s.id}`]}`}
                  style={{ '--ns-color': color }}>
                  {form.displayName || form.callsign || 'seu nome'}
                </div>
                <div className={styles.nameStyleMeta}>
                  <span className={styles.nameStyleLabel}>{s.label}</span>
                  <span className={styles.nameStyleSub}>{s.sub}</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   SEÇÃO — VIBE & TEMPO
   ═══════════════════════════════════════════════════════ */

const SectionVibe = ({ form, setForm }) => {
  const activeNow = getActivePeriod(form.timeSettings)

  const setPreset = (period, patch) => {
    setForm({
      ...form,
      timeSettings: {
        ...form.timeSettings,
        presets: {
          ...form.timeSettings.presets,
          [period]: { ...form.timeSettings.presets[period], ...patch },
        },
      },
    })
  }

  return (
    <div className={styles.sectionBody}>
      <SectionHeader icon="◉" title="Vibe & Tempo"
        sub="Seu mood atual + presets que mudam sozinhos ao longo do dia." />

      <div className={styles.fieldBlock}>
        <div className={styles.fieldHead}>
          <label className={styles.fieldLabel}>STATUS LINE</label>
          <span className={styles.fieldHintDim}>{form.statusLine.length}/80</span>
        </div>
        <div className={styles.inputRow}>
          <span className={styles.inputPrefix}>▶</span>
          <input className={styles.input}
            placeholder="o que você tá fazendo agora"
            maxLength={80} value={form.statusLine}
            onChange={e => setForm({ ...form, statusLine: e.target.value })} />
        </div>
      </div>

      <div className={styles.fieldBlock}>
        <label className={styles.fieldLabel}>MOOD ATUAL</label>
        <div className={styles.moodGrid}>
          {MOODS.map(m => (
            <button key={m.id} type="button"
              className={`${styles.moodCell} ${form.mood === m.id ? styles.moodCellOn : ''}`}
              onClick={() => setForm({ ...form, mood: m.id })}>
              <span className={styles.moodGlyph}>{m.glyph}</span>
              <span className={styles.moodLabel}>{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.timeBlock}>
        <div className={styles.timeHeader}>
          <div>
            <div className={styles.timeLabel}>◉ STATUS DINÂMICO <span className={styles.timeNew}>DIFERENCIAL</span></div>
            <p className={styles.timeDesc}>
              Seu status troca sozinho ao longo do dia. Configure os 3 períodos.
            </p>
          </div>
          <label className={styles.toggleWrap}>
            <input type="checkbox"
              checked={form.timeSettings.enabled}
              onChange={e => setForm({ ...form, timeSettings: { ...form.timeSettings, enabled: e.target.checked } })} />
            <span className={styles.toggleTrack}>
              <span className={styles.toggleKnob} />
            </span>
            <span className={styles.toggleLabel}>
              {form.timeSettings.enabled ? 'ativo' : 'off'}
            </span>
          </label>
        </div>

        {form.timeSettings.enabled && (
          <div className={styles.periodsGrid}>
            {PERIODS.map(p => {
              const preset = form.timeSettings.presets[p.id] || {}
              const isNow = activeNow === p.id
              return (
                <div key={p.id} className={`${styles.periodCard} ${isNow ? styles.periodCardNow : ''}`}>
                  <div className={styles.periodHead}>
                    <span className={styles.periodIcon}>{p.icon}</span>
                    <div>
                      <div className={styles.periodLabel}>{p.label}</div>
                      <div className={styles.periodRange}>{p.range}</div>
                    </div>
                    {isNow && <span className={styles.periodNowBadge}>● AGORA</span>}
                  </div>

                  <div className={styles.periodField}>
                    <label>mood</label>
                    <select className={styles.periodSelect}
                      value={preset.mood || 'online'}
                      onChange={e => setPreset(p.id, { mood: e.target.value })}>
                      {MOODS.map(m => (
                        <option key={m.id} value={m.id}>{m.glyph} {m.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.periodField}>
                    <label>status</label>
                    <input type="text" className={styles.periodInput}
                      placeholder="frase curta"
                      maxLength={60}
                      value={preset.line || ''}
                      onChange={e => setPreset(p.id, { line: e.target.value })} />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   SEÇÃO — PLAYLIST
   ═══════════════════════════════════════════════════════ */

const SectionPlaylist = ({ form, setForm }) => {
  const setTrack = (i, patch) => {
    const next = [...form.signature]
    next[i] = { ...next[i], ...patch }
    setForm({ ...form, signature: next })
  }

  return (
    <div className={styles.sectionBody}>
      <SectionHeader icon="♪" title="Playlist"
        sub="5 faixas que te definem agora. A #1 é a que toca no verso do card." />

      <div className={styles.signatureList}>
        {form.signature.map((s, i) => (
          <div key={i} className={styles.signatureRow}>
            <div className={styles.signatureNum}>{String(i + 1).padStart(2, '0')}</div>
            <div className={styles.signatureFields}>
              <div className={styles.inputRow}>
                <span className={styles.inputPrefix}>♪</span>
                <input className={styles.input}
                  placeholder="música"
                  maxLength={60} value={s.track}
                  onChange={e => setTrack(i, { track: e.target.value })} />
              </div>
              <div className={styles.inputRow}>
                <span className={styles.inputPrefix}>◇</span>
                <input className={styles.input}
                  placeholder="artista"
                  maxLength={60} value={s.artist}
                  onChange={e => setTrack(i, { artist: e.target.value })} />
              </div>
            </div>
            {(s.track || s.artist) && (
              <button type="button" className={styles.signatureClear}
                onClick={() => setTrack(i, { track: '', artist: '' })} title="limpar">
                ✕
              </button>
            )}
          </div>
        ))}
      </div>

      <div className={styles.signatureNote}>
        <span className={styles.signatureNoteKicker}>// EM BREVE</span>
        <span>integração com Spotify, YouTube Music e Last.fm</span>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   SEÇÃO — TEMA
   ═══════════════════════════════════════════════════════ */

const SectionTheme = ({ form, setForm }) => {
  const { theme: currentTheme, setTheme, themes } = useTheme()

  const handleSelect = (t) => {
    // Aplica imediatamente (live preview) e atualiza o form
    setTheme(t.id)
    setForm({ ...form, theme: t.id })
  }

  return (
    <div className={styles.sectionBody}>
      <SectionHeader icon="◐" title="Tema"
        sub="Muda a interface do ARKO. Aplicado em tempo real." />

      <div className={styles.themeList}>
        {themes.map(t => {
          const on = currentTheme === t.id
          return (
            <button key={t.id} type="button"
              className={`${styles.themeCard} ${on ? styles.themeCardOn : ''}`}
              onClick={() => handleSelect(t)}>
              <div className={styles.themeSwatches}>
                <span style={{ background: t.bg }}      className={styles.themeSwatch} />
                <span style={{ background: t.surface }} className={styles.themeSwatch} />
                <span style={{ background: t.accent, boxShadow: `0 0 8px ${t.accent}80` }}
                  className={styles.themeSwatch} />
              </div>
              <div className={styles.themeInfo}>
                <div className={styles.themeLabel}>{t.label}</div>
                <div className={styles.themeSub}>{t.sub}</div>
              </div>
              <div className={styles.themeRadio}>
                <span className={on ? styles.themeRadioOn : ''} />
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   SEÇÃO — CONTA (nova)
   ═══════════════════════════════════════════════════════ */

const SectionAccount = ({ form, setForm }) => {
  const [showChangeEmail, setShowChangeEmail] = useState(false)
  const [showChangePass, setShowChangePass] = useState(false)
  const [showDanger, setShowDanger] = useState(false)

  return (
    <div className={styles.sectionBody}>
      <SectionHeader icon="⚷" title="Conta"
        sub="Email, senha, sessão e opções de conta. Seja cauteloso." />

      <div className={styles.fieldBlock}>
        <label className={styles.fieldLabel}>E-MAIL</label>
        <div className={styles.inputRow}>
          <span className={styles.inputPrefix}>✉</span>
          <input className={styles.input} value={form.email} disabled />
          <button className={styles.inlineBtn}
            onClick={() => setShowChangeEmail(s => !s)}>
            trocar
          </button>
        </div>
        {showChangeEmail && (
          <div className={styles.subPanel}>
            <div className={styles.inputRow}>
              <input className={styles.input}
                placeholder="novo e-mail"
                type="email" />
            </div>
            <div className={styles.inputRow}>
              <input className={styles.input}
                placeholder="senha atual (pra confirmar)"
                type="password" />
            </div>
            <div className={styles.subPanelActions}>
              <button className={styles.btnGhost} onClick={() => setShowChangeEmail(false)}>cancelar</button>
              <button className={styles.btnPrimary}>confirmar</button>
            </div>
          </div>
        )}
      </div>

      <div className={styles.fieldBlock}>
        <label className={styles.fieldLabel}>SENHA</label>
        <div className={styles.passwordRow}>
          <span className={styles.passwordDots}>•••••••••••</span>
          <button className={styles.inlineBtn}
            onClick={() => setShowChangePass(s => !s)}>
            alterar senha
          </button>
        </div>
        {showChangePass && (
          <div className={styles.subPanel}>
            <div className={styles.inputRow}>
              <span className={styles.inputPrefix}>⚷</span>
              <input className={styles.input}
                placeholder="senha atual" type="password" />
            </div>
            <div className={styles.inputRow}>
              <span className={styles.inputPrefix}>◆</span>
              <input className={styles.input}
                placeholder="nova senha (mín 8)" type="password" />
            </div>
            <div className={styles.inputRow}>
              <span className={styles.inputPrefix}>◇</span>
              <input className={styles.input}
                placeholder="confirma nova senha" type="password" />
            </div>
            <div className={styles.subPanelActions}>
              <button className={styles.btnGhost} onClick={() => setShowChangePass(false)}>cancelar</button>
              <button className={styles.btnPrimary}>alterar senha</button>
            </div>
          </div>
        )}
      </div>

      <div className={styles.fieldBlock}>
        <label className={styles.fieldLabel}>SESSÃO</label>
        <div className={styles.sessionCard}>
          <div className={styles.sessionInfo}>
            <div className={styles.sessionDevice}>Sessão atual · Chrome/Linux</div>
            <div className={styles.sessionMeta}>Desde hoje, 09:42 · IP 187.xxx.xxx.xxx</div>
          </div>
          <button className={styles.inlineBtn}>ver todas</button>
        </div>
      </div>

      <div className={`${styles.fieldBlock} ${styles.dangerZone}`}>
        <div className={styles.dangerHeader}>
          <span className={styles.dangerKicker}>◆ ZONA PERIGOSA</span>
          <p className={styles.dangerDesc}>
            Ações irreversíveis. Leia antes de clicar.
          </p>
        </div>

        <div className={styles.dangerActions}>
          <button className={styles.dangerBtn}>
            sair de todas as sessões
          </button>
          <button className={styles.dangerBtnCritical}
            onClick={() => setShowDanger(s => !s)}>
            excluir conta
          </button>
        </div>

        {showDanger && (
          <div className={styles.dangerConfirm}>
            <p className={styles.dangerWarn}>
              ⚠ Isso apaga <strong>tudo</strong>: card, playlists, amizades, mensagens.
              Não dá pra voltar.
            </p>
            <div className={styles.inputRow}>
              <input className={styles.input}
                placeholder='digite "excluir minha conta" pra confirmar' />
            </div>
            <div className={styles.subPanelActions}>
              <button className={styles.btnGhost} onClick={() => setShowDanger(false)}>
                cancelar
              </button>
              <button className={styles.dangerBtnCritical}>
                excluir permanentemente
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   SECTION HEADER (compartilhado)
   ═══════════════════════════════════════════════════════ */

const SectionHeader = ({ icon, title, sub }) => (
  <div className={styles.sectionHeader}>
    <div className={styles.sectionHeaderIcon}>{icon}</div>
    <div>
      <h2 className={styles.sectionHeaderTitle}>{title}</h2>
      <p className={styles.sectionHeaderSub}>{sub}</p>
    </div>
  </div>
)

/* ═══════════════════════════════════════════════════════════
   SAVE BAR (flutuante quando há mudanças)
   ═══════════════════════════════════════════════════════ */

const SaveBar = ({ dirty, onSave, onDiscard, saving, savedAt }) => {
  if (!dirty && !savedAt) return null

  return (
    <div className={`${styles.saveBar} ${dirty ? styles.saveBarDirty : styles.saveBarSaved}`}>
      {dirty ? (
        <>
          <div className={styles.saveBarMessage}>
            <span className={styles.saveBarDot}>●</span>
            <span>você tem alterações não salvas</span>
          </div>
          <div className={styles.saveBarActions}>
            <button className={styles.btnGhost} onClick={onDiscard} disabled={saving}>
              descartar
            </button>
            <button className={styles.btnPrimary} onClick={onSave} disabled={saving}>
              {saving ? 'salvando...' : 'salvar alterações'} {!saving && '↗'}
            </button>
          </div>
        </>
      ) : (
        <div className={styles.saveBarMessage}>
          <span className={styles.saveBarDotOk}>✓</span>
          <span>alterações salvas{savedAt ? ` · ${savedAt}` : ''}</span>
        </div>
      )}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   PÁGINA PRINCIPAL
   ═══════════════════════════════════════════════════════ */

const ProfilePage = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState(LOADED_PROFILE)
  const [initialForm] = useState(LOADED_PROFILE)
  const [section, setSection] = useState('identity')
  const [cardFlipped, setCardFlipped] = useState(false)
  const [saving, setSaving] = useState(false)
  const [savedAt, setSavedAt] = useState(null)

  const dirty = useMemo(() => !isEqual(form, initialForm), [form, initialForm])

  const handleSave = () => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setSavedAt(new Date().toLocaleTimeString('pt-BR', { hour12: false }))
      // no real: persiste e re-baseline initialForm
    }, 900)
  }

  const handleDiscard = () => {
    if (window.confirm('Descartar todas as alterações?')) {
      setForm(initialForm)
    }
  }

  /* Atalho Ctrl+S pra salvar */
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        if (dirty) handleSave()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dirty])

  return (
    <div className={styles.root}>
      <div className={styles.bgGrid} />
      <div className={styles.watermark}>ARKO</div>

      <AppWindow title="ARKO · CONFIG · PERFIL" className={styles.window}>
        <div className={styles.layout}>

          {/* Sidebar esquerda: navegação */}
          <nav className={styles.nav}>
            <div className={styles.navHeader}>
              <button className={styles.navBack} onClick={() => navigate('/app')}>
                ← voltar ao ARKO
              </button>
              <div className={styles.navCrumb}>
                <span>arko</span>
                <span className={styles.navCrumbSep}>›</span>
                <span>config</span>
                <span className={styles.navCrumbSep}>›</span>
                <span className={styles.navCrumbCurrent}>perfil</span>
              </div>
            </div>

            <div className={styles.navList}>
              {SECTIONS.map(s => (
                <button key={s.id}
                  className={`${styles.navItem} ${section === s.id ? styles.navItemOn : ''} ${s.id === 'account' ? styles.navItemCritical : ''}`}
                  onClick={() => setSection(s.id)}>
                  <span className={styles.navItemIcon}>{s.icon}</span>
                  <div className={styles.navItemText}>
                    <span className={styles.navItemLabel}>{s.label}</span>
                    <span className={styles.navItemSub}>{s.sub}</span>
                  </div>
                  <span className={styles.navItemCode}>{s.code}</span>
                </button>
              ))}
            </div>

            <div className={styles.navFooter}>
              <div className={styles.navFooterStat}>
                <span className={styles.navFooterVal}>@{form.callsign}</span>
                <span className={styles.navFooterLbl}>logado como</span>
              </div>
            </div>
          </nav>

          {/* Conteúdo central */}
          <main className={styles.main}>
            <div key={section} className={styles.sectionWrap}>
              {section === 'identity' && <SectionIdentity form={form} setForm={setForm} />}
              {section === 'card'     && <SectionCard     form={form} setForm={setForm} />}
              {section === 'deco'     && <SectionDeco     form={form} setForm={setForm} />}
              {section === 'vibe'     && <SectionVibe     form={form} setForm={setForm} />}
              {section === 'playlist' && <SectionPlaylist form={form} setForm={setForm} />}
              {section === 'theme'    && <SectionTheme    form={form} setForm={setForm} />}
              {section === 'account'  && <SectionAccount  form={form} setForm={setForm} />}
            </div>
          </main>

          {/* Sidebar direita: card ao vivo */}
          <aside className={styles.cardAside}>
            <div className={styles.cardAsideLabel}>
              ◆ SEU CARD
              <span className={styles.cardAsideHint}>clica pra virar</span>
            </div>
            <ProfileCard
              form={form}
              flipped={cardFlipped}
              onFlipToggle={() => setCardFlipped(f => !f)}
            />
            {dirty && (
              <div className={styles.cardAsidePreview}>
                <span className={styles.previewDot}>●</span>
                prévia — não salvo ainda
              </div>
            )}
          </aside>
        </div>
      </AppWindow>

      <SaveBar
        dirty={dirty}
        onSave={handleSave}
        onDiscard={handleDiscard}
        saving={saving}
        savedAt={savedAt}
      />
    </div>
  )
}

export default ProfilePage
