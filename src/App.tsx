import { useEffect, useMemo, useState } from "react";

/* ================================================================
   OPER.ìA — Gestionale Assegnazione Pratiche Finanziarie
   DEMO React + TypeScript + Tailwind — White Glass System v1
================================================================ */

/* -------------------- TYPES -------------------- */

type Role = "admin" | "consulente" | "cliente" | "partner" | "hub";

type DocStatus = {
  required: boolean;
  uploaded: boolean;
  approved: boolean;
  fileName?: string;
  note?: string;
};

type DocType =
  | "Documento Identità"
  | "Codice Fiscale"
  | "Busta Paga"
  | "ISEE"
  | "Estratto Conto"
  | "Contratto Lavoro";

const STATUS = {
  APERTA: "aperta",
  LAVORAZIONE: "in_lavorazione",
  COMPLETATA: "completata",
  INVIATA: "inviata",
} as const;

type CaseStatus = (typeof STATUS)[keyof typeof STATUS];

type FonteTipo = "consulente" | "partner" | "struttura";

type Fonte = {
  tipo: FonteTipo;
  nome: string;
};

type Case = {
  id: number;
  cliente: string;
  stato: CaseStatus;
  consulente?: string;
  docs: Record<DocType, DocStatus>;
  ente: string;
  fonte: Fonte;
  history: { date: string; action: string; by: string }[];
};

type HubRole = "master" | "admin" | "operator";

type HubUser = { role: HubRole; ente: string };

type Consultant = { name: string };

type User = {
  id: number;
  name: string;
  role: Role;
  ente?: string;
  fonte?: string;
  consulente?: string;
};

/* -------------------- CONSTANTS -------------------- */

const DOC_TYPES: DocType[] = [
  "Documento Identità",
  "Codice Fiscale",
  "Busta Paga",
  "ISEE",
  "Estratto Conto",
  "Contratto Lavoro",
];

const ENTI = [
  "Poste Italiane (demo)",
  "Banca Partner (demo)",
  "CAF / Commercialista (demo)",
];

const DOC_ICONS: Record<DocType, string> = {
  "Documento Identità": "🪪",
  "Codice Fiscale": "🏷️",
  "Busta Paga": "💰",
  ISEE: "📊",
  "Estratto Conto": "🏦",
  "Contratto Lavoro": "📄",
};

const STATUS_COLORS: Record<CaseStatus, string> = {
  aperta: "bg-amber-100 text-amber-700",
  in_lavorazione: "bg-blue-100 text-blue-700",
  completata: "bg-emerald-100 text-emerald-700",
  inviata: "bg-purple-100 text-purple-700",
};

const STATUS_LABELS: Record<CaseStatus, string> = {
  aperta: "Aperta",
  in_lavorazione: "In Lavorazione",
  completata: "Completata",
  inviata: "Inviata",
};

/* -------------------- MOCK DATA -------------------- */

function defaultDocs(): Record<DocType, DocStatus> {
  const o = {} as Record<DocType, DocStatus>;
  DOC_TYPES.forEach((d) => {
    o[d] = { required: false, uploaded: false, approved: false };
  });
  return o;
}

const MOCK_CONSULTANTS: Consultant[] = [
  { name: "Paolo" },
  { name: "Sara" },
  { name: "Marco" },
];

const MOCK_USERS: User[] = [
  { id: 1, name: "Admin Centrale", role: "admin" },
  { id: 2, name: "Paolo", role: "consulente", consulente: "Paolo" },
  { id: 3, name: "Sara", role: "consulente", consulente: "Sara" },
  { id: 4, name: "CAF Roma Centro", role: "partner", fonte: "CAF Roma Centro" },
  { id: 5, name: "Rete Broker Lazio", role: "partner", fonte: "Rete Broker Lazio" },
  { id: 6, name: "HUB Poste", role: "hub", ente: "Poste Italiane (demo)" },
  { id: 7, name: "HUB Banca", role: "hub", ente: "Banca Partner (demo)" },
];

const MOCK_CASES: Case[] = [
  {
    id: 1,
    cliente: "Mario Rossi",
    ente: "Poste Italiane (demo)",
    fonte: { tipo: "partner", nome: "CAF Roma Centro" },
    stato: "aperta",
    docs: defaultDocs(),
    history: [{ date: new Date().toISOString(), action: "Pratica creata", by: "Sistema" }],
  },
  {
    id: 2,
    cliente: "Lucia Bianchi",
    ente: "Poste Italiane (demo)",
    fonte: { tipo: "consulente", nome: "Paolo" },
    stato: STATUS.LAVORAZIONE,
    consulente: "Paolo",
    docs: {
      ...defaultDocs(),
      "Documento Identità": { required: true, uploaded: true, approved: false, fileName: "carta-id.pdf" },
      "Codice Fiscale": { required: true, uploaded: false, approved: false },
      "Busta Paga": { required: true, uploaded: true, approved: true, fileName: "busta-paga-gen.pdf" },
      ISEE: { required: false, uploaded: false, approved: false },
      "Estratto Conto": { required: false, uploaded: false, approved: false },
      "Contratto Lavoro": { required: false, uploaded: false, approved: false },
    },
    history: [{ date: new Date().toISOString(), action: "Pratica creata", by: "Sistema" }],
  },
  {
    id: 3,
    cliente: "Gianni Verdi",
    ente: "Banca Partner (demo)",
    fonte: { tipo: "struttura", nome: "Rete Broker Lazio" },
    stato: STATUS.COMPLETATA,
    consulente: "Sara",
    docs: {
      ...defaultDocs(),
      "Documento Identità": { required: true, uploaded: true, approved: true, fileName: "id.pdf" },
      "Codice Fiscale": { required: true, uploaded: true, approved: true, fileName: "cf.pdf" },
      "Busta Paga": { required: true, uploaded: true, approved: true, fileName: "bp.pdf" },
      ISEE: { required: false, uploaded: false, approved: false },
      "Estratto Conto": { required: false, uploaded: false, approved: false },
      "Contratto Lavoro": { required: false, uploaded: false, approved: false },
    },
    history: [
      { date: new Date().toISOString(), action: "Pratica creata", by: "Rete Broker Lazio" },
      { date: new Date().toISOString(), action: "Documenti approvati", by: "Sara" },
      { date: new Date().toISOString(), action: "Pratica completata", by: "Sistema" },
    ],
  },
];

/* -------------------- PERSISTENCE -------------------- */

const LS = {
  cases: "opera_cases_v2",
  consultants: "opera_consultants_v2",
  activeConsultant: "opera_activeConsultant_v2",
  activeClientCaseId: "opera_activeClientCaseId_v2",
};

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

/* -------------------- HELPERS -------------------- */

function allRequiredApproved(c: Case): boolean {
  return DOC_TYPES.every((t) => {
    const s = c.docs[t];
    return !s.required || (s.uploaded && s.approved);
  });
}

function countOpen(name: string, cases: Case[]) {
  return cases.filter(
    (c) => c.consulente === name && (c.stato === STATUS.APERTA || c.stato === STATUS.LAVORAZIONE)
  ).length;
}

function addHist(cases: Case[], id: number, action: string, by: string) {
  return cases.map((c) =>
    c.id !== id ? c : { ...c, history: [...c.history, { date: new Date().toISOString(), action, by }] }
  );
}

function docProgress(c: Case) {
  const req = DOC_TYPES.filter((d) => c.docs[d].required).length;
  const appr = DOC_TYPES.filter((d) => c.docs[d].required && c.docs[d].approved).length;
  return { req, appr, pct: req === 0 ? 0 : Math.round((appr / req) * 100) };
}

/* ================================================================
   SHARED UI COMPONENTS
================================================================ */

function Page({ children, title, onLogout }: { children: React.ReactNode; title?: string; onLogout?: () => void }) {
  return (
    <div className="min-h-screen opera-bg">
      {/* Floating Navbar */}
      <nav className="opera-nav">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-slate-200 to-white shadow-md flex items-center justify-center text-xs font-bold text-slate-500">
              O
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-700">
              OPER<span className="text-slate-400">.</span>ìA
            </span>
            {title && (
              <>
                <span className="text-slate-300 mx-1">/</span>
                <span className="text-sm font-medium text-slate-500">{title}</span>
              </>
            )}
          </div>
          {onLogout && (
  <button onClick={onLogout} className="opera-btn-sm mr-2 flex items-center gap-1.5">
    <span className="text-base">←</span>
    <span className="hidden sm:inline">Indietro</span>
  </button>
)}
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">{children}</div>
    </div>
  );
}

function Badge({ status }: { status: CaseStatus }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

function KpiCard({ label, value, icon }: { label: string; value: number | string; icon: string }) {
  return (
    <div className="glass-card flex items-center gap-4">
      <div className="opera-icon">
        {icon}
      </div>
      <div>
        <p className="text-sm text-slate-400 font-medium">{label}</p>
        <p className="text-2xl font-bold text-slate-700">{value}</p>
      </div>
    </div>
  );
}

function ProgressBar({ pct }: { pct: number }) {
  return (
    <div className="opera-progress">
      <div
        className="opera-progress-fill"
        style={{
          width: `${pct}%`,
          background: pct === 100 ? "linear-gradient(90deg, #34d399, #10b981)" : "linear-gradient(90deg, #94a3b8, #64748b)",
        }}
      />
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-xl font-bold text-slate-700 mb-4 tracking-tight">{children}</h3>;
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="glass-card text-center py-12">
      <div className="text-4xl mb-3 opacity-40">📭</div>
      <p className="text-slate-400 font-medium">{message}</p>
    </div>
  );
}

function HistoryTimeline({ history }: { history: Case["history"] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-3">
      <button
        onClick={() => setOpen(!open)}
        className="text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors flex items-center gap-1"
      >
        <span>{open ? "▾" : "▸"}</span> Storico ({history.length})
      </button>
      {open && (
        <div className="mt-2 pl-3 border-l-2 border-slate-100 space-y-1.5">
          {history.map((h, i) => (
            <div key={i} className="text-xs text-slate-400">
              <span className="font-medium text-slate-500">{h.action}</span>
              <span className="mx-1">·</span>
              {h.by}
              <span className="mx-1">·</span>
              {new Date(h.date).toLocaleDateString("it-IT", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================================================================
   MAIN APP
================================================================ */

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [hubUser] = useState<HubUser>({ role: "master", ente: "Poste Italiane (demo)" });

  const [activeConsultant, setActiveConsultant] = useState(() => load(LS.activeConsultant, "Paolo"));
  const [activeClientCaseId, setActiveClientCaseId] = useState(() => load(LS.activeClientCaseId, 2));

  const [cases, setCases] = useState<Case[]>(() => {
    const loaded = load(LS.cases, MOCK_CASES);
    return loaded.map((c: any) => ({
      ...c,
      ente: c.ente || ENTI[0],
      fonte: c.fonte || { tipo: "partner" as FonteTipo, nome: "Non assegnata" },
    }));
  });

  const [consultants] = useState(() => load(LS.consultants, MOCK_CONSULTANTS));

  // Persist
  useEffect(() => save(LS.cases, cases), [cases]);
  useEffect(() => save(LS.activeConsultant, activeConsultant), [activeConsultant]);
  useEffect(() => save(LS.activeClientCaseId, activeClientCaseId), [activeClientCaseId]);
  useEffect(() => save(LS.consultants, consultants), [consultants]);

  const completedForHub = useMemo(() => {
    if (hubUser.role === "master") return cases.filter((c) => c.stato === STATUS.COMPLETATA || c.stato === STATUS.INVIATA);
    return cases.filter((c) => (c.stato === STATUS.COMPLETATA || c.stato === STATUS.INVIATA) && c.ente === hubUser.ente);
  }, [cases, hubUser]);

  /* ----------- ACTIONS ----------- */

  function autoAssign(caseId: number) {
    const sorted = consultants
      .map((c) => ({ name: c.name, open: countOpen(c.name, cases) }))
      .sort((a, b) => a.open - b.open);
    const chosen = sorted[0];
    if (!chosen) return;
    setCases((prev) => {
      let u = prev.map((c) => (c.id === caseId ? { ...c, consulente: chosen.name, stato: STATUS.LAVORAZIONE as CaseStatus } : c));
      return addHist(u, caseId, `Assegnata a ${chosen.name}`, "Admin");
    });
  }

  function toggleRequired(caseId: number, doc: DocType) {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;
        const cur = c.docs[doc];
        const next: DocStatus = !cur.required
          ? { ...cur, required: true }
          : { required: false, uploaded: false, approved: false };
        const updated: Case = { ...c, docs: { ...c.docs, [doc]: next } };
        if (updated.stato === "completata") updated.stato = STATUS.LAVORAZIONE;
        return updated;
      })
    );
  }

  function approveDoc(caseId: number, doc: DocType) {
    setCases((prev) => {
      let u = prev.map((c) => {
        if (c.id !== caseId) return c;
        const s = c.docs[doc];
        if (!s.required || !s.uploaded) return c;
        const next: Case = { ...c, docs: { ...c.docs, [doc]: { ...s, approved: true } } };
        if (allRequiredApproved(next)) next.stato = "completata";
        return next;
      });
      return addHist(u, caseId, `Documento approvato: ${doc}`, activeConsultant);
    });
  }

  function rejectDoc(caseId: number, doc: DocType) {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;
        const s = c.docs[doc];
        if (!s.required) return c;
        return {
          ...c,
          stato: STATUS.LAVORAZIONE as CaseStatus,
          docs: { ...c.docs, [doc]: { ...s, uploaded: false, approved: false, fileName: undefined } },
        };
      })
    );
  }

  function uploadDoc(caseId: number, doc: DocType, fileName: string) {
    setCases((prev) => {
      let u = prev.map((c) => {
        if (c.id !== caseId) return c;
        const s = c.docs[doc];
        if (!s.required) return c;
        return {
          ...c,
          stato: STATUS.LAVORAZIONE as CaseStatus,
          docs: { ...c.docs, [doc]: { ...s, uploaded: true, approved: false, fileName } },
        };
      });
      return addHist(u, caseId, `Documento caricato: ${doc}`, "Cliente");
    });
  }

  function sendToHub(caseId: number) {
    setCases((prev) => {
      let u = prev.map((c) => (c.id === caseId ? { ...c, stato: STATUS.INVIATA as CaseStatus } : c));
      return addHist(u, caseId, "Inviata all'ente", "HUB");
    });
  }

  const logout = () => setUser(null);

  /* ================================================================
     LOGIN SCREEN
  ================================================================ */

  if (!user) {
    return (
      <Page>
        <div className="max-w-lg mx-auto pt-8">
          {/* Logo */}
          <div className="text-center mb-10">
            <div className="opera-icon-lg mx-auto mb-5 animate-float">
              <span className="text-2xl font-black text-slate-400">O</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter opera-title">
              OPER<span className="text-slate-300">.</span>ìA
            </h1>
            <p className="text-sm text-slate-400 mt-1">Gestionale Pratiche Finanziarie</p>
          </div>

          <div className="glass-card">
            <h2 className="text-lg font-bold text-slate-700 mb-5">Accesso Demo</h2>

            <div className="space-y-2">
              {MOCK_USERS.map((u) => {
                const roleColors: Record<Role, string> = {
                  admin: "from-slate-600 to-slate-500",
                  consulente: "from-blue-500 to-blue-400",
                  cliente: "from-emerald-500 to-emerald-400",
                  partner: "from-amber-500 to-amber-400",
                  hub: "from-purple-500 to-purple-400",
                };
                return (
                  <button
                    key={u.id}
                    onClick={() => setUser(u)}
                    className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50/80 transition-all group"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${roleColors[u.role]} flex items-center justify-center text-white text-sm font-bold shadow-md`}
                    >
                      {u.name.charAt(0)}
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-semibold text-slate-700 text-sm">{u.name}</p>
                      <p className="text-xs text-slate-400 uppercase tracking-wider">{u.role}</p>
                    </div>
                    <span className="text-slate-300 group-hover:text-slate-500 transition-colors text-lg">→</span>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-slate-100 mt-6 pt-5">
              <p className="text-xs text-slate-400 font-medium mb-3 uppercase tracking-wider">Impostazioni Demo</p>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Consulente attivo</label>
                  <select
                    className="w-full input-glass text-sm"
                    value={activeConsultant}
                    onChange={(e) => setActiveConsultant(e.target.value)}
                  >
                    {consultants.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Pratica cliente</label>
                  <select
                    className="w-full input-glass text-sm"
                    value={activeClientCaseId}
                    onChange={(e) => setActiveClientCaseId(Number(e.target.value))}
                  >
                    {cases.map((c) => (
                      <option key={c.id} value={c.id}>
                        #{c.id} — {c.cliente}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                className="w-full mt-4 py-2.5 rounded-xl bg-red-50 text-red-400 text-sm font-semibold hover:bg-red-100 transition-colors"
                onClick={() => {
                  Object.values(LS).forEach((k) => localStorage.removeItem(k));
                  window.location.reload();
                }}
              >
                Reset Demo
              </button>
            </div>
          </div>
        </div>
      </Page>
    );
  }

  /* ================================================================
     ADMIN DASHBOARD
  ================================================================ */

  if (user.role === "admin") {
    const aperte = cases.filter((c) => c.stato === "aperta").length;
    const lavorazione = cases.filter((c) => c.stato === STATUS.LAVORAZIONE).length;
    const completate = cases.filter((c) => c.stato === STATUS.COMPLETATA).length;
    const inviate = cases.filter((c) => c.stato === STATUS.INVIATA).length;

    // Workload per consulente
    const workload = consultants.map((c) => ({
      name: c.name,
      open: countOpen(c.name, cases),
      total: cases.filter((x) => x.consulente === c.name).length,
    }));

    return (
      <Page title="Admin Dashboard" onLogout={logout}>
        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <KpiCard label="Aperte" value={aperte} icon="📂" />
          <KpiCard label="In Lavorazione" value={lavorazione} icon="⚙️" />
          <KpiCard label="Completate" value={completate} icon="✅" />
          <KpiCard label="Inviate" value={inviate} icon="📤" />
        </div>

        {/* Consulenti workload */}
        <SectionTitle>Carico Consulenti</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {workload.map((w) => (
            <div key={w.name} className="glass-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="opera-icon !w-10 !h-10 !rounded-xl !text-sm font-bold">
                  {w.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-slate-700 text-sm">{w.name}</p>
                  <p className="text-xs text-slate-400">
                    {w.open} attive · {w.total} totali
                  </p>
                </div>
              </div>
              <ProgressBar pct={w.open === 0 ? 0 : Math.min((w.open / 5) * 100, 100)} />
            </div>
          ))}
        </div>

        {/* Pratiche */}
        <SectionTitle>Tutte le Pratiche</SectionTitle>
        <div className="space-y-3">
          {cases.map((c) => {
            const prog = docProgress(c);
            return (
              <div key={c.id} className="glass-card">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="font-bold text-slate-700">
                      <span className="text-slate-400 font-normal">#{c.id}</span> {c.cliente}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Fonte: {c.fonte.nome} · Ente: {c.ente}
                    </p>
                  </div>
                  <Badge status={c.stato} />
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                  <span>Consulente: <b className="text-slate-700">{c.consulente || "—"}</b></span>
                  {prog.req > 0 && (
                    <span>
                      Docs: <b>{prog.appr}/{prog.req}</b>
                    </span>
                  )}
                </div>

                {prog.req > 0 && (
                  <div className="mt-3">
                    <ProgressBar pct={prog.pct} />
                  </div>
                )}

                {!c.consulente && (
                  <button className="mt-4 opera-btn text-sm" onClick={() => autoAssign(c.id)}>
                    ⚡ Auto-assegna
                  </button>
                )}

                <HistoryTimeline history={c.history} />
              </div>
            );
          })}
        </div>
      </Page>
    );
  }

  /* ================================================================
     CONSULENTE DASHBOARD
  ================================================================ */

  if (user.role === "consulente") {
    const myCases = cases.filter((c) => c.consulente === user.consulente);
    const [expandedCase, setExpandedCase] = useState<number | null>(null);

    return (
      <Page title={`Consulente — ${user.name}`} onLogout={logout}>
        {/* Mini KPIs */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <KpiCard label="Assegnate" value={myCases.length} icon="📋" />
          <KpiCard
            label="Da completare"
            value={myCases.filter((c) => c.stato !== STATUS.COMPLETATA && c.stato !== STATUS.INVIATA).length}
            icon="⏳"
          />
          <KpiCard
            label="Completate"
            value={myCases.filter((c) => c.stato === STATUS.COMPLETATA || c.stato === STATUS.INVIATA).length}
            icon="✅"
          />
        </div>

        <SectionTitle>Le mie Pratiche</SectionTitle>

        {myCases.length === 0 ? (
          <EmptyState message={`Nessuna pratica assegnata a ${user.name}.`} />
        ) : (
          <div className="space-y-4">
            {myCases.map((c) => {
              const prog = docProgress(c);
              const isExpanded = expandedCase === c.id;

              return (
                <div key={c.id} className="glass-card">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <p className="font-bold text-slate-700">
                        <span className="text-slate-400 font-normal">#{c.id}</span> {c.cliente}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">Ente: {c.ente}</p>
                    </div>
                    <Badge status={c.stato} />
                  </div>

                  {/* Progress */}
                  <div className="flex items-center gap-3 mb-3">
                    <ProgressBar pct={prog.pct} />
                    <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                      {prog.appr}/{prog.req}
                    </span>
                  </div>

                  {/* Toggle checklist */}
                  <button
                    onClick={() => setExpandedCase(isExpanded ? null : c.id)}
                    className="text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors flex items-center gap-1"
                  >
                    <span>{isExpanded ? "▾" : "▸"}</span> Checklist Documenti
                  </button>

                  {/* Checklist expanded */}
                  {isExpanded && (
                    <div className="mt-4 space-y-3">
                      {DOC_TYPES.map((d) => {
                        const s = c.docs[d];
                        const statusLabel = !s.required
                          ? null
                          : s.approved
                          ? "Approvato"
                          : s.uploaded
                          ? "Caricato"
                          : "Mancante";
                        const statusColor = !s.required
                          ? ""
                          : s.approved
                          ? "text-emerald-600 bg-emerald-50"
                          : s.uploaded
                          ? "text-amber-600 bg-amber-50"
                          : "text-red-400 bg-red-50";

                        return (
                          <div
                            key={d}
                            className="glass-card-flat flex flex-wrap items-center gap-3"
                          >
                            <span className="text-lg">{DOC_ICONS[d]}</span>

                            <div className="flex-1 min-w-[140px]">
                              <p className="text-sm font-semibold text-slate-700">{d}</p>
                              {s.fileName && <p className="text-xs text-slate-400">{s.fileName}</p>}
                            </div>

                            {/* Required toggle */}
                            <label className="flex items-center gap-1.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={s.required}
                                onChange={() => toggleRequired(c.id, d)}
                                className="w-4 h-4 rounded accent-slate-600"
                              />
                              <span className="text-xs text-slate-500">Richiesto</span>
                            </label>

                            {/* Status badge */}
                            {statusLabel && (
                              <span className={`text-xs font-semibold px-2 py-0.5 rounded-lg ${statusColor}`}>
                                {statusLabel}
                              </span>
                            )}

                            {/* Approve / Reject */}
                            {s.required && s.uploaded && !s.approved && (
                              <div className="flex gap-2">
                                <button
                                  onClick={() => approveDoc(c.id, d)}
                                  className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors"
                                >
                                  ✓ Approva
                                </button>
                                <button
                                  onClick={() => rejectDoc(c.id, d)}
                                  className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-red-50 text-red-400 hover:bg-red-100 transition-colors"
                                >
                                  ✕ Rifiuta
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <HistoryTimeline history={c.history} />
                </div>
              );
            })}
          </div>
        )}
      </Page>
    );
  }

  /* ================================================================
     CLIENTE AREA
  ================================================================ */

  if (user.role === "cliente") {
    const c = cases.find((x) => x.id === activeClientCaseId);

    if (!c) {
      return (
        <Page title="Area Cliente" onLogout={logout}>
          <EmptyState message="Pratica non trovata." />
        </Page>
      );
    }

    const requiredDocs = DOC_TYPES.filter((d) => c.docs[d].required);
    const prog = docProgress(c);

    return (
      <Page title="Area Cliente" onLogout={logout}>
        {/* Case header */}
        <div className="glass-card mb-6">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-medium mb-1">Pratica #{c.id}</p>
              <h2 className="text-2xl font-bold text-slate-700">{c.cliente}</h2>
            </div>
            <Badge status={c.stato} />
          </div>

          {prog.req > 0 && (
            <div className="flex items-center gap-3">
              <ProgressBar pct={prog.pct} />
              <span className="text-sm font-semibold text-slate-500">
                {prog.appr}/{prog.req} approvati
              </span>
            </div>
          )}
        </div>

        <SectionTitle>Documenti Richiesti</SectionTitle>

        {requiredDocs.length === 0 ? (
          <EmptyState message="Nessun documento richiesto dal consulente (ancora)." />
        ) : (
          <div className="space-y-3">
            {requiredDocs.map((d) => {
              const s = c.docs[d];
              const statusLabel = s.approved ? "Approvato" : s.uploaded ? "In attesa di approvazione" : "Da caricare";
              const statusColor = s.approved
                ? "text-emerald-600 bg-emerald-50"
                : s.uploaded
                ? "text-amber-600 bg-amber-50"
                : "text-red-400 bg-red-50";

              return (
                <div key={d} className="glass-card">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="text-2xl">{DOC_ICONS[d]}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-700">{d}</p>
                      {s.fileName && <p className="text-xs text-slate-400 mt-0.5">📎 {s.fileName}</p>}
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-lg ${statusColor}`}>{statusLabel}</span>
                  </div>

                  {!s.approved && (
                    <label className="block cursor-pointer">
                      <div className="opera-upload">
                        <p className="text-sm text-slate-400">
                          {s.uploaded ? "Ricarica documento" : "Carica documento"}
                        </p>
                        <p className="text-xs text-slate-300 mt-1">Clicca o trascina file qui</p>
                      </div>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          uploadDoc(c.id, d, file.name);
                          e.currentTarget.value = "";
                        }}
                      />
                    </label>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Page>
    );
  }

  /* ================================================================
     PARTNER DASHBOARD
  ================================================================ */

  if (user.role === "partner") {
    const myCases = cases.filter((c) => c.fonte.nome === user.fonte);
    const aperte = myCases.filter((c) => c.stato === STATUS.APERTA).length;
    const lav = myCases.filter((c) => c.stato === STATUS.LAVORAZIONE).length;
    const complete = myCases.filter((c) => c.stato === STATUS.COMPLETATA || c.stato === STATUS.INVIATA).length;

    return (
      <Page title={`Partner — ${user.name}`} onLogout={logout}>
        {/* KPIs */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <KpiCard label="Aperte" value={aperte} icon="📂" />
          <KpiCard label="In Lavorazione" value={lav} icon="⚙️" />
          <KpiCard label="Concluse" value={complete} icon="✅" />
        </div>

        <SectionTitle>Pratiche Segnalate</SectionTitle>

        {myCases.length === 0 ? (
          <EmptyState message="Nessuna pratica collegata a questa fonte." />
        ) : (
          <div className="space-y-3">
            {myCases.map((c) => {
              const prog = docProgress(c);
              return (
                <div key={c.id} className="glass-card">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div>
                      <p className="font-bold text-slate-700">
                        <span className="text-slate-400 font-normal">#{c.id}</span> {c.cliente}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Consulente: {c.consulente || "—"} · Ente: {c.ente}
                      </p>
                    </div>
                    <Badge status={c.stato} />
                  </div>

                  {prog.req > 0 && (
                    <div className="flex items-center gap-3 mt-2">
                      <ProgressBar pct={prog.pct} />
                      <span className="text-xs font-semibold text-slate-400">
                        {prog.appr}/{prog.req}
                      </span>
                    </div>
                  )}

                  <HistoryTimeline history={c.history} />
                </div>
              );
            })}
          </div>
        )}
      </Page>
    );
  }

  /* ================================================================
     HUB DASHBOARD
  ================================================================ */

  if (user.role === "hub") {
    const hubCases = completedForHub;
    const ready = hubCases.filter((c) => c.stato === STATUS.COMPLETATA).length;
    const sent = hubCases.filter((c) => c.stato === STATUS.INVIATA).length;

    return (
      <Page title={`HUB — ${user.name}`} onLogout={logout}>
        {/* KPIs */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <KpiCard label="Pronte per invio" value={ready} icon="📦" />
          <KpiCard label="Inviate" value={sent} icon="📤" />
        </div>

        <SectionTitle>Pratiche Completate</SectionTitle>

        {hubCases.length === 0 ? (
          <EmptyState message="Nessuna pratica completata al momento." />
        ) : (
          <div className="space-y-3">
            {hubCases.map((c) => (
              <div key={c.id} className="glass-card">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="font-bold text-slate-700">
                      <span className="text-slate-400 font-normal">#{c.id}</span> {c.cliente}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Consulente: {c.consulente || "—"} · Ente: {c.ente}
                    </p>
                  </div>
                  <Badge status={c.stato} />
                </div>

                {c.stato === STATUS.COMPLETATA && (
                  <button className="opera-btn text-sm" onClick={() => sendToHub(c.id)}>
                    📤 Invia all'Ente
                  </button>
                )}

                {c.stato === STATUS.INVIATA && (
                  <div className="flex items-center gap-2 text-sm text-emerald-600 font-semibold">
                    <span>✓</span> Inviata con successo
                  </div>
                )}

                <HistoryTimeline history={c.history} />
              </div>
            ))}
          </div>
        )}
      </Page>
    );
  }

  /* ================================================================
     FALLBACK
  ================================================================ */

  return (
    <Page title="Dashboard" onLogout={logout}>
      <EmptyState message="Area in costruzione." />
    </Page>
  );
}
