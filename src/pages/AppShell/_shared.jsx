/* ═══════════════════════════════════════════════════════════
   AppShell — Dados mockados compartilhados
   Tudo que viria do backend futuramente mora aqui.
   ═══════════════════════════════════════════════════════ */

/* ─── Pixel Avatars ─────────────────────────────── */
export const PIXEL_AVATARS = [
  { id: 'bit', r: (c) => (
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
  { id: 'ghost', r: (c) => (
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
  { id: 'alien', r: (c) => (
    <>
      <rect x="3" y="2" width="7" height="1" fill={c} />
      <rect x="2" y="3" width="9" height="5" fill={c} />
      <rect x="3" y="8" width="7" height="1" fill={c} />
      <rect x="4" y="9" width="5" height="1" fill={c} />
      <rect x="3" y="4" width="2" height="2" fill="#06060f" />
      <rect x="8" y="4" width="2" height="2" fill="#06060f" />
      <rect x="5" y="6" width="1" height="1" fill="#06060f" />
      <rect x="7" y="6" width="1" height="1" fill="#06060f" />
    </>
  )},
  { id: 'cd', r: (c) => (
    <>
      <rect x="4" y="1" width="5" height="1" fill={c} />
      <rect x="2" y="2" width="9" height="1" fill={c} />
      <rect x="1" y="3" width="11" height="7" fill={c} />
      <rect x="2" y="10" width="9" height="1" fill={c} />
      <rect x="4" y="11" width="5" height="1" fill={c} />
      <rect x="5" y="5" width="3" height="3" fill="#06060f" />
      <rect x="6" y="6" width="1" height="1" fill={c} />
    </>
  )},
  { id: 'crt', r: (c) => (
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
  { id: 'duck', r: (c) => (
    <>
      <rect x="4" y="2" width="5" height="5" fill={c} />
      <rect x="3" y="3" width="1" height="3" fill={c} />
      <rect x="9" y="3" width="1" height="3" fill={c} />
      <rect x="6" y="4" width="1" height="1" fill="#06060f" />
      <rect x="10" y="5" width="2" height="1" fill="#ff9900" />
      <rect x="2" y="7" width="9" height="4" fill={c} />
    </>
  )},
]

export const PixelAvatar = ({ id, color = '#d0ff41', size = 32 }) => {
  const av = PIXEL_AVATARS.find(a => a.id === id) || PIXEL_AVATARS[0]
  return (
    <svg width={size} height={size} viewBox="0 0 13 13"
      style={{ imageRendering: 'pixelated', display: 'block' }}>
      {av.r(color)}
    </svg>
  )
}

/* ─── Presence States ─────────────────────────── */
export const PRESENCES = {
  online:  { label: 'online',       color: '#3acf5e', blink: true  },
  away:    { label: 'ausente',      color: '#ff9900', blink: false },
  dnd:     { label: 'não perturbe', color: '#ff4d4d', blink: false },
  invis:   { label: 'invisível',    color: '#888',    blink: false },
}

/* ─── Moods ─────────────────────────────────── */
export const MOOD_GLYPHS = {
  sleepy: '☕', focused: '🎧', night: '🌙', online: '⚡',
  chill: '🪐', thinking: '💭', gaming: '🎮', creative: '🎨', afk: '🌿',
}

/* ─── ME (usuário logado) ───────────────────── */
export const ME = {
  callsign:    'jupiter',
  displayName: 'Júpiter',
  avatarId:    'bit',
  color:       '#d0ff41',  // phosphor green
  mood:        'focused',
  presence:    'online',
  activity:    'testando o ARKO',
  tagline:     'web dev · noctívago · ouço vinil digital',
}

/* ─── DMs (lista de conversas + dados dos amigos) ─── */
export const DMS = [
  {
    id: 'nocturne',
    callsign: 'nocturne',
    displayName: 'Nocturne',
    avatarId: 'ghost',
    color: '#44dde0',
    mood: 'night',
    presence: 'online',
    tagline: 'dev & noctívago. sinais de fumaça aceitos.',
    activity: 'ouvindo Air · Moon Safari',
    since: '2026-04-22',
    key: '0xA4F9_B21C',
    tags: ['FOUNDER 001', 'PHOSPHOR: CYAN', '03 SPARKS'],
    lastMessage: 'oi, acabei de montar meu perfil',
    lastAt: '22:36',
    unread: 2,
  },
  {
    id: 'aurora',
    callsign: 'aurora',
    displayName: 'Aurora',
    avatarId: 'alien',
    color: '#ff5d8f',
    mood: 'creative',
    presence: 'away',
    tagline: 'design & poesia. aceito convites pra ver o céu.',
    activity: 'desenhando coisas',
    since: '2026-03-08',
    key: '0xB7E2_C4A1',
    tags: ['MEMBER', 'PHOSPHOR: PINK', '12 SPARKS'],
    lastMessage: 'mandei um link no e-mail, dá uma olhada',
    lastAt: 'ontem',
    unread: 0,
  },
  {
    id: 'kernel',
    callsign: 'kernel',
    displayName: 'Kernel',
    avatarId: 'cd',
    color: '#ff9900',
    mood: 'gaming',
    presence: 'dnd',
    tagline: 'linux kid. speedrun de compiladores.',
    activity: 'Factorio',
    since: '2026-02-14',
    key: '0xC3F8_D915',
    tags: ['MEMBER', 'PHOSPHOR: AMBER', '07 SPARKS'],
    lastMessage: 'vc viu o update do rust 1.98?',
    lastAt: 'ter',
    unread: 0,
  },
  {
    id: 'pixel',
    callsign: 'pixel',
    displayName: 'Pixel',
    avatarId: 'duck',
    color: '#f5f0e0',
    mood: 'sleepy',
    presence: 'invis',
    tagline: 'dorme de dia, vive de noite. pato digital.',
    activity: '',
    since: '2026-01-30',
    key: '0xD0A2_E187',
    tags: ['MEMBER', 'PHOSPHOR: WHITE', '01 SPARKS'],
    lastMessage: 'foi bom te ver aqui',
    lastAt: '05 abr',
    unread: 0,
  },
  {
    id: 'vela',
    callsign: 'vela',
    displayName: 'Vela',
    avatarId: 'crt',
    color: '#ff4444',
    mood: 'thinking',
    presence: 'online',
    tagline: 'filósofa analógica. tem um gato chamado Popper.',
    activity: 'lendo Kierkegaard',
    since: '2026-02-22',
    key: '0xE4B1_F320',
    tags: ['MEMBER', 'PHOSPHOR: RED', '05 SPARKS'],
    lastMessage: 'a gente precisa discutir aquilo',
    lastAt: '14:02',
    unread: 1,
  },
]

/* ─── Mensagens iniciais por DM ─── */
export const INITIAL_MESSAGES = {
  nocturne: [
    { id: 'm1', from: 'nocturne', text: 'oi júpiter', at: '22:34', day: 'hoje' },
    { id: 'm2', from: 'nocturne', text: 'chegou mais alguém no arko hoje?', at: '22:34', day: 'hoje' },
    { id: 'm3', from: 'jupiter',  text: 'acabei de entrar, tô configurando', at: '22:35', day: 'hoje' },
    { id: 'm4', from: 'jupiter',  text: 'esse lance de phosphor color é muito bom', at: '22:35', day: 'hoje' },
    { id: 'm5', from: 'nocturne', text: 'pois é, muda totalmente a identidade', at: '22:36', day: 'hoje' },
    { id: 'm6', from: 'nocturne', text: 'oi, acabei de montar meu perfil', at: '22:36', day: 'hoje' },
  ],
  aurora: [
    { id: 'a1', from: 'aurora',  text: 'ei, como vc tá?', at: '19:02', day: 'ontem' },
    { id: 'a2', from: 'jupiter', text: 'sobrevivendo, e vc?', at: '19:10', day: 'ontem' },
    { id: 'a3', from: 'aurora',  text: 'mandei um link no e-mail, dá uma olhada', at: '19:15', day: 'ontem' },
  ],
  kernel: [
    { id: 'k1', from: 'kernel',  text: 'vc viu o update do rust 1.98?', at: '10:30', day: 'terça' },
  ],
  pixel: [
    { id: 'p1', from: 'pixel',   text: 'foi bom te ver aqui', at: '03:14', day: '05 abr' },
  ],
  vela: [
    { id: 'v1', from: 'vela',    text: 'a gente precisa discutir aquilo', at: '14:02', day: 'hoje' },
  ],
}

/* ─── Helpers ─────────────────────────── */
export const now = () => {
  const d = new Date()
  return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`
}

export const groupMessages = (messages, myCallsign) => {
  const groups = []
  let currentDay = null
  let currentBlock = null

  messages.forEach(m => {
    if (m.day !== currentDay) {
      currentDay = m.day
      groups.push({ type: 'divider', day: m.day, id: `div-${m.day}-${m.id}` })
      currentBlock = null
    }
    if (!currentBlock || currentBlock.from !== m.from) {
      currentBlock = { type: 'block', from: m.from, messages: [m], id: `blk-${m.id}` }
      groups.push(currentBlock)
    } else {
      currentBlock.messages.push(m)
    }
  })

  return groups
}
