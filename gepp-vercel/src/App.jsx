import { useState, useRef } from 'react'

/* ─────────────────────────── DESIGN TOKENS ─────────────────────────── */
const C = {
  primary:      '#0057B8',
  primaryDark:  '#003D82',
  primaryLight: '#E6F1FB',
  accent:       '#FF6B00',
  success:      '#1D9E75',
  warning:      '#BA7517',
  danger:       '#A32D2D',
  gray200:      '#D3D1C7',
  gray500:      '#888780',
}

/* ─────────────────────────── STATIC DATA ───────────────────────────── */
const FLAVORS = [
  { id: 1, name: 'Pepsi',         logo: '🔵', category: 'Cola'       },
  { id: 2, name: 'Pepsi Black',   logo: '⚫', category: 'Cola'       },
  { id: 3, name: '7 Up',          logo: '🟢', category: 'Lima-Limón' },
  { id: 4, name: 'Mirinda',       logo: '🟠', category: 'Naranja'    },
  { id: 5, name: 'Manzanita Sol', logo: '🟡', category: 'Manzana'   },
  { id: 6, name: 'Jarritos',      logo: '🔴', category: 'Tropical'   },
  { id: 7, name: 'Squirt',        logo: '🍊', category: 'Toronja'   },
  { id: 8, name: 'Canada Dry',    logo: '🌿', category: 'Jengibre'  },
  { id: 9, name: 'Be Light',      logo: '💧', category: 'Light'      },
]

const MOCK_USERS = [
  { id: 1, nombre: 'Carlos López',    correo: 'c.lopez@gepp.com',    rol: 'Administrador', avatar: 'CL' },
  { id: 2, nombre: 'María Torres',    correo: 'm.torres@gepp.com',    rol: 'Supervisor',    avatar: 'MT' },
  { id: 3, nombre: 'Roberto Mendoza', correo: 'r.mendoza@gepp.com',   rol: 'Operador',      avatar: 'RM' },
]

const RECENT_CHANGES = [
  { from: 'Pepsi',      to: 'Mirinda',       linea: 'Línea 3', fecha: 'Hoy 14:32',  operador: 'R. Mendoza' },
  { from: '7 Up',       to: 'Pepsi Black',   linea: 'Línea 1', fecha: 'Hoy 11:15',  operador: 'K. García'  },
  { from: 'Canada Dry', to: 'Manzanita Sol', linea: 'Línea 5', fecha: 'Ayer 16:40', operador: 'L. Vargas'  },
  { from: 'Squirt',     to: '7 Up',          linea: 'Línea 2', fecha: 'Ayer 09:22', operador: 'R. Mendoza' },
]

/* ─────────────────────── PROCEDURE GENERATOR ───────────────────────── */
function generateProcedure(from, to) {
  return {
    id: `${from.id}-${to.id}`,
    titulo: `Cambio de Sabor: ${from.name} → ${to.name}`,
    tiempo_estimado: '47 min',
    complejidad: from.category === to.category ? 'Media' : 'Alta',
    responsable: 'Supervisor de Línea',
    ultima_actualizacion: '15 May 2025',
    version: 'v2.3',
    steps: [
      {
        id: 1, orden: 1, tipo_smed: 'EXTERNA',
        titulo: 'Preparación de Materiales',
        descripcion: 'Actividades preparatorias realizadas mientras la línea opera.',
        tiempo: 12,
        substeps: [
          `Verificar disponibilidad de suero ${to.name} en almacén`,
          'Preparar herramientas: llaves Allen, torquímetro, guantes nitrilo',
          'Imprimir orden de producción del nuevo sabor',
          `Revisar especificaciones técnicas de ${to.name} en sistema SAP`,
          'Coordinar con calidad: solicitar muestras de verificación',
          'Alistar etiquetado y códigos de barras nuevos',
        ],
        evidencias: [
          { tipo: 'PDF',   nombre: 'OT-2025-0547.pdf',  usuario: 'J. Ramírez', fecha: '14 May 2025' },
          { tipo: 'IMG',   nombre: 'almacen_sueros.jpg', usuario: 'M. Torres',  fecha: '14 May 2025' },
        ],
      },
      {
        id: 2, orden: 2, tipo_smed: 'INTERNA',
        titulo: `Paro de Línea y Vaciado de ${from.name}`,
        descripcion: 'Detener producción, vaciar y limpiar circuito del sabor anterior.',
        tiempo: 8,
        substeps: [
          'Señalizar zona de trabajo con conos y cinta',
          `Detener dosificación de ${from.name} desde panel HMI`,
          'Activar secuencia CIP (Clean-In-Place) básica',
          'Vaciar tuberías con agua desmineralizada (3 ciclos)',
          'Verificar ausencia de residuos con refractómetro (Brix = 0)',
          'Registrar hora de paro en bitácora digital',
        ],
        evidencias: [
          { tipo: 'VIDEO', nombre: 'CIP_proceso.mp4', usuario: 'C. López', fecha: '10 Mar 2025' },
        ],
      },
      {
        id: 3, orden: 3, tipo_smed: 'INTERNA',
        titulo: 'Cambio de Suero y Configuración',
        descripcion: `Instalar suero de ${to.name} y ajustar parámetros de dosificación.`,
        tiempo: 15,
        substeps: [
          'Abrir compuerta de acceso al módulo de sueros (llave Allen 8mm)',
          `Retirar suero de ${from.name}: desconectar mangueras de retorno y alimentación`,
          'Purgar residuos en contenedor de mermas (etiquetado correctamente)',
          `Conectar suero ${to.name}: manguera alimentación (azul) → retorno (rojo)`,
          'Verificar torque de racores: 12 Nm con torquímetro digital',
          `Actualizar receta en HMI: seleccionar perfil "${to.name}" del menú`,
          'Ajustar dosificación: validar Brix objetivo según especificación técnica',
        ],
        evidencias: [
          { tipo: 'IMG', nombre: 'instalacion_suero.jpg',     usuario: 'R. Mendoza', fecha: '15 May 2025' },
          { tipo: 'PDF', nombre: 'especificaciones_brix.pdf', usuario: 'Calidad',     fecha: '01 Ene 2025' },
        ],
      },
      {
        id: 4, orden: 4, tipo_smed: 'INTERNA',
        titulo: 'Arranque y Verificación de Calidad',
        descripcion: 'Arrancar línea con nuevo sabor y validar parámetros de calidad.',
        tiempo: 7,
        substeps: [
          'Iniciar arranque lento (velocidad 20% nominal) desde panel HMI',
          'Tomar muestra #1 al minuto 2: verificar Brix, pH y carbonatación',
          'Inspección visual: color, turbidez, ausencia de contaminación cruzada',
          'Validar etiquetado correcto del nuevo sabor en la línea',
          'Comparar con muestra patrón de Calidad (aprobación firma QA)',
          'Incrementar velocidad progresivamente: 40% → 70% → 100%',
          'Registrar parámetros de arranque en sistema MES',
        ],
        evidencias: [
          { tipo: 'PDF',   nombre: 'formato_QA_arranque.pdf', usuario: 'Calidad',    fecha: '01 Ene 2025' },
          { tipo: 'VIDEO', nombre: 'arranque_linea.mp4',      usuario: 'C. López',   fecha: '20 Abr 2025' },
        ],
      },
      {
        id: 5, orden: 5, tipo_smed: 'EXTERNA',
        titulo: 'Cierre y Documentación',
        descripcion: 'Actividades de cierre realizables mientras la línea produce.',
        tiempo: 5,
        substeps: [
          'Etiquetar y almacenar suero anterior en zona designada',
          'Actualizar pizarrón de producción con nuevo sabor y turno',
          'Enviar notificación SAP: cierre de orden anterior, apertura nueva',
          'Completar checklist SMED: registrar tiempos reales vs. estimados',
          'Fotografiar estado final de la línea para evidencia digital',
          'Informar a supervisor: línea en producción normal con nuevo sabor',
        ],
        evidencias: [],
      },
    ],
  }
}

/* ──────────────────────── GLOBAL STYLES ────────────────────────────── */
const GLOBAL_CSS = `
  @keyframes slideIn { from { transform:translateX(80px); opacity:0 } to { transform:translateX(0); opacity:1 } }
  @keyframes fadeIn  { from { opacity:0; transform:translateY(8px) } to { opacity:1; transform:translateY(0) } }
  .nav-btn:hover  { background: rgba(0,87,184,0.08) !important; }
  .step-card:hover { transform:translateY(-1px); box-shadow:0 8px 24px rgba(0,87,184,0.12) !important; }
  .flavor-btn:hover:not(:disabled) { transform:scale(1.03); }
`

/* ════════════════════════════ APP ROOT ════════════════════════════════ */
export default function App() {
  const [user]            = useState(MOCK_USERS[0])
  const [screen, setScr]  = useState('dashboard')
  const [from, setFrom]   = useState(null)
  const [to,   setTo]     = useState(null)
  const [proc, setProc]   = useState(null)
  const [done, setDone]   = useState({})          // stepId → bool
  const [pct,  setPct]    = useState({})          // procId → number
  const [sidebar, setSide]= useState(true)
  const [dark, setDark]   = useState(false)
  const [query, setQuery] = useState('')
  const [openStep, setOpenStep] = useState(null)
  const [showUpload, setShowUpload] = useState(false)
  const [smedFilter, setSmedFilter] = useState('TODOS')
  const [toast, setToast] = useState(null)

  function notify(msg, type = 'success') {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  function handleGenerate() {
    if (!from || !to || from.id === to.id) return
    const p = generateProcedure(from, to)
    setProc(p); setDone({}); setPct({ [p.id]: 0 })
    setOpenStep(null); setSmedFilter('TODOS'); setScr('procedure')
    notify(`Procedimiento generado: ${from.name} → ${to.name}`)
  }

  function toggleStep(id) {
    if (!proc) return
    const next = { ...done, [id]: !done[id] }
    setDone(next)
    const total = proc.steps.length
    const n     = Object.values(next).filter(Boolean).length
    setPct(p => ({ ...p, [proc.id]: Math.round((n / total) * 100) }))
    notify(next[id] ? '✓ Paso completado' : 'Paso desmarcado', next[id] ? 'success' : 'info')
  }

  const progress      = proc ? (pct[proc.id] ?? 0) : 0
  const doneCount     = Object.values(done).filter(Boolean).length
  const visibleSteps  = proc?.steps.filter(s => smedFilter === 'TODOS' || s.tipo_smed === smedFilter) ?? []

  const bg     = dark ? '#0f172a' : '#f0f4f8'
  const text   = dark ? '#e2e8f0' : '#1e293b'

  return (
    <div style={{ fontFamily:"'DM Sans','Segoe UI',sans-serif", background:bg, minHeight:'100vh', color:text, transition:'background .2s,color .2s' }}>
      <style>{GLOBAL_CSS}</style>

      {/* ── Toast ── */}
      {toast && (
        <div style={{
          position:'fixed', top:16, right:16, zIndex:9999,
          background: toast.type==='success' ? C.success : toast.type==='info' ? C.primary : C.danger,
          color:'white', padding:'10px 20px', borderRadius:10,
          fontSize:14, fontWeight:500, boxShadow:'0 4px 20px rgba(0,0,0,.2)',
          animation:'slideIn .3s ease', maxWidth:320,
        }}>{toast.msg}</div>
      )}

      <div style={{ display:'flex', minHeight:'100vh' }}>
        {/* ── Sidebar ── */}
        <Sidebar
          open={sidebar} screen={screen} setScr={setScr} dark={dark} user={user}
          setFrom={setFrom} setTo={setTo}
        />

        <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden', minWidth:0 }}>
          {/* ── TopBar ── */}
          <TopBar
            sidebar={sidebar} setSidebar={setSide}
            dark={dark} setDark={setDark}
            query={query} setQuery={setQuery}
            screen={screen} setScr={setScr}
            procTitle={proc?.titulo}
          />

          {/* ── Main ── */}
          <main style={{ flex:1, overflowY:'auto', padding:'24px 28px' }}>
            {screen === 'dashboard' && <Dashboard setScr={setScr} dark={dark} user={user} />}

            {screen === 'selector' && (
              <FlavorSelector
                from={from} to={to} setFrom={setFrom} setTo={setTo}
                onGenerate={handleGenerate} dark={dark}
              />
            )}

            {screen === 'procedure' && proc && (
              <ProcedureView
                proc={proc} done={done} toggleStep={toggleStep}
                progress={progress} doneCount={doneCount}
                openStep={openStep} setOpenStep={setOpenStep}
                setShowUpload={setShowUpload}
                dark={dark}
                smedFilter={smedFilter} setSmedFilter={setSmedFilter}
                visibleSteps={visibleSteps}
                user={user} notify={notify}
              />
            )}

            {screen === 'procedure' && !proc && (
              <Empty msg="Ningún procedimiento activo." cta="Generar uno →" onCta={() => setScr('selector')} dark={dark} />
            )}

            {screen === 'admin' && <AdminPanel dark={dark} users={MOCK_USERS} notify={notify} />}
          </main>
        </div>
      </div>

      {showUpload && (
        <UploadModal
          dark={dark} user={user}
          onClose={() => setShowUpload(false)}
          onUpload={f => { setShowUpload(false); notify(`Archivo "${f.name}" cargado correctamente`) }}
        />
      )}
    </div>
  )
}

/* ════════════════════════════ SIDEBAR ════════════════════════════════ */
function Sidebar({ open, screen, setScr, dark, user, setFrom, setTo }) {
  const bg  = dark ? '#0f172a' : '#fff'
  const bdr = dark ? '#1e293b' : '#e2e8f0'
  const NAV = [
    { id:'dashboard', icon:'⊞', label:'Dashboard'       },
    { id:'selector',  icon:'↔', label:'Cambio de Sabor' },
    { id:'procedure', icon:'📋', label:'Procedimientos'  },
    { id:'admin',     icon:'⚙', label:'Administración'  },
  ]
  const QUICK = [
    { f:'Pepsi',   t:'7 Up'          },
    { f:'Mirinda', t:'Manzanita Sol' },
    { f:'7 Up',    t:'Pepsi Black'   },
  ]
  return (
    <aside style={{ width:open?240:0, overflow:'hidden', background:bg, borderRight:`1px solid ${bdr}`, display:'flex', flexDirection:'column', transition:'width .25s ease', flexShrink:0 }}>
      {/* Logo */}
      <div style={{ padding:'20px 16px', borderBottom:`1px solid ${bdr}`, minWidth:240 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:36, height:36, borderRadius:8, background:C.primary, display:'flex', alignItems:'center', justifyContent:'center', color:'white', fontWeight:700, fontSize:15 }}>G</div>
          <div>
            <div style={{ fontWeight:700, fontSize:13, color:dark?'#e2e8f0':'#0f172a', lineHeight:1 }}>GEPP</div>
            <div style={{ fontSize:11, color:C.gray500, lineHeight:1.4 }}>Learning Center</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex:1, padding:'12px 8px', minWidth:240, overflowY:'auto' }}>
        <Label>MENÚ PRINCIPAL</Label>
        {NAV.map(item => (
          <button key={item.id} className="nav-btn" onClick={() => setScr(item.id)} style={{
            width:'100%', display:'flex', alignItems:'center', gap:10,
            padding:'9px 12px', borderRadius:8, marginBottom:2, cursor:'pointer',
            background: screen===item.id ? C.primaryLight : 'transparent',
            color: screen===item.id ? C.primary : (dark?'#94a3b8':'#475569'),
            fontWeight: screen===item.id ? 600 : 400,
            fontSize:14, border:'none',
            borderLeft:`3px solid ${screen===item.id ? C.primary : 'transparent'}`,
            textAlign:'left', transition:'all .15s',
          }}>
            <span style={{ fontSize:16 }}>{item.icon}</span>
            <span style={{ whiteSpace:'nowrap' }}>{item.label}</span>
          </button>
        ))}

        <Label style={{ paddingTop:16 }}>ACCESO RÁPIDO</Label>
        {QUICK.map((q, i) => (
          <button key={i} className="nav-btn" onClick={() => {
            setFrom(FLAVORS.find(x => x.name===q.f))
            setTo(FLAVORS.find(x => x.name===q.t))
            setScr('selector')
          }} style={{ width:'100%', padding:'7px 12px', borderRadius:8, marginBottom:2, cursor:'pointer', fontSize:12, border:'none', background:'transparent', color:dark?'#64748b':'#64748b', textAlign:'left' }}>
            • {q.f} → {q.t}
          </button>
        ))}
      </nav>

      {/* User */}
      <div style={{ padding:'12px 16px', borderTop:`1px solid ${bdr}`, minWidth:240 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <Avatar name={user.avatar} size={32} />
          <div>
            <div style={{ fontSize:12, fontWeight:600, color:dark?'#e2e8f0':'#0f172a' }}>{user.nombre}</div>
            <div style={{ fontSize:11, color:C.gray500 }}>{user.rol}</div>
          </div>
        </div>
      </div>
    </aside>
  )
}

/* ═════════════════════════════ TOPBAR ════════════════════════════════ */
function TopBar({ sidebar, setSidebar, dark, setDark, query, setQuery, screen, setScr, procTitle }) {
  const bg  = dark ? '#0f172a' : '#fff'
  const bdr = dark ? '#1e293b' : '#e2e8f0'
  const TITLES = { dashboard:'Dashboard', selector:'Cambio de Sabor', procedure: procTitle||'Procedimiento', admin:'Administración' }
  return (
    <header style={{ height:56, background:bg, borderBottom:`1px solid ${bdr}`, display:'flex', alignItems:'center', padding:'0 20px', gap:16, flexShrink:0 }}>
      <button onClick={() => setSidebar(!sidebar)} style={{ background:'none', border:'none', cursor:'pointer', color:C.gray500, fontSize:20, padding:4, lineHeight:1 }}>☰</button>

      <div style={{ flex:1, display:'flex', alignItems:'center', gap:16, overflow:'hidden' }}>
        <span style={{ fontSize:15, fontWeight:600, color:dark?'#e2e8f0':'#0f172a', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
          {TITLES[screen]}
        </span>
        {screen === 'dashboard' && (
          <div style={{ display:'flex', alignItems:'center', gap:8, background:dark?'#1e293b':'#f8fafc', border:`1px solid ${bdr}`, borderRadius:8, padding:'6px 12px' }}>
            <span style={{ color:C.gray500, fontSize:13 }}>🔍</span>
            <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar procedimientos…"
              style={{ border:'none', background:'none', outline:'none', fontSize:13, color:dark?'#e2e8f0':'#0f172a', width:220 }} />
          </div>
        )}
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
        <Btn onClick={() => setDark(!dark)} variant="ghost" dark={dark}>{dark ? '☀' : '🌙'}</Btn>
        <Btn onClick={() => setScr('selector')} variant="primary">+ Nuevo Cambio</Btn>
      </div>
    </header>
  )
}

/* ══════════════════════════ DASHBOARD ════════════════════════════════ */
function Dashboard({ setScr, dark, user }) {
  const bg  = dark ? '#1e293b' : '#fff'
  const bdr = dark ? '#334155' : '#e2e8f0'

  const STATS = [
    { label:'Procedimientos Disponibles', value:36,  icon:'📋', color:C.primary,  note:'+2 este mes'      },
    { label:'Actualizados Recientemente',  value:8,   icon:'🔄', color:C.success,  note:'Últimos 30 días'  },
    { label:'Cambios Documentados',        value:124, icon:'✅', color:'#7F77DD',  note:'+12 esta semana'  },
    { label:'Completados Hoy',             value:3,   icon:'⚡', color:C.accent,   note:'Turno actual'     },
  ]

  return (
    <div style={{ animation:'fadeIn .3s ease' }}>
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontSize:22, fontWeight:700, margin:0, color:dark?'#e2e8f0':'#0f172a' }}>
          Bienvenido, {user.nombre.split(' ')[0]} 👋
        </h1>
        <p style={{ color:C.gray500, margin:'4px 0 0', fontSize:14 }}>GEPP Learning Center — Metodología SMED para Cambios de Sabor</p>
      </div>

      {/* KPI cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16, marginBottom:28 }}>
        {STATS.map((s,i) => (
          <div key={i} style={{ background:bg, borderRadius:12, padding:20, border:`1px solid ${bdr}`, borderTop:`3px solid ${s.color}` }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
              <div>
                <div style={{ fontSize:13, color:C.gray500, marginBottom:6 }}>{s.label}</div>
                <div style={{ fontSize:28, fontWeight:700, color:s.color }}>{s.value}</div>
                <div style={{ fontSize:11, color:C.gray500, marginTop:4 }}>{s.note}</div>
              </div>
              <span style={{ fontSize:24 }}>{s.icon}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 340px', gap:20 }}>
        {/* Recent changes */}
        <div style={{ background:bg, borderRadius:12, border:`1px solid ${bdr}`, overflow:'hidden' }}>
          <div style={{ padding:'16px 20px', borderBottom:`1px solid ${bdr}`, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ fontWeight:600, fontSize:15, color:dark?'#e2e8f0':'#0f172a' }}>Últimos Cambios Registrados</span>
            <button style={{ fontSize:12, color:C.primary, background:'none', border:'none', cursor:'pointer' }}>Ver todos →</button>
          </div>
          <div style={{ overflowX:'auto' }}>
            <table style={{ width:'100%', borderCollapse:'collapse', minWidth:480 }}>
              <thead>
                <tr style={{ background:dark?'#0f172a':'#f8fafc' }}>
                  {['Cambio','Línea','Operador','Fecha','Estado'].map(h => (
                    <th key={h} style={{ padding:'10px 20px', textAlign:'left', fontSize:12, fontWeight:600, color:C.gray500, whiteSpace:'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RECENT_CHANGES.map((r,i) => (
                  <tr key={i} style={{ borderTop:`1px solid ${bdr}` }}>
                    <td style={{ padding:'12px 20px' }}>
                      <span style={{ fontSize:13, fontWeight:500, color:dark?'#e2e8f0':'#0f172a' }}>{r.from}</span>
                      <span style={{ color:C.primary, margin:'0 6px' }}>→</span>
                      <span style={{ fontSize:13, fontWeight:500, color:dark?'#e2e8f0':'#0f172a' }}>{r.to}</span>
                    </td>
                    <td style={{ padding:'12px 20px', fontSize:13, color:C.gray500 }}>{r.linea}</td>
                    <td style={{ padding:'12px 20px', fontSize:13, color:C.gray500 }}>{r.operador}</td>
                    <td style={{ padding:'12px 20px', fontSize:12, color:C.gray500, whiteSpace:'nowrap' }}>{r.fecha}</td>
                    <td style={{ padding:'12px 20px' }}>
                      <span style={{ fontSize:11, fontWeight:600, padding:'3px 10px', borderRadius:20, background:'#e1f5ee', color:C.success }}>Completado</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column */}
        <div>
          <div style={{ background:bg, borderRadius:12, border:`1px solid ${bdr}`, padding:20, marginBottom:16 }}>
            <div style={{ fontWeight:600, fontSize:15, marginBottom:16, color:dark?'#e2e8f0':'#0f172a' }}>Acciones Rápidas</div>
            {[
              { icon:'↔', label:'Iniciar Cambio de Sabor', action:()=>setScr('selector'), primary:true },
              { icon:'📋', label:'Ver Procedimientos',       action:()=>{}                              },
              { icon:'📊', label:'Reportes y Métricas',      action:()=>{}                              },
              { icon:'⚙',  label:'Gestión de Usuarios',      action:()=>setScr('admin')                },
            ].map((a,i) => (
              <button key={i} onClick={a.action} style={{
                width:'100%', display:'flex', alignItems:'center', gap:10,
                padding:'10px 12px', borderRadius:8, marginBottom:6,
                background: a.primary ? C.primary : (dark?'#0f172a':'#f8fafc'),
                border:`1px solid ${a.primary?C.primary:bdr}`,
                color: a.primary ? 'white' : (dark?'#94a3b8':'#475569'),
                cursor:'pointer', fontSize:13, fontWeight:a.primary?600:400, textAlign:'left',
              }}>
                <span>{a.icon}</span> {a.label}
              </button>
            ))}
          </div>

          <div style={{ background:`linear-gradient(135deg,${C.primary} 0%,${C.primaryDark} 100%)`, borderRadius:12, padding:20, color:'white' }}>
            <div style={{ fontSize:13, opacity:.85, marginBottom:4 }}>Meta del mes</div>
            <div style={{ fontSize:22, fontWeight:700, marginBottom:8 }}>87% completado</div>
            <div style={{ background:'rgba(255,255,255,.2)', borderRadius:6, height:8, overflow:'hidden' }}>
              <div style={{ background:'white', width:'87%', height:'100%', borderRadius:6 }} />
            </div>
            <div style={{ fontSize:12, opacity:.75, marginTop:8 }}>108 de 124 procedimientos documentados</div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════ FLAVOR SELECTOR ══════════════════════════════ */
function FlavorSelector({ from, to, setFrom, setTo, onGenerate, dark }) {
  const bg  = dark ? '#1e293b' : '#fff'
  const bdr = dark ? '#334155' : '#e2e8f0'
  const ok  = from && to && from.id !== to.id

  const btnLabel = () => {
    if (!from) return '← Selecciona sabor origen'
    if (!to)   return 'Selecciona sabor destino →'
    if (from.id === to.id) return 'Elige sabores diferentes'
    return '⚡ Generar Procedimiento SMED'
  }

  return (
    <div style={{ animation:'fadeIn .3s ease', maxWidth:900, margin:'0 auto' }}>
      <div style={{ textAlign:'center', marginBottom:32 }}>
        <h1 style={{ fontSize:24, fontWeight:700, margin:'0 0 8px', color:dark?'#e2e8f0':'#0f172a' }}>Selección de Cambio de Sabor</h1>
        <p style={{ color:C.gray500, fontSize:15, margin:0 }}>Selecciona el sabor de origen y destino para generar el procedimiento SMED</p>
      </div>

      {ok && (
        <div style={{ background:C.primaryLight, border:`2px solid ${C.primary}`, borderRadius:12, padding:'16px 24px', marginBottom:24, display:'flex', alignItems:'center', justifyContent:'center', gap:16, animation:'fadeIn .25s ease' }}>
          <span style={{ fontSize:24 }}>{from.logo}</span>
          <span style={{ fontWeight:700, color:C.primary, fontSize:16 }}>{from.name}</span>
          <span style={{ fontSize:24, color:C.primary, fontWeight:700 }}>→</span>
          <span style={{ fontSize:24 }}>{to.logo}</span>
          <span style={{ fontWeight:700, color:C.primary, fontSize:16 }}>{to.name}</span>
        </div>
      )}

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, marginBottom:28 }}>
        {[
          { title:'Paso 1 — Sabor Actual (Origen)', sel:from, setSel:setFrom, other:to,   hdr:C.primary     },
          { title:'Paso 2 — Sabor Destino',          sel:to,   setSel:setTo,   other:from, hdr:C.primaryDark },
        ].map((panel, pi) => (
          <div key={pi} style={{ background:bg, borderRadius:12, border:`1px solid ${bdr}`, overflow:'hidden' }}>
            <div style={{ padding:'14px 20px', background:panel.hdr, color:'white' }}>
              <div style={{ fontWeight:700, fontSize:14 }}>{panel.title}</div>
              <div style={{ fontSize:12, opacity:.8 }}>{panel.sel ? `Seleccionado: ${panel.sel.name}` : 'Elige un sabor'}</div>
            </div>
            <div style={{ padding:16, display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8 }}>
              {FLAVORS.map(fl => {
                const isSel  = panel.sel?.id === fl.id
                const isSame = panel.other?.id === fl.id
                return (
                  <button key={fl.id} className="flavor-btn" disabled={isSame}
                    onClick={() => !isSame && panel.setSel(isSel ? null : fl)}
                    style={{
                      padding:'10px 8px', borderRadius:10, cursor:isSame?'not-allowed':'pointer',
                      border:`2px solid ${isSel?C.primary:(dark?'#334155':'#e2e8f0')}`,
                      background:isSel?C.primaryLight:(dark?'#0f172a':'#f8fafc'),
                      opacity:isSame?.35:1, display:'flex', flexDirection:'column', alignItems:'center', gap:4, transition:'all .15s',
                    }}>
                    <span style={{ fontSize:20 }}>{fl.logo}</span>
                    <span style={{ fontSize:11, fontWeight:600, color:isSel?C.primary:(dark?'#94a3b8':'#475569') }}>{fl.name}</span>
                    <span style={{ fontSize:9, color:C.gray500 }}>{fl.category}</span>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display:'flex', justifyContent:'center', gap:12 }}>
        <Btn variant="ghost" dark={dark} onClick={() => { setFrom(null); setTo(null) }}>Limpiar selección</Btn>
        <button onClick={onGenerate} disabled={!ok} style={{
          padding:'12px 36px', borderRadius:10, border:'none',
          background:ok?C.primary:C.gray200, color:ok?'white':C.gray500,
          cursor:ok?'pointer':'not-allowed', fontSize:15, fontWeight:700, transition:'background .2s',
        }}>{btnLabel()}</button>
      </div>
    </div>
  )
}

/* ══════════════════════ PROCEDURE VIEW ═══════════════════════════════ */
function ProcedureView({ proc, done, toggleStep, progress, doneCount, openStep, setOpenStep, setShowUpload, dark, smedFilter, setSmedFilter, visibleSteps, user, notify }) {
  const bg  = dark ? '#1e293b' : '#fff'
  const bdr = dark ? '#334155' : '#e2e8f0'

  const SMED = {
    EXTERNA: { bg:'#e1f5ee', text:C.success, label:'Externa' },
    INTERNA: { bg:'#fff3e6', text:'#b45309', label:'Interna' },
  }

  const total     = proc.steps.reduce((a,s) => a+s.tiempo, 0)
  const doneTime  = proc.steps.filter(s=>done[s.id]).reduce((a,s) => a+s.tiempo, 0)
  const statusLabel = progress===0 ? 'No iniciado' : progress===100 ? 'Completado' : 'En proceso'

  return (
    <div style={{ animation:'fadeIn .3s ease' }}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 300px', gap:20, alignItems:'start' }}>

        {/* Left */}
        <div>
          {/* Header */}
          <div style={{ background:bg, borderRadius:12, border:`1px solid ${bdr}`, overflow:'hidden', marginBottom:16 }}>
            <div style={{ background:`linear-gradient(135deg,${C.primary} 0%,${C.primaryDark} 100%)`, padding:'20px 24px', color:'white' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:8 }}>
                <div>
                  <div style={{ fontSize:11, opacity:.75, textTransform:'uppercase', letterSpacing:1, marginBottom:4 }}>Procedimiento SMED</div>
                  <h2 style={{ fontSize:18, fontWeight:700, margin:'0 0 8px', lineHeight:1.3 }}>{proc.titulo}</h2>
                  <div style={{ display:'flex', gap:16, fontSize:13, opacity:.9, flexWrap:'wrap' }}>
                    <span>⏱ {proc.tiempo_estimado}</span>
                    <span>📊 {proc.complejidad}</span>
                    <span>👤 {proc.responsable}</span>
                    <span>📅 {proc.ultima_actualizacion}</span>
                  </div>
                </div>
                <span style={{ fontSize:11, background:'rgba(255,255,255,.2)', padding:'4px 10px', borderRadius:20 }}>{proc.version}</span>
              </div>
              <div style={{ marginTop:16 }}>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, marginBottom:6, opacity:.9 }}>
                  <span>Progreso del procedimiento</span>
                  <span>{progress}% — {doneCount}/{proc.steps.length} pasos</span>
                </div>
                <div style={{ background:'rgba(255,255,255,.25)', borderRadius:6, height:8, overflow:'hidden' }}>
                  <div style={{ background:'white', width:`${progress}%`, height:'100%', borderRadius:6, transition:'width .6s cubic-bezier(.4,0,.2,1)' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Filter pills */}
          <div style={{ display:'flex', gap:8, marginBottom:16, flexWrap:'wrap' }}>
            {['TODOS','EXTERNA','INTERNA'].map(f => (
              <button key={f} onClick={() => setSmedFilter(f)} style={{
                padding:'6px 16px', borderRadius:20,
                border:`1px solid ${smedFilter===f?C.primary:bdr}`,
                background:smedFilter===f?C.primary:bg,
                color:smedFilter===f?'white':(dark?'#94a3b8':'#475569'),
                cursor:'pointer', fontSize:13, fontWeight:smedFilter===f?600:400,
              }}>
                {f==='TODOS' ? 'Todos los pasos' : f==='EXTERNA' ? 'Actividades Externas' : 'Actividades Internas'}
              </button>
            ))}
          </div>

          {/* Steps */}
          {visibleSteps.map(step => {
            const smed    = SMED[step.tipo_smed]
            const isDone  = done[step.id]
            const isOpen  = openStep === step.id
            const accent  = isDone ? C.success : step.tipo_smed==='INTERNA' ? '#d97706' : C.primary
            return (
              <div key={step.id} className="step-card" style={{
                background:bg, borderRadius:12, marginBottom:12, overflow:'hidden',
                border:`1px solid ${isDone?C.success+'40':bdr}`,
                borderLeft:`4px solid ${accent}`, transition:'all .2s',
              }}>
                <div onClick={() => setOpenStep(isOpen?null:step.id)}
                  style={{ padding:'16px 20px', cursor:'pointer', display:'flex', alignItems:'center', gap:12 }}>
                  {/* Checkbox */}
                  <button onClick={e => { e.stopPropagation(); toggleStep(step.id) }} style={{
                    width:26, height:26, borderRadius:'50%', flexShrink:0,
                    border:`2px solid ${isDone?C.success:C.gray200}`,
                    background:isDone?C.success:'transparent',
                    cursor:'pointer', color:'white', fontSize:12,
                    display:'flex', alignItems:'center', justifyContent:'center',
                  }}>{isDone?'✓':''}</button>
                  {/* Number */}
                  <div style={{ width:22, height:22, borderRadius:'50%', background:C.primary, color:'white', fontSize:11, fontWeight:700, flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center' }}>{step.orden}</div>
                  {/* Info */}
                  <div style={{ flex:1, overflow:'hidden' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
                      <span style={{ fontWeight:600, fontSize:14, color:isDone?C.success:(dark?'#e2e8f0':'#0f172a'), textDecoration:isDone?'line-through':'none' }}>{step.titulo}</span>
                      <span style={{ fontSize:11, fontWeight:600, padding:'2px 8px', borderRadius:10, background:smed.bg, color:smed.text }}>{smed.label}</span>
                    </div>
                    <div style={{ fontSize:12, color:C.gray500, marginTop:2, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{step.descripcion}</div>
                  </div>
                  {/* Meta */}
                  <div style={{ display:'flex', alignItems:'center', gap:10, flexShrink:0 }}>
                    <span style={{ fontSize:12, color:C.gray500 }}>⏱ {step.tiempo} min</span>
                    {step.evidencias.length>0 && <span style={{ fontSize:11, color:C.primary }}>📎 {step.evidencias.length}</span>}
                    <span style={{ color:C.gray500, display:'inline-block', transform:isOpen?'rotate(180deg)':'none', transition:'transform .2s' }}>▾</span>
                  </div>
                </div>

                {isOpen && (
                  <div style={{ padding:'0 20px 20px', borderTop:`1px solid ${bdr}`, animation:'fadeIn .2s ease' }}>
                    <div style={{ paddingTop:16 }}>
                      <Label style={{ marginBottom:10 }}>Subpasos</Label>
                      {step.substeps.map((ss, i) => (
                        <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:10, padding:'7px 0', borderBottom:`1px solid ${dark?'#1e293b':'#f1f5f9'}` }}>
                          <span style={{ width:20, height:20, borderRadius:'50%', background:C.primaryLight, color:C.primary, fontSize:10, fontWeight:700, flexShrink:0, marginTop:1, display:'flex', alignItems:'center', justifyContent:'center' }}>{i+1}</span>
                          <span style={{ fontSize:13, color:dark?'#94a3b8':'#475569', lineHeight:1.5 }}>{ss}</span>
                        </div>
                      ))}

                      {step.evidencias.length>0 && (
                        <div style={{ marginTop:16 }}>
                          <Label style={{ marginBottom:10 }}>Evidencias multimedia</Label>
                          <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                            {step.evidencias.map((ev,i) => (
                              <div key={i} style={{ background:dark?'#0f172a':'#f8fafc', border:`1px solid ${bdr}`, borderRadius:8, padding:'8px 12px', fontSize:12 }}>
                                <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                                  <span style={{ fontSize:16 }}>{ev.tipo==='PDF'?'📄':ev.tipo==='VIDEO'?'🎬':'🖼'}</span>
                                  <div>
                                    <div style={{ fontWeight:500, color:dark?'#e2e8f0':'#0f172a' }}>{ev.nombre}</div>
                                    <div style={{ color:C.gray500 }}>{ev.usuario} · {ev.fecha}</div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {user.rol==='Administrador' && (
                        <button onClick={() => setShowUpload(true)} style={{ marginTop:12, padding:'7px 14px', borderRadius:8, border:`1px dashed ${C.primary}`, background:C.primaryLight, color:C.primary, cursor:'pointer', fontSize:12, fontWeight:500 }}>
                          + Agregar evidencia
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Right sidebar */}
        <div style={{ position:'sticky', top:0 }}>
          {/* Progress card */}
          <div style={{ background:bg, borderRadius:12, border:`1px solid ${bdr}`, padding:20, marginBottom:16 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:16, color:dark?'#e2e8f0':'#0f172a' }}>Estado del Proceso</div>
            <div style={{ display:'flex', justifyContent:'center', marginBottom:16 }}>
              <ProgressRing progress={progress} />
            </div>
            {[
              { label:'Pasos completados', value:`${doneCount} / ${proc.steps.length}` },
              { label:'Tiempo transcurrido', value:`${doneTime} min`                   },
              { label:'Tiempo restante',    value:`${total-doneTime} min`              },
              { label:'Estado',             value:statusLabel                           },
            ].map((r,i) => (
              <div key={i} style={{ display:'flex', justifyContent:'space-between', padding:'7px 0', borderBottom:`1px solid ${bdr}`, fontSize:13 }}>
                <span style={{ color:C.gray500 }}>{r.label}</span>
                <span style={{ fontWeight:600, color:dark?'#e2e8f0':'#0f172a' }}>{r.value}</span>
              </div>
            ))}
            <Btn variant="primary" style={{ width:'100%', marginTop:16 }} onClick={() => notify('PDF exportado correctamente')}>
              📄 Exportar PDF
            </Btn>
          </div>

          {/* SMED distribution */}
          <div style={{ background:bg, borderRadius:12, border:`1px solid ${bdr}`, padding:20 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:12, color:dark?'#e2e8f0':'#0f172a' }}>Distribución SMED</div>
            {['EXTERNA','INTERNA'].map(type => {
              const t   = proc.steps.filter(s=>s.tipo_smed===type).reduce((a,s)=>a+s.tiempo,0)
              const pct = Math.round((t/total)*100)
              const col = type==='EXTERNA' ? C.success : '#d97706'
              return (
                <div key={type} style={{ marginBottom:14 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, marginBottom:5 }}>
                    <span style={{ fontWeight:500, color:dark?'#e2e8f0':'#0f172a' }}>{type==='EXTERNA'?'Actividades Externas':'Actividades Internas'}</span>
                    <span style={{ color:C.gray500 }}>{t} min ({pct}%)</span>
                  </div>
                  <div style={{ background:dark?'#0f172a':'#f1f5f9', borderRadius:6, height:6, overflow:'hidden' }}>
                    <div style={{ background:col, width:`${pct}%`, height:'100%', borderRadius:6, transition:'width .5s' }} />
                  </div>
                </div>
              )
            })}
            <div style={{ fontSize:11, color:C.gray500, marginTop:4, padding:10, background:dark?'#0f172a':'#f8fafc', borderRadius:8, lineHeight:1.5 }}>
              💡 Las actividades externas se realizan sin detener la línea. Optimizar la proporción reduce el tiempo de paro.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════ ADMIN PANEL ══════════════════════════════════ */
function AdminPanel({ dark, users, notify }) {
  const bg  = dark ? '#1e293b' : '#fff'
  const bdr = dark ? '#334155' : '#e2e8f0'
  const ROL = { Administrador:{ bg:'#E6F1FB', text:C.primary }, Supervisor:{ bg:'#e1f5ee', text:C.success }, Operador:{ bg:'#f1f5f9', text:'#475569' } }

  return (
    <div style={{ animation:'fadeIn .3s ease' }}>
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontSize:22, fontWeight:700, margin:'0 0 4px', color:dark?'#e2e8f0':'#0f172a' }}>Panel de Administración</h1>
        <p style={{ color:C.gray500, fontSize:14, margin:0 }}>Gestión de usuarios, roles y configuración del sistema</p>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
        {/* Users */}
        <div style={{ background:bg, borderRadius:12, border:`1px solid ${bdr}`, overflow:'hidden' }}>
          <div style={{ padding:'16px 20px', borderBottom:`1px solid ${bdr}`, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ fontWeight:600, fontSize:15, color:dark?'#e2e8f0':'#0f172a' }}>Usuarios del Sistema</span>
            <Btn variant="primary" onClick={() => notify('Módulo de creación de usuarios')}>+ Nuevo usuario</Btn>
          </div>
          <div style={{ padding:'8px 16px' }}>
            {users.map(u => (
              <div key={u.id} style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 0', borderBottom:`1px solid ${bdr}` }}>
                <Avatar name={u.avatar} size={38} />
                <div style={{ flex:1, overflow:'hidden' }}>
                  <div style={{ fontWeight:600, fontSize:14, color:dark?'#e2e8f0':'#0f172a' }}>{u.nombre}</div>
                  <div style={{ fontSize:12, color:C.gray500, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{u.correo}</div>
                </div>
                <span style={{ fontSize:11, fontWeight:600, padding:'3px 10px', borderRadius:20, flexShrink:0, background:ROL[u.rol]?.bg, color:ROL[u.rol]?.text }}>{u.rol}</span>
                <button onClick={() => notify(`Editando ${u.nombre}`)} style={{ background:'none', border:'none', cursor:'pointer', color:C.gray500, fontSize:14, padding:4 }}>✏</button>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div>
          <div style={{ background:bg, borderRadius:12, border:`1px solid ${bdr}`, padding:20, marginBottom:16 }}>
            <div style={{ fontWeight:600, fontSize:15, marginBottom:16, color:dark?'#e2e8f0':'#0f172a' }}>Permisos por Rol</div>
            {[
              { rol:'Administrador', perms:['Crear/editar procedimientos','Gestionar usuarios','Subir multimedia','Ver reportes','Configurar sistema'] },
              { rol:'Supervisor',    perms:['Consultar procedimientos','Marcar pasos completados','Descargar documentación','Ver reportes'] },
              { rol:'Operador',      perms:['Visualizar procedimientos','Ver videos','Consultar documentos'] },
            ].map((item,i) => (
              <div key={i} style={{ marginBottom:10, padding:12, borderRadius:8, background:dark?'#0f172a':'#f8fafc', border:`1px solid ${bdr}` }}>
                <div style={{ fontWeight:600, fontSize:13, color:dark?'#e2e8f0':'#0f172a', marginBottom:6 }}>{item.rol}</div>
                {item.perms.map((p,pi) => (
                  <div key={pi} style={{ fontSize:12, color:C.gray500, display:'flex', alignItems:'center', gap:6, marginBottom:2 }}>
                    <span style={{ color:C.success }}>✓</span> {p}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div style={{ background:bg, borderRadius:12, border:`1px solid ${bdr}`, padding:20 }}>
            <div style={{ fontWeight:600, fontSize:15, marginBottom:12, color:dark?'#e2e8f0':'#0f172a' }}>Configuración General</div>
            {[
              ['Versión del sistema',    'v2.3.1'         ],
              ['Última actualización',   '15 May 2025'    ],
              ['Procedimientos activos', '36'             ],
              ['Almacenamiento usado',   '2.4 GB / 10 GB' ],
            ].map(([label,value],i) => (
              <div key={i} style={{ display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:`1px solid ${bdr}`, fontSize:13 }}>
                <span style={{ color:C.gray500 }}>{label}</span>
                <span style={{ fontWeight:500, color:dark?'#e2e8f0':'#0f172a' }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════ UPLOAD MODAL ════════════════════════════════ */
function UploadModal({ dark, user, onClose, onUpload }) {
  const [dragging, setDragging] = useState(false)
  const ref = useRef(null)
  const bg  = dark ? '#1e293b' : '#fff'
  const bdr = dark ? '#334155' : '#e2e8f0'

  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000 }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:bg, borderRadius:16, padding:28, width:460, maxWidth:'calc(100vw - 32px)', boxShadow:'0 20px 60px rgba(0,0,0,.3)' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
          <span style={{ fontWeight:700, fontSize:16, color:dark?'#e2e8f0':'#0f172a' }}>Cargar Evidencia Multimedia</span>
          <button onClick={onClose} style={{ background:'none', border:'none', cursor:'pointer', fontSize:18, color:C.gray500, lineHeight:1 }}>✕</button>
        </div>

        <div
          onDragOver={e=>{e.preventDefault();setDragging(true)}}
          onDragLeave={()=>setDragging(false)}
          onDrop={e=>{e.preventDefault();setDragging(false);if(e.dataTransfer.files[0])onUpload(e.dataTransfer.files[0])}}
          onClick={()=>ref.current?.click()}
          style={{ border:`2px dashed ${dragging?C.primary:bdr}`, borderRadius:12, padding:32, textAlign:'center', cursor:'pointer', marginBottom:16, background:dragging?C.primaryLight:(dark?'#0f172a':'#f8fafc'), transition:'all .2s' }}
        >
          <div style={{ fontSize:32, marginBottom:8 }}>📁</div>
          <div style={{ fontWeight:600, fontSize:14, color:dark?'#e2e8f0':'#0f172a', marginBottom:4 }}>Arrastra archivos aquí o haz clic para seleccionar</div>
          <div style={{ fontSize:12, color:C.gray500 }}>MP4, MOV, PDF, DOCX, XLSX, JPG, PNG — máx. 50 MB</div>
          <input ref={ref} type="file" style={{ display:'none' }} accept=".mp4,.mov,.pdf,.docx,.xlsx,.jpg,.png" onChange={e=>{if(e.target.files[0])onUpload(e.target.files[0])}} />
        </div>

        <div style={{ fontSize:12, color:C.gray500, padding:'8px 12px', background:dark?'#0f172a':'#f8fafc', borderRadius:8 }}>
          👤 Se registrará como: <strong style={{ color:dark?'#e2e8f0':'#0f172a' }}>{user.nombre}</strong> — {new Date().toLocaleDateString('es-MX')}
        </div>
      </div>
    </div>
  )
}

/* ════════════════════════ SHARED ATOMS ══════════════════════════════ */
function ProgressRing({ progress }) {
  const r   = 50, cx = 60, cy = 60
  const circ = 2 * Math.PI * r
  const off  = circ - (progress / 100) * circ
  const col  = progress === 100 ? C.success : C.primary
  return (
    <svg width={120} height={120}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e2e8f0" strokeWidth={8} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={col} strokeWidth={8}
        strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cy})`}
        style={{ transition:'stroke-dashoffset .6s ease' }} />
      <text x={cx} y={cy-6}  textAnchor="middle" fontSize={20} fontWeight={700} fill={col}>{progress}%</text>
      <text x={cx} y={cy+12} textAnchor="middle" fontSize={11} fill={C.gray500}>avance</text>
    </svg>
  )
}

function Avatar({ name, size = 32 }) {
  return (
    <div style={{ width:size, height:size, borderRadius:'50%', background:C.primary, color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontSize:size*0.35, fontWeight:600, flexShrink:0 }}>
      {name}
    </div>
  )
}

function Label({ children, style }) {
  return (
    <div style={{ fontSize:10, fontWeight:600, color:C.gray500, textTransform:'uppercase', letterSpacing:1, ...style }}>
      {children}
    </div>
  )
}

function Btn({ children, onClick, variant = 'ghost', dark, style }) {
  const styles = {
    primary: { background:C.primary, color:'white', border:'none', padding:'7px 16px', fontSize:13, fontWeight:600 },
    ghost:   { background:dark?'#1e293b':'#f1f5f9', color:dark?'#e2e8f0':'#475569', border:`1px solid ${dark?'#334155':'#e2e8f0'}`, padding:'6px 14px', fontSize:13 },
  }
  return (
    <button onClick={onClick} style={{ borderRadius:8, cursor:'pointer', lineHeight:1.4, ...styles[variant], ...style }}>
      {children}
    </button>
  )
}

function Empty({ msg, cta, onCta, dark }) {
  return (
    <div style={{ textAlign:'center', paddingTop:80 }}>
      <div style={{ fontSize:48, marginBottom:16 }}>📋</div>
      <p style={{ color:C.gray500, fontSize:15, margin:0 }}>
        {msg}{' '}
        <button onClick={onCta} style={{ color:C.primary, background:'none', border:'none', cursor:'pointer', fontSize:15, fontWeight:600 }}>{cta}</button>
      </p>
    </div>
  )
}
