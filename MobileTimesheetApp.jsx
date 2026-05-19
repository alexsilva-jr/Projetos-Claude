import { useState, useCallback } from "react";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const mockActivity = {
  id: "2",
  op: "OP 0327",
  name: "Cobertura e decoração",
  productCode: "109",
  productName: "Torta de Morango",
  route: "999 - Produção torta · Etapa 3/3",
  produced: 45,
  target: 80,
  losses: 2,
  status: "Em Execução",
  location: "Mesa 2",
  control: "Quadrado",
  startTime: "09:00",
  endTime: "11:30",
  machine: "DEC-02",
  sector: "Confeitaria",
  operator: "Carlos Silva",
  shift: "Manhã",
  workOrder: "OS-2024-0327",
};

const mockRawMaterials = [
  {
    id: "1", code: "MP001", name: "Farinha de trigo",
    plannedQty: 24, unit: "kg", consumo: "24", perda: "0",
    motivoPerda: "0/0 - Sem motivo", controle: "Lote 09012", local: "Galpão 1",
  },
  {
    id: "2", code: "MP002", name: "Açúcar",
    plannedQty: 30, unit: "kg", consumo: "30", perda: "0",
    motivoPerda: "0/0 - Sem motivo", controle: "Refinado", local: "Galpão 2",
  },
  {
    id: "3", code: "MP003", name: "Chocolate em pó",
    plannedQty: 10, unit: "kg", consumo: "10", perda: "0",
    motivoPerda: "0/0 - Sem motivo", controle: "Extra amargo", local: "Galpão 1",
  },
  {
    id: "4", code: "MP004", name: "Ovos",
    plannedQty: 300, unit: "un", consumo: "300", perda: "0",
    motivoPerda: "0/0 - Sem motivo", controle: "Lote 1293", local: "Galpão 2",
  },
];

const mockStops = [];

const MOTIVOS_PERDA = [
  "0/0 - Sem motivo", "1 - Quebra", "2 - Vencimento",
  "3 - Contaminação", "4 - Processo", "5 - Outros",
];
const MOTIVOS_PARADA = [
  "Manutenção corretiva", "Manutenção preventiva", "Falta de material",
  "Troca de produto", "Limpeza", "Intervalo", "Problema elétrico", "Outros",
];
const UNIDADES = ["kg", "un", "L", "g", "ml", "cx", "sc"];
const CONTROLES = [
  "Lote 09012", "Lote 09013", "Lote 09014",
  "Refinado", "Extra amargo", "Integral", "Lote 1293",
];
const LOCAIS = ["Galpão 1", "Galpão 2", "Galpão 3", "Câmara Fria", "Estoque Seco"];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const now = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

const C = {
  teal:     "#0F766E",
  tealLight:"#CCFBF1",
  tealBg:   "#F0FDFA",
  navy:     "#0F172A",
  slate:    "#334155",
  mid:      "#64748B",
  muted:    "#94A3B8",
  border:   "#E2E8F0",
  bg:       "#F1F5F9",
  bgCard:   "#F8FAFC",
  white:    "#fff",
  red:      "#DC2626",
  redLight: "#FEF2F2",
  redBorder:"#FECACA",
  green:    "#15803D",
  greenBg:  "#F0FDF4",
  blue:     "#1D4ED8",
  blueBg:   "#EFF6FF",
  amber:    "#D97706",
  amberBg:  "#FFFBEB",
};

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Icon = {
  check: (sz=18, col="currentColor", sw=2.5) => (
    <svg width={sz} height={sz} fill="none" stroke={col} strokeWidth={sw} viewBox="0 0 24 24">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  x: (sz=18, col="currentColor", sw=2.5) => (
    <svg width={sz} height={sz} fill="none" stroke={col} strokeWidth={sw} viewBox="0 0 24 24">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
  plus: (sz=16, col="currentColor") => (
    <svg width={sz} height={sz} fill="none" stroke={col} strokeWidth="2.5" viewBox="0 0 24 24">
      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  ),
  trash: (sz=18, col="currentColor") => (
    <svg width={sz} height={sz} fill="none" stroke={col} strokeWidth="2" viewBox="0 0 24 24">
      <polyline points="3 6 5 6 21 6"/>
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  clock: (sz=14, col="currentColor") => (
    <svg width={sz} height={sz} fill="none" stroke={col} strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  pin: (sz=14, col="currentColor") => (
    <svg width={sz} height={sz} fill="none" stroke={col} strokeWidth="2" viewBox="0 0 24 24">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  monitor: (sz=14, col="currentColor") => (
    <svg width={sz} height={sz} fill="none" stroke={col} strokeWidth="2" viewBox="0 0 24 24">
      <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  ),
  building: (sz=14, col="currentColor") => (
    <svg width={sz} height={sz} fill="none" stroke={col} strokeWidth="2" viewBox="0 0 24 24">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  user: (sz=14, col="currentColor") => (
    <svg width={sz} height={sz} fill="none" stroke={col} strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" strokeLinecap="round"/>
    </svg>
  ),
  pause: (sz=16, col="currentColor") => (
    <svg width={sz} height={sz} fill="none" stroke={col} strokeWidth="2" viewBox="0 0 24 24">
      <rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>
    </svg>
  ),
  play: (sz=16, col="currentColor") => (
    <svg width={sz} height={sz} fill="none" stroke={col} strokeWidth="2" viewBox="0 0 24 24">
      <polygon points="5 3 19 12 5 21 5 3"/>
    </svg>
  ),
  alert: (sz=16, col="currentColor") => (
    <svg width={sz} height={sz} fill="none" stroke={col} strokeWidth="2" viewBox="0 0 24 24">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
  chevronDown: (sz=14) => (
    <svg width={sz} height={sz} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  ),
  back: (sz=24) => (
    <svg width={sz} height={sz} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  tag: (sz=14, col="currentColor") => (
    <svg width={sz} height={sz} fill="none" stroke={col} strokeWidth="2" viewBox="0 0 24 24">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
      <line x1="7" y1="7" x2="7.01" y2="7"/>
    </svg>
  ),
  clipboard: (sz=16, col="currentColor") => (
    <svg width={sz} height={sz} fill="none" stroke={col} strokeWidth="2" viewBox="0 0 24 24">
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
    </svg>
  ),
};

// ─── BASE COMPONENTS ──────────────────────────────────────────────────────────
function Header({ title, subtitle, onBack }) {
  return (
    <div style={{
      background: C.white, borderBottom: `1px solid ${C.border}`,
      padding: "12px 16px", position: "sticky", top: 0, zIndex: 50,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <button onClick={onBack} style={{
          background: "none", border: "none", cursor: "pointer",
          padding: 4, color: C.slate, display: "flex", alignItems: "center",
        }}>
          {Icon.back()}
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 28, height: 28, background: C.teal, borderRadius: 6,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: C.white, fontSize: 13, fontWeight: 700,
          }}>S</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.navy, lineHeight: 1.2 }}>{title}</div>
            {subtitle && (
              <div style={{ fontSize: 11, color: C.mid, lineHeight: 1.2 }}>{subtitle}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionCard({ title, icon, children, action }) {
  return (
    <div style={{
      background: C.white, borderRadius: 16, border: `1px solid ${C.border}`,
      padding: 18, boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          {icon}
          <span style={{ fontSize: 15, fontWeight: 700, color: C.navy }}>{title}</span>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

function ProgressBar({ pct, color = C.teal }) {
  return (
    <div style={{ height: 6, background: C.border, borderRadius: 99, overflow: "hidden" }}>
      <div style={{
        height: "100%", width: `${Math.min(pct, 100)}%`,
        background: color, borderRadius: 99, transition: "width .3s",
      }}/>
    </div>
  );
}

function Chip({ label, value, color, bg }) {
  return (
    <div style={{
      padding: "5px 10px", borderRadius: 8, background: bg,
      display: "flex", flexDirection: "column", alignItems: "center", minWidth: 60,
    }}>
      <span style={{ fontSize: 10, color: C.mid, fontWeight: 500 }}>{label}</span>
      <span style={{ fontSize: 13, color, fontWeight: 700 }}>{value}</span>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: C.mid }}>
      {icon}
      {label && <span style={{ color: C.mid }}>{label}:</span>}
      <span style={{ color: C.slate, fontWeight: 500 }}>{value}</span>
    </div>
  );
}

function SelectField({ label, value, options, onChange }) {
  return (
    <div style={{ flex: 1 }}>
      {label && <div style={{ fontSize: 11, color: C.mid, fontWeight: 500, marginBottom: 4 }}>{label}</div>}
      <div style={{ position: "relative" }}>
        <select
          value={value} onChange={e => onChange(e.target.value)}
          style={{
            width: "100%", padding: "11px 32px 11px 12px", borderRadius: 10,
            border: `1px solid ${C.border}`, background: C.white, fontSize: 13,
            color: C.navy, appearance: "none", outline: "none", cursor: "pointer",
          }}
        >
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
        <span style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: C.muted }}>
          {Icon.chevronDown()}
        </span>
      </div>
    </div>
  );
}

function NumberInput({ label, value, onChange, color = C.navy, large = false }) {
  return (
    <div style={{ flex: 1 }}>
      {label && <div style={{ fontSize: 11, color: C.mid, fontWeight: 500, marginBottom: 4 }}>{label}</div>}
      <input
        type="number" value={value} onChange={e => onChange(e.target.value)} min="0"
        style={{
          width: "100%",
          padding: large ? "14px 16px" : "11px 12px",
          borderRadius: large ? 12 : 10,
          border: `${large ? 2 : 1}px solid ${C.border}`,
          background: C.white,
          fontSize: large ? 26 : 15,
          fontWeight: 600, color, outline: "none",
          WebkitAppearance: "none", MozAppearance: "textfield",
          transition: "border-color .15s",
        }}
        onFocus={e => { e.target.style.borderColor = color === C.red ? C.red : C.teal; }}
        onBlur={e => { e.target.style.borderColor = C.border; }}
      />
    </div>
  );
}

function TimeInput({ label, value, onChange }) {
  return (
    <div style={{ flex: 1 }}>
      {label && <div style={{ fontSize: 11, color: C.mid, fontWeight: 500, marginBottom: 4 }}>{label}</div>}
      <input
        type="time" value={value} onChange={e => onChange(e.target.value)}
        style={{
          width: "100%", padding: "11px 12px", borderRadius: 10,
          border: `1px solid ${C.border}`, background: C.white,
          fontSize: 15, fontWeight: 600, color: C.navy, outline: "none",
        }}
      />
    </div>
  );
}

function TextInput({ label, value, onChange, placeholder }) {
  return (
    <div style={{ flex: 1 }}>
      {label && <div style={{ fontSize: 11, color: C.mid, fontWeight: 500, marginBottom: 4 }}>{label}</div>}
      <input
        type="text" value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%", padding: "11px 12px", borderRadius: 10,
          border: `1px solid ${C.border}`, background: C.white,
          fontSize: 13, color: C.navy, outline: "none",
        }}
      />
    </div>
  );
}

function TextareaInput({ label, value, onChange, placeholder, rows = 3 }) {
  return (
    <div>
      {label && <div style={{ fontSize: 11, color: C.mid, fontWeight: 500, marginBottom: 4 }}>{label}</div>}
      <textarea
        value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder} rows={rows}
        style={{
          width: "100%", padding: "11px 12px", borderRadius: 10,
          border: `1px solid ${C.border}`, background: C.white,
          fontSize: 13, color: C.navy, outline: "none", resize: "vertical",
          fontFamily: "inherit",
        }}
      />
    </div>
  );
}

function Tag({ label, color = C.mid, bg = C.bgCard }) {
  return (
    <span style={{
      display: "inline-block", padding: "2px 8px",
      background: bg, color, borderRadius: 6, fontSize: 11, fontWeight: 500,
    }}>{label}</span>
  );
}

function DividerLine() {
  return <div style={{ borderTop: `1px solid ${C.border}`, margin: "16px 0" }}/>;
}

// ─── ACTIVITY SUMMARY HEADER ─────────────────────────────────────────────────
function ActivitySummaryHeader({ activity, produced, target, onCancel, onConfirm }) {
  const pct = target > 0 ? Math.round((produced / target) * 100) : 0;
  const pctColor = pct >= 100 ? C.green : pct >= 50 ? C.teal : C.amber;

  return (
    <div style={{
      background: C.white, borderBottom: `1px solid ${C.border}`,
      padding: "12px 16px", position: "sticky", top: 57, zIndex: 30,
      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.navy }}>
            {activity.op} · {activity.name}
          </div>
          <div style={{ fontSize: 11, color: C.mid }}>
            {activity.productCode} · {activity.productName}
          </div>
        </div>
        <span style={{
          fontSize: 13, fontWeight: 700, color: pctColor,
          background: pct >= 100 ? C.greenBg : pct >= 50 ? C.tealBg : C.amberBg,
          padding: "4px 10px", borderRadius: 8,
        }}>{pct}%</span>
      </div>

      <div style={{ marginBottom: 10 }}>
        <ProgressBar pct={pct} color={pctColor} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
          <span style={{ fontSize: 11, color: C.mid }}>{produced} produzidos</span>
          <span style={{ fontSize: 11, color: C.mid }}>Meta: {target}</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={onCancel} style={{
          flex: 1, padding: "11px 0", borderRadius: 99,
          border: `1px solid ${C.border}`, background: C.white,
          color: C.teal, fontSize: 13, fontWeight: 600, cursor: "pointer",
        }}>Cancelar</button>
        <button onClick={onConfirm} style={{
          flex: 2, padding: "11px 0", borderRadius: 99, border: "none",
          background: C.teal, color: C.white, fontSize: 13, fontWeight: 600, cursor: "pointer",
        }}>Confirmar apontamento</button>
      </div>
    </div>
  );
}

// ─── INFO CHIPS STRIP ─────────────────────────────────────────────────────────
function InfoStrip({ activity }) {
  const items = [
    { icon: Icon.clock(13, C.teal), label: `${activity.startTime}–${activity.endTime}` },
    { icon: Icon.monitor(13, C.teal), label: activity.machine },
    { icon: Icon.building(13, C.teal), label: activity.sector },
    { icon: Icon.pin(13, C.teal), label: activity.location },
    { icon: Icon.user(13, C.teal), label: activity.operator },
  ];
  return (
    <div style={{
      background: C.bgCard, borderRadius: 12, padding: "10px 14px",
      display: "flex", flexWrap: "wrap", gap: 10,
    }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: C.slate }}>
          {item.icon}
          {item.label}
        </div>
      ))}
      <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: C.slate }}>
        {Icon.clipboard(13, C.teal)}
        {activity.workOrder}
      </div>
    </div>
  );
}

// ─── PRODUCTION SECTION ───────────────────────────────────────────────────────
function ProductionSection({ activity, qtdProduzida, setQtdProduzida, perdaTotal, setPerdaTotal }) {
  const produced = parseInt(qtdProduzida) || 0;
  const loss = parseInt(perdaTotal) || 0;
  const saldo = Math.max(0, activity.target - produced - loss);

  return (
    <SectionCard
      title="Produção"
      icon={Icon.check(16, C.teal, 2)}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            {Icon.check(15, C.teal, 2.5)}
            <span style={{ fontSize: 13, fontWeight: 500, color: C.slate }}>Quantidade produzida</span>
          </div>
          <NumberInput value={qtdProduzida} onChange={setQtdProduzida} large />
        </div>

        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            {Icon.x(15, C.red, 2.5)}
            <span style={{ fontSize: 13, fontWeight: 500, color: C.slate }}>Perda total</span>
          </div>
          <NumberInput value={perdaTotal} onChange={setPerdaTotal} color={C.red} large />
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", paddingTop: 4 }}>
          <Chip label="Planejado" value={`${activity.target} un`} color={C.blue} bg={C.blueBg} />
          <Chip label="Produzido" value={`${produced} un`} color={C.green} bg={C.greenBg} />
          <Chip label="Perda" value={`${loss} un`} color={C.red} bg={C.redLight} />
          <Chip label="Saldo" value={`${saldo} un`} color={C.amber} bg={C.amberBg} />
        </div>
      </div>
    </SectionCard>
  );
}

// ─── TIME SECTION ─────────────────────────────────────────────────────────────
function TimeSection({ startReal, setStartReal, endReal, setEndReal }) {
  return (
    <SectionCard
      title="Horário real"
      icon={Icon.clock(16, C.teal)}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <TimeInput label="Início real" value={startReal} onChange={setStartReal} />
        <TimeInput label="Término real" value={endReal} onChange={setEndReal} />
      </div>
    </SectionCard>
  );
}

// ─── STOPS SECTION ────────────────────────────────────────────────────────────
function StopsSection({ stops, setStops }) {
  const addStop = () => {
    setStops(prev => [...prev, {
      id: String(Date.now()),
      motivo: MOTIVOS_PARADA[0],
      inicio: now(),
      fim: "",
      obs: "",
    }]);
  };

  const updateStop = (id, field, val) =>
    setStops(prev => prev.map(s => s.id === id ? { ...s, [field]: val } : s));

  const removeStop = (id) =>
    setStops(prev => prev.filter(s => s.id !== id));

  return (
    <SectionCard
      title="Paradas"
      icon={Icon.pause(16, C.amber)}
      action={
        <button onClick={addStop} style={{
          display: "flex", alignItems: "center", gap: 4,
          padding: "5px 10px", borderRadius: 8,
          background: C.amberBg, color: C.amber,
          border: "none", fontSize: 12, fontWeight: 600, cursor: "pointer",
        }}>
          {Icon.plus(12, C.amber)} Adicionar
        </button>
      }
    >
      {stops.length === 0 ? (
        <div style={{ textAlign: "center", padding: "20px 0", color: C.muted, fontSize: 13 }}>
          Nenhuma parada registrada
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {stops.map((stop, idx) => (
            <div key={stop.id} style={{ paddingBottom: idx < stops.length - 1 ? 16 : 0, borderBottom: idx < stops.length - 1 ? `1px solid ${C.border}` : "none" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: C.mid }}>Parada {idx + 1}</span>
                <button onClick={() => removeStop(stop.id)} style={{
                  background: "none", border: "none", cursor: "pointer", padding: 4, color: C.red,
                }}>
                  {Icon.trash(16, C.red)}
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <SelectField label="Motivo" value={stop.motivo} options={MOTIVOS_PARADA}
                  onChange={v => updateStop(stop.id, "motivo", v)} />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <TimeInput label="Início" value={stop.inicio}
                    onChange={v => updateStop(stop.id, "inicio", v)} />
                  <TimeInput label="Término" value={stop.fim}
                    onChange={v => updateStop(stop.id, "fim", v)} />
                </div>
                <TextInput label="Observação" value={stop.obs} placeholder="Opcional..."
                  onChange={v => updateStop(stop.id, "obs", v)} />
              </div>
            </div>
          ))}
        </div>
      )}
    </SectionCard>
  );
}

// ─── RAW MATERIAL ROW ─────────────────────────────────────────────────────────
function RawMaterialRow({ mp, onChange, onRemove, isLast }) {
  return (
    <div style={{ paddingBottom: isLast ? 0 : 20, borderBottom: isLast ? "none" : `1px solid ${C.border}` }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.navy }}>
            {mp.code} · {mp.name}
          </div>
          <Tag label={`Previsto: ${mp.plannedQty} ${mp.unit}`} />
        </div>
        <button onClick={() => onRemove(mp.id)} style={{
          background: "none", border: "none", cursor: "pointer", padding: 6,
          color: C.red, borderRadius: 8,
        }}>
          {Icon.trash()}
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
        <NumberInput label="Consumo" value={mp.consumo}
          onChange={v => onChange(mp.id, "consumo", v)} color={C.teal} />
        <NumberInput label="Perda" value={mp.perda}
          onChange={v => onChange(mp.id, "perda", v)} color={C.red} />
      </div>

      <div style={{ marginBottom: 10 }}>
        <SelectField label="Motivo perda" value={mp.motivoPerda}
          options={MOTIVOS_PERDA} onChange={v => onChange(mp.id, "motivoPerda", v)} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
        <SelectField label="Unidade" value={mp.unit}
          options={UNIDADES} onChange={v => onChange(mp.id, "unit", v)} />
        <SelectField label="Controle" value={mp.controle}
          options={CONTROLES} onChange={v => onChange(mp.id, "controle", v)} />
      </div>

      <SelectField label="Local" value={mp.local}
        options={LOCAIS} onChange={v => onChange(mp.id, "local", v)} />
    </div>
  );
}

// ─── RAW MATERIALS SECTION ────────────────────────────────────────────────────
function RawMaterialsSection({ materials, setMaterials }) {
  const updateMat = useCallback((id, field, val) =>
    setMaterials(prev => prev.map(m => m.id === id ? { ...m, [field]: val } : m)), [setMaterials]);

  const removeMat = useCallback((id) =>
    setMaterials(prev => prev.filter(m => m.id !== id)), [setMaterials]);

  const addMat = () => {
    setMaterials(prev => [...prev, {
      id: String(Date.now()),
      code: `MP00${prev.length + 1}`,
      name: "Novo material",
      plannedQty: 0, unit: "kg", consumo: "0", perda: "0",
      motivoPerda: MOTIVOS_PERDA[0], controle: CONTROLES[0], local: LOCAIS[0],
    }]);
  };

  return (
    <SectionCard
      title="Matéria-prima consumida"
      icon={Icon.tag(16, C.teal)}
    >
      <button onClick={addMat} style={{
        width: "100%", padding: "11px 0", borderRadius: 12, marginBottom: 18,
        border: `1px solid ${C.tealLight}`, background: C.tealBg,
        color: C.teal, fontSize: 13, fontWeight: 600, cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
      }}>
        {Icon.plus()} Adicionar matéria-prima
      </button>

      {materials.length === 0 ? (
        <div style={{ textAlign: "center", padding: "16px 0", color: C.muted, fontSize: 13 }}>
          Nenhum material adicionado
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {materials.map((mp, idx) => (
            <RawMaterialRow key={mp.id} mp={mp}
              onChange={updateMat} onRemove={removeMat}
              isLast={idx === materials.length - 1} />
          ))}
        </div>
      )}
    </SectionCard>
  );
}

// ─── QUALITY SECTION ─────────────────────────────────────────────────────────
function QualitySection({ qualityChecks, setQualityChecks, obs, setObs }) {
  const toggle = (id) =>
    setQualityChecks(prev => prev.map(q => q.id === id ? { ...q, ok: !q.ok } : q));

  return (
    <SectionCard
      title="Controle de qualidade"
      icon={Icon.check(16, C.blue, 2)}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 14 }}>
        {qualityChecks.map(q => (
          <button key={q.id} onClick={() => toggle(q.id)} style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "10px 12px", borderRadius: 10, cursor: "pointer",
            border: `1px solid ${q.ok ? C.tealLight : C.border}`,
            background: q.ok ? C.tealBg : C.white,
            textAlign: "left",
          }}>
            <div style={{
              width: 20, height: 20, borderRadius: 6, border: `2px solid ${q.ok ? C.teal : C.border}`,
              background: q.ok ? C.teal : C.white, display: "flex", alignItems: "center",
              justifyContent: "center", flexShrink: 0, transition: "all .15s",
            }}>
              {q.ok && Icon.check(12, C.white, 3)}
            </div>
            <span style={{ fontSize: 13, color: q.ok ? C.teal : C.slate, fontWeight: q.ok ? 600 : 400 }}>
              {q.label}
            </span>
          </button>
        ))}
      </div>
      <TextareaInput label="Observações gerais" value={obs} onChange={setObs}
        placeholder="Descreva qualquer ocorrência relevante..." rows={3} />
    </SectionCard>
  );
}

// ─── SUCCESS SCREEN ───────────────────────────────────────────────────────────
function SuccessScreen({ activity, produced, onBack }) {
  return (
    <div style={{
      flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", padding: 32, gap: 24,
    }}>
      <div style={{
        width: 88, height: 88, borderRadius: "50%", background: C.greenBg,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        {Icon.check(44, C.green, 2.5)}
      </div>

      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: C.navy, marginBottom: 8 }}>
          Apontamento registrado!
        </div>
        <div style={{ fontSize: 14, color: C.mid, lineHeight: 1.7 }}>
          {activity.op} · {activity.name}<br/>
          <strong style={{ color: C.navy }}>{produced}</strong> unidades produzidas confirmadas.
        </div>
      </div>

      <div style={{
        width: "100%", background: C.bgCard, borderRadius: 16,
        border: `1px solid ${C.border}`, padding: "16px 20px",
        display: "flex", flexDirection: "column", gap: 10,
      }}>
        <InfoRow icon={Icon.tag(14, C.teal)} label="OP" value={activity.op} />
        <InfoRow icon={Icon.clipboard(14, C.teal)} label="OS" value={activity.workOrder} />
        <InfoRow icon={Icon.user(14, C.teal)} label="Operador" value={activity.operator} />
        <InfoRow icon={Icon.clock(14, C.teal)} label="Turno" value={activity.shift} />
      </div>

      <button onClick={onBack} style={{
        width: "100%", padding: "15px 0", borderRadius: 99, border: "none",
        background: C.teal, color: C.white, fontSize: 15, fontWeight: 600, cursor: "pointer",
      }}>Voltar às atividades</button>
    </div>
  );
}

// ─── MAIN TIMESHEET SCREEN ────────────────────────────────────────────────────
function TimesheetScreen({ activity, onCancel, onConfirm }) {
  const [qtdProduzida, setQtdProduzida] = useState(String(activity.produced || 0));
  const [perdaTotal, setPerdaTotal] = useState(String(activity.losses || 0));
  const [startReal, setStartReal] = useState(activity.startTime);
  const [endReal, setEndReal] = useState(now());
  const [materials, setMaterials] = useState(mockRawMaterials);
  const [stops, setStops] = useState(mockStops);
  const [qualityChecks, setQualityChecks] = useState([
    { id: "1", label: "Produto dentro das especificações", ok: false },
    { id: "2", label: "Equipamento higienizado ao final", ok: false },
    { id: "3", label: "EPI utilizado durante toda operação", ok: false },
    { id: "4", label: "Rastreabilidade dos lotes registrada", ok: false },
  ]);
  const [obs, setObs] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const produced = parseInt(qtdProduzida) || 0;

  const handleConfirm = () => setConfirmed(true);

  if (confirmed) {
    return <SuccessScreen activity={activity} produced={produced} onBack={onConfirm} />;
  }

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <ActivitySummaryHeader
        activity={activity}
        produced={produced}
        target={activity.target}
        onCancel={onCancel}
        onConfirm={handleConfirm}
      />

      <div style={{ flex: 1, overflowY: "auto" }}>
        <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 14 }}>
          <InfoStrip activity={activity} />

          <ProductionSection
            activity={activity}
            qtdProduzida={qtdProduzida}
            setQtdProduzida={setQtdProduzida}
            perdaTotal={perdaTotal}
            setPerdaTotal={setPerdaTotal}
          />

          <TimeSection
            startReal={startReal} setStartReal={setStartReal}
            endReal={endReal} setEndReal={setEndReal}
          />

          <StopsSection stops={stops} setStops={setStops} />

          <RawMaterialsSection materials={materials} setMaterials={setMaterials} />

          <QualitySection
            qualityChecks={qualityChecks}
            setQualityChecks={setQualityChecks}
            obs={obs}
            setObs={setObs}
          />

          <button onClick={handleConfirm} style={{
            width: "100%", padding: "15px 0", borderRadius: 99, border: "none",
            background: C.teal, color: C.white, fontSize: 15, fontWeight: 700,
            cursor: "pointer", marginBottom: 8,
          }}>
            Confirmar apontamento
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── APP SHELL ─────────────────────────────────────────────────────────────────
export default function MobileTimesheetApp({ activity = mockActivity, onBack, onConfirm }) {
  const handleBack = onBack || (() => {});
  const handleConfirm = onConfirm || (() => {});

  return (
    <div style={{
      minHeight: "100vh", background: C.bg,
      display: "flex", justifyContent: "center",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    }}>
      <div style={{
        width: "100%", maxWidth: 430, background: C.bg, minHeight: "100vh",
        display: "flex", flexDirection: "column",
        boxShadow: "0 0 40px rgba(0,0,0,0.12)",
      }}>
        <Header
          title={`${activity.op} · Apontamento`}
          subtitle={`${activity.productCode} · ${activity.productName}`}
          onBack={handleBack}
        />
        <TimesheetScreen
          activity={activity}
          onCancel={handleBack}
          onConfirm={handleConfirm}
        />
      </div>
    </div>
  );
}
