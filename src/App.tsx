import { useEffect, useState } from "react";

/* ================================================================
   OPER.ìA — Gestionale Pratiche Finanziarie — v4.0
   SVG Icons · Partner+Consulente create · HUB Finanziaria Pre-invio
================================================================ */

/* -------------------- SVG ICONS (monochrome, luxury) -------------------- */
const I = {
  folder: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>,
  file: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
  fileText: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  fileCheck: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>,
  user: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  users: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  briefcase: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
  building: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22V12h6v10"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M16 10h.01"/></svg>,
  send: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  check: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  checkCircle: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  x: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  plus: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  upload: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>,
  clock: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  zap: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  arrowLeft: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  arrowRight: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  settings: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  handshake: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M11 17.5L6.5 13 2 17.5"/><path d="M22 6.5L17.5 2 13 6.5"/><path d="m2 17.5 4.5-4.5 3 3L22 6.5"/></svg>,
  inbox: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>,
  package: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
  clipboard: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>,
  chart: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  shield: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  creditCard: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
  hash: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>,
  target: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
  scale: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/></svg>,
  trash: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
  newBadge: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2z"/></svg>,
};

/* Map doc names to icons */
const DOC_SVG: Record<string, JSX.Element> = {
  "Documento Identità": I.shield, "Codice Fiscale": I.hash, "Busta Paga": I.creditCard,
  ISEE: I.chart, "Estratto Conto": I.creditCard, "Contratto Lavoro": I.fileText,
  "Visura Camerale": I.building, Bilancio: I.chart, "Estratto Conto Aziendale": I.creditCard,
  "Business Plan": I.clipboard, "Pitch Deck": I.target, "Statuto Società": I.scale,
  "Documento Identità Legale Rapp.": I.shield, "Documento Identità Founder": I.shield,
  "Bilancio Ultimi 3 Anni": I.chart, DURC: I.fileCheck,
};

function DocIcon({ name }: { name: string }) {
  return <span className="opacity-60">{DOC_SVG[name] || I.file}</span>;
}

/* Role icons */
const ROLE_ICON: Record<string, JSX.Element> = {
  admin: I.settings, consulente: I.briefcase, cliente: I.user, partner: I.handshake, hub: I.building,
};

/* -------------------- TYPES -------------------- */
type Role = "admin" | "consulente" | "cliente" | "partner" | "hub_fin" | "hub_ente";
type DocStatus = { required: boolean; uploaded: boolean; approved: boolean; fileName?: string };
const STATUS = { NUOVA: "nuova", LAVORAZIONE: "in_lavorazione", COMPLETATA: "completata", PRE_INVIO: "pre_invio", INVIATA: "inviata" } as const;
type CaseStatus = (typeof STATUS)[keyof typeof STATUS];
type FonteTipo = "consulente" | "partner" | "struttura";
type Fonte = { tipo: FonteTipo; nome: string };
type TipoPratica = "Privato" | "Impresa" | "Startup" | "KPI/Storica";
type Case = {
  id: number; cliente: string; stato: CaseStatus; consulente?: string;
  docs: Record<string, DocStatus>; ente: string; enteInvio?: string;
  fonte: Fonte; tipoPratica: TipoPratica; importo?: string; note?: string;
  history: { date: string; action: string; by: string }[];
};
type Consultant = { name: string };
type User = { id: number; name: string; role: Role; ente?: string; fonte?: string; consulente?: string };

/* -------------------- CONSTANTS -------------------- */
const ENTI = ["Poste Italiane", "Banca Partner", "Mediocredito Centrale", "Invitalia"];
const TIPI_PRATICA: TipoPratica[] = ["Privato", "Impresa", "Startup", "KPI/Storica"];
const DEFAULT_CHECKLIST: Record<TipoPratica, string[]> = {
  Privato: ["Documento Identità", "Codice Fiscale", "Busta Paga", "ISEE"],
  Impresa: ["Documento Identità Legale Rapp.", "Visura Camerale", "Bilancio", "Estratto Conto Aziendale"],
  Startup: ["Documento Identità Founder", "Business Plan", "Pitch Deck", "Statuto Società"],
  "KPI/Storica": ["Documento Identità", "Visura Camerale", "Bilancio Ultimi 3 Anni", "DURC", "Estratto Conto"],
};
const STATUS_LABELS: Record<CaseStatus, string> = {
  nuova: "Nuova", in_lavorazione: "In Lavorazione", completata: "Completata", pre_invio: "Pre-Invio", inviata: "Inviata",
};
const STATUS_BADGE: Record<CaseStatus, string> = {
  nuova: "bg-violet-400/15 text-violet-700/80 border-violet-300/30",
  in_lavorazione: "bg-blue-400/15 text-blue-700/80 border-blue-300/30",
  completata: "bg-emerald-400/15 text-emerald-700/80 border-emerald-300/30",
  pre_invio: "bg-orange-400/15 text-orange-700/80 border-orange-300/30",
  inviata: "bg-purple-400/15 text-purple-700/80 border-purple-300/30",
};

/* -------------------- MOCK -------------------- */
function makeEmptyDocs(tipo: TipoPratica): Record<string, DocStatus> {
  const o: Record<string, DocStatus> = {};
  DEFAULT_CHECKLIST[tipo].forEach((d) => { o[d] = { required: true, uploaded: false, approved: false }; });
  return o;
}

const MOCK_CONSULTANTS: Consultant[] = [{ name: "Paolo" }, { name: "Sara" }, { name: "Marco" }];
const MOCK_USERS: User[] = [
  { id: 1, name: "Admin Centrale", role: "admin" },
  { id: 2, name: "Paolo", role: "consulente", consulente: "Paolo" },
  { id: 3, name: "Sara", role: "consulente", consulente: "Sara" },
  { id: 4, name: "CAF Roma Centro", role: "partner", fonte: "CAF Roma Centro" },
  { id: 5, name: "Rete Broker Lazio", role: "partner", fonte: "Rete Broker Lazio" },
  { id: 6, name: "Cliente Demo", role: "cliente" },
  { id: 7, name: "HUB Finanziaria", role: "hub_fin" },
  { id: 8, name: "Poste Italiane", role: "hub_ente", ente: "Poste Italiane" },
  { id: 9, name: "Banca Partner", role: "hub_ente", ente: "Banca Partner" },
];

const INIT_CASES: Case[] = [
  {
    id: 1, cliente: "Mario Rossi", ente: "Poste Italiane", tipoPratica: "Privato",
    fonte: { tipo: "partner", nome: "CAF Roma Centro" }, stato: STATUS.LAVORAZIONE, consulente: "Paolo",
    importo: "25.000€", docs: {
      "Documento Identità": { required: true, uploaded: true, approved: false, fileName: "carta-id.pdf" },
      "Codice Fiscale": { required: true, uploaded: false, approved: false },
      "Busta Paga": { required: true, uploaded: true, approved: true, fileName: "busta-paga.pdf" },
      ISEE: { required: true, uploaded: false, approved: false },
    },
    history: [
      { date: new Date(Date.now() - 86400000 * 3).toISOString(), action: "Pratica segnalata", by: "CAF Roma Centro" },
      { date: new Date(Date.now() - 86400000 * 2).toISOString(), action: "Assegnata a Paolo", by: "Admin" },
    ],
  },
  {
    id: 2, cliente: "Gianni Verdi", ente: "Banca Partner", tipoPratica: "Impresa",
    fonte: { tipo: "consulente", nome: "Sara" }, stato: STATUS.COMPLETATA, consulente: "Sara",
    importo: "120.000€", docs: {
      "Documento Identità Legale Rapp.": { required: true, uploaded: true, approved: true, fileName: "id.pdf" },
      "Visura Camerale": { required: true, uploaded: true, approved: true, fileName: "visura.pdf" },
      Bilancio: { required: true, uploaded: true, approved: true, fileName: "bilancio.pdf" },
      "Estratto Conto Aziendale": { required: true, uploaded: true, approved: true, fileName: "ec.pdf" },
    },
    history: [
      { date: new Date(Date.now() - 86400000 * 7).toISOString(), action: "Pratica segnalata", by: "Sara" },
      { date: new Date(Date.now() - 86400000 * 5).toISOString(), action: "Assegnata a Sara", by: "Admin" },
      { date: new Date(Date.now() - 86400000 * 1).toISOString(), action: "Documenti approvati", by: "Sara" },
    ],
  },
];

/* -------------------- PERSISTENCE -------------------- */
const LS_KEY = "opera_v4_data";
function loadState() { try { const r = localStorage.getItem(LS_KEY); return r ? JSON.parse(r) : null; } catch { return null; } }
function saveState(cases: Case[], nextId: number) { localStorage.setItem(LS_KEY, JSON.stringify({ cases, nextId })); }

/* -------------------- HELPERS -------------------- */
function allReqApproved(c: Case) { return Object.values(c.docs).every((s) => !s.required || (s.uploaded && s.approved)); }
function countOpen(n: string, cs: Case[]) { return cs.filter((c) => c.consulente === n && [STATUS.NUOVA, STATUS.LAVORAZIONE].includes(c.stato as any)).length; }
function addH(cs: Case[], id: number, a: string, by: string) { return cs.map((c) => c.id !== id ? c : { ...c, history: [...c.history, { date: new Date().toISOString(), action: a, by }] }); }
function docProg(c: Case) { const e = Object.values(c.docs); const req = e.filter((s) => s.required).length; const ap = e.filter((s) => s.required && s.approved).length; return { req, ap, pct: req === 0 ? 0 : Math.round((ap / req) * 100) }; }

/* ================================================================
   SHARED COMPONENTS
================================================================ */
function Navbar({ title, onBack }: { title?: string; onBack?: () => void }) {
  return (
    <nav className="opera-nav">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between w-full">
        <div className="flex items-center gap-3">
          {onBack && <button onClick={onBack} className="opera-btn-sm mr-2 flex items-center gap-1.5">{I.arrowLeft}<span className="hidden sm:inline">Indietro</span></button>}
          <div className="opera-icon !w-9 !h-9 !rounded-xl !text-sm !font-black opera-subtle">O</div>
          <span className="text-lg font-bold tracking-tight opera-text">OPER<span className="opacity-30">.</span>ìA</span>
          {title && <><span className="opacity-20 mx-1">/</span><span className="text-sm font-medium opera-subtle">{title}</span></>}
        </div>
        {onBack && <button onClick={onBack} className="text-sm font-medium opera-subtle hover:opacity-80 transition-opacity px-4 py-2 rounded-full">Esci</button>}
      </div>
    </nav>
  );
}

function Page({ children, title, onBack }: { children: React.ReactNode; title?: string; onBack?: () => void }) {
  return <div className="opera-bg min-h-screen"><Navbar title={title} onBack={onBack} /><div className="max-w-7xl mx-auto px-6 py-10">{children}</div></div>;
}

function Badge({ status }: { status: CaseStatus }) {
  return <span className={`opera-badge text-xs font-bold border ${STATUS_BADGE[status]}`}>{STATUS_LABELS[status]}</span>;
}

function KpiCard({ label, value, icon }: { label: string; value: number | string; icon: JSX.Element }) {
  return <div className="glass-card flex items-center gap-4 animate-fade-up"><div className="opera-icon">{icon}</div><div><p className="text-sm opera-subtle font-medium">{label}</p><p className="text-2xl font-bold opera-text">{value}</p></div></div>;
}

function PBar({ pct }: { pct: number }) {
  return <div className="opera-progress"><div className="opera-progress-fill" style={{ width: `${pct}%`, background: pct === 100 ? "linear-gradient(90deg, rgba(52,211,153,0.7), rgba(16,185,129,0.7))" : "linear-gradient(90deg, rgba(148,163,184,0.5), rgba(100,116,139,0.6))" }} /></div>;
}

function Sec({ children }: { children: React.ReactNode }) { return <h3 className="text-xl font-bold opera-text mb-4 tracking-tight">{children}</h3>; }
function Empty({ msg, icon }: { msg: string; icon?: JSX.Element }) { return <div className="glass-card text-center py-16"><div className="flex justify-center mb-4 opacity-30">{icon || I.inbox}</div><p className="opera-subtle font-medium">{msg}</p></div>; }

function Hist({ history }: { history: Case["history"] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-4">
      <button onClick={() => setOpen(!open)} className="text-xs font-semibold opera-subtle hover:opacity-80 transition-opacity flex items-center gap-1">
        <span>{open ? "▾" : "▸"}</span> Storico ({history.length})
      </button>
      {open && <div className="mt-3 pl-3 border-l-2 border-white/30 space-y-2">{history.map((h, i) => (
        <div key={i} className="text-xs opera-subtle"><span className="font-semibold opera-text">{h.action}</span><span className="mx-1 opacity-40">·</span>{h.by}<span className="mx-1 opacity-40">·</span>{new Date(h.date).toLocaleDateString("it-IT", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</div>
      ))}</div>}
    </div>
  );
}

function CaseCard({ c, children }: { c: Case; children?: React.ReactNode }) {
  const p = docProg(c);
  return (
    <div className="glass-card animate-fade-up">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
        <div>
          <p className="font-bold opera-text"><span className="opera-subtle font-normal">#{c.id}</span> {c.cliente}</p>
          <p className="text-xs opera-subtle mt-0.5">{c.tipoPratica} {c.importo && `· ${c.importo}`} · Ente: {c.ente}</p>
          {c.consulente && <p className="text-xs opera-subtle">Consulente: {c.consulente}</p>}
          {c.fonte && <p className="text-xs opera-subtle">Fonte: {c.fonte.nome}</p>}
        </div>
        <Badge status={c.stato} />
      </div>
      {p.req > 0 && <div className="flex items-center gap-3 my-3"><div className="flex-1"><PBar pct={p.pct} /></div><span className="text-xs font-semibold opera-subtle whitespace-nowrap">{p.ap}/{p.req}</span></div>}
      {children}
      <Hist history={c.history} />
    </div>
  );
}

/* ================================================================
   APP
================================================================ */
export default function App() {
  const saved = loadState();
  const [user, setUser] = useState<User | null>(null);
  const [cases, setCases] = useState<Case[]>(saved?.cases || INIT_CASES);
  const [nextId, setNextId] = useState<number>(saved?.nextId || 100);
  const [cons] = useState(MOCK_CONSULTANTS);
  const [expCase, setExpCase] = useState<number | null>(null);
  const [showNewCase, setShowNewCase] = useState(false);
  const [activeClientCase, setActiveClientCase] = useState<number>(1);
  const [newDocName, setNewDocName] = useState("");

  useEffect(() => saveState(cases, nextId), [cases, nextId]);
  const goBack = () => { setUser(null); setExpCase(null); setShowNewCase(false); };

  /* ---- ACTIONS ---- */
  function createCase(data: { cliente: string; tipoPratica: TipoPratica; ente: string; importo: string; note: string; fonte: Fonte }) {
    const nc: Case = { id: nextId, cliente: data.cliente, ente: data.ente, tipoPratica: data.tipoPratica, fonte: data.fonte, stato: STATUS.NUOVA, importo: data.importo || undefined, note: data.note || undefined, docs: makeEmptyDocs(data.tipoPratica), history: [{ date: new Date().toISOString(), action: "Pratica segnalata", by: data.fonte.nome }] };
    setCases((p) => [...p, nc]); setNextId((n) => n + 1); setShowNewCase(false);
  }
  function assignCase(id: number, cn: string) { setCases((p) => addH(p.map((c) => c.id === id ? { ...c, consulente: cn, stato: STATUS.LAVORAZIONE as CaseStatus } : c), id, `Assegnata a ${cn}`, "Admin")); }
  function autoAssign(id: number) { const s = cons.map((c) => ({ name: c.name, o: countOpen(c.name, cases) })).sort((a, b) => a.o - b.o); if (s[0]) assignCase(id, s[0].name); }
  function addDocToCase(cid: number, dn: string) { setCases((p) => p.map((c) => { if (c.id !== cid || c.docs[dn]) return c; return { ...c, docs: { ...c.docs, [dn]: { required: true, uploaded: false, approved: false } } }; })); }
  function toggleRequired(cid: number, d: string) { setCases((p) => p.map((c) => { if (c.id !== cid) return c; const cur = c.docs[d]; if (!cur) return c; const n = !cur.required ? { ...cur, required: true } : { required: false, uploaded: false, approved: false }; const u = { ...c, docs: { ...c.docs, [d]: n } }; if (u.stato === "completata") u.stato = STATUS.LAVORAZIONE; return u; })); }
  function removeDoc(cid: number, d: string) { setCases((p) => p.map((c) => { if (c.id !== cid) return c; const nd = { ...c.docs }; delete nd[d]; return { ...c, docs: nd }; })); }
  function approveDoc(cid: number, d: string) { setCases((p) => { let u = p.map((c) => { if (c.id !== cid) return c; const s = c.docs[d]; if (!s?.required || !s.uploaded) return c; const n = { ...c, docs: { ...c.docs, [d]: { ...s, approved: true } } }; if (allReqApproved(n)) n.stato = "completata" as CaseStatus; return n; }); return addH(u, cid, `Approvato: ${d}`, user?.name || "Consulente"); }); }
  function rejectDoc(cid: number, d: string) { setCases((p) => p.map((c) => { if (c.id !== cid) return c; const s = c.docs[d]; if (!s?.required) return c; return { ...c, stato: STATUS.LAVORAZIONE as CaseStatus, docs: { ...c.docs, [d]: { ...s, uploaded: false, approved: false, fileName: undefined } } }; })); }
  function uploadDoc(cid: number, d: string, fn: string) { setCases((p) => addH(p.map((c) => { if (c.id !== cid) return c; const s = c.docs[d]; if (!s?.required) return c; return { ...c, stato: STATUS.LAVORAZIONE as CaseStatus, docs: { ...c.docs, [d]: { ...s, uploaded: true, approved: false, fileName: fn } } }; }), cid, `Caricato: ${d}`, user?.name || "Cliente")); }
  function sendToPreInvio(id: number, ente: string) { setCases((p) => addH(p.map((c) => c.id === id ? { ...c, stato: STATUS.PRE_INVIO as CaseStatus, enteInvio: ente } : c), id, `Pre-invio verso ${ente}`, "HUB Finanziaria")); }
  function sendToEnte(id: number) { setCases((p) => addH(p.map((c) => c.id === id ? { ...c, stato: STATUS.INVIATA as CaseStatus } : c), id, "Inviata all'ente erogatore", user?.name || "HUB Ente")); }

  /* ---- NEW CASE MODAL ---- */
  function NewCaseModal({ fonte, onClose }: { fonte: Fonte; onClose: () => void }) {
    const [cliente, setCliente] = useState(""); const [tipo, setTipo] = useState<TipoPratica>("Privato");
    const [ente, setEnte] = useState(ENTI[0]); const [importo, setImporto] = useState(""); const [note, setNote] = useState("");
    return (
      <div className="opera-modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <div className="opera-modal">
          <h2 className="text-xl font-bold opera-text mb-6">Nuova Pratica</h2>
          <div className="space-y-4">
            <div><label className="block text-xs font-medium opera-subtle mb-1">Nome Cliente *</label><input className="input-glass" value={cliente} onChange={(e) => setCliente(e.target.value)} placeholder="Mario Rossi" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="block text-xs font-medium opera-subtle mb-1">Tipo Pratica</label><select className="input-glass" value={tipo} onChange={(e) => setTipo(e.target.value as TipoPratica)}>{TIPI_PRATICA.map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
              <div><label className="block text-xs font-medium opera-subtle mb-1">Ente Destinatario</label><select className="input-glass" value={ente} onChange={(e) => setEnte(e.target.value)}>{ENTI.map((e) => <option key={e} value={e}>{e}</option>)}</select></div>
            </div>
            <div><label className="block text-xs font-medium opera-subtle mb-1">Importo richiesto</label><input className="input-glass" value={importo} onChange={(e) => setImporto(e.target.value)} placeholder="25.000€" /></div>
            <div><label className="block text-xs font-medium opera-subtle mb-1">Note</label><textarea className="input-glass !rounded-2xl !min-h-[70px] resize-y" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note aggiuntive..." /></div>
            <div className="glass-card-flat"><p className="text-xs font-semibold opera-subtle mb-2">Checklist auto per "{tipo}":</p><div className="flex flex-wrap gap-1.5">{DEFAULT_CHECKLIST[tipo].map((d) => (<span key={d} className="text-[11px] px-2.5 py-1 rounded-lg bg-white/30 opera-subtle font-medium flex items-center gap-1"><DocIcon name={d} />{d}</span>))}</div></div>
          </div>
          <div className="flex gap-3 mt-6">
            <button className="opera-btn flex-1 flex items-center justify-center gap-2" onClick={() => { if (!cliente.trim()) return; createCase({ cliente, tipoPratica: tipo, ente, importo, note, fonte }); }}>{I.check} Crea Pratica</button>
            <button className="opera-btn-sm !bg-transparent !shadow-none opera-subtle" onClick={onClose}>Annulla</button>
          </div>
        </div>
      </div>
    );
  }

  /* ================================================================ LOGIN ================================================================ */
  if (!user) {
    const roleLabels: Record<Role, string> = { admin: "Admin", consulente: "Consulente", cliente: "Cliente", partner: "Partner", hub_fin: "HUB Finanziaria", hub_ente: "HUB Ente" };
    return (
      <div className="opera-bg min-h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-md animate-fade-up">
          <div className="text-center mb-10">
            <div className="inline-block animate-float"><div className="opera-icon-lg mx-auto mb-5"><span className="font-black opera-subtle text-2xl">O</span></div></div>
            <h1 className="text-4xl font-extrabold tracking-tighter opera-title">OPER<span className="opacity-30">.</span>ìA</h1>
            <p className="text-sm opera-ghost mt-2 font-medium">Gestionale Pratiche Finanziarie</p>
          </div>
          <div className="glass-card">
            <h2 className="text-lg font-bold opera-text mb-6">Accesso Demo</h2>
            <div className="space-y-2 animate-stagger">
              {MOCK_USERS.map((u) => (
                <button key={u.id} onClick={() => setUser(u)} className="w-full flex items-center gap-4 p-3.5 rounded-2xl transition-all duration-300 group hover:bg-white/30 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_4px_16px_rgba(0,0,0,0.04)]">
                  <div className="opera-icon !w-11 !h-11 !rounded-xl group-hover:scale-105 transition-transform">{ROLE_ICON[u.role] || I.building}</div>
                  <div className="text-left flex-1"><p className="font-semibold text-sm opera-text">{u.name}</p><p className="text-[11px] opera-ghost uppercase tracking-widest">{roleLabels[u.role]}</p></div>
                  <span className="opera-ghost">{I.arrowRight}</span>
                </button>
              ))}
            </div>
            <div className="border-t border-white/20 mt-6 pt-5">
              <button className="w-full py-2.5 rounded-2xl text-sm font-semibold bg-red-400/10 text-red-500/70 border border-red-300/20 hover:bg-red-400/20 transition-all" onClick={() => { localStorage.removeItem(LS_KEY); window.location.reload(); }}>Reset Demo</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ================================================================ PARTNER ================================================================ */
  if (user.role === "partner") {
    const my = cases.filter((c) => c.fonte.nome === user.fonte);
    const fonte: Fonte = { tipo: "partner", nome: user.fonte || user.name };
    return (
      <Page title={`Partner — ${user.name}`} onBack={goBack}>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="grid grid-cols-3 gap-4 flex-1 min-w-[300px]">
            <KpiCard label="Segnalate" value={my.length} icon={I.clipboard} />
            <KpiCard label="In Corso" value={my.filter((c) => [STATUS.NUOVA, STATUS.LAVORAZIONE].includes(c.stato as any)).length} icon={I.clock} />
            <KpiCard label="Concluse" value={my.filter((c) => [STATUS.COMPLETATA, STATUS.PRE_INVIO, STATUS.INVIATA].includes(c.stato as any)).length} icon={I.checkCircle} />
          </div>
          <button className="opera-btn text-sm flex items-center gap-2" onClick={() => setShowNewCase(true)}>{I.plus} Nuova Pratica</button>
        </div>
        <Sec>Storico Pratiche Segnalate</Sec>
        {my.length === 0 ? <Empty msg="Nessuna pratica segnalata." /> : <div className="space-y-4 animate-stagger">{my.map((c) => <CaseCard key={c.id} c={c} />)}</div>}
        {showNewCase && <NewCaseModal fonte={fonte} onClose={() => setShowNewCase(false)} />}
      </Page>
    );
  }

  /* ================================================================ ADMIN ================================================================ */
  if (user.role === "admin") {
    const nuove = cases.filter((c) => c.stato === STATUS.NUOVA);
    const wl = cons.map((c) => ({ name: c.name, open: countOpen(c.name, cases), total: cases.filter((x) => x.consulente === c.name).length }));
    return (
      <Page title="Admin Dashboard" onBack={goBack}>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-10 animate-stagger">
          <KpiCard label="Nuove" value={nuove.length} icon={I.newBadge} />
          <KpiCard label="In Lavorazione" value={cases.filter((c) => c.stato === STATUS.LAVORAZIONE).length} icon={I.clock} />
          <KpiCard label="Completate" value={cases.filter((c) => c.stato === STATUS.COMPLETATA).length} icon={I.checkCircle} />
          <KpiCard label="Pre-Invio" value={cases.filter((c) => c.stato === STATUS.PRE_INVIO).length} icon={I.package} />
          <KpiCard label="Inviate" value={cases.filter((c) => c.stato === STATUS.INVIATA).length} icon={I.send} />
        </div>
        <Sec>Carico Consulenti</Sec>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 animate-stagger">
          {wl.map((w) => (<div key={w.name} className="glass-card"><div className="flex items-center gap-3 mb-3"><div className="opera-icon !w-10 !h-10 !rounded-xl !text-sm font-bold">{w.name.charAt(0)}</div><div><p className="font-semibold text-sm opera-text">{w.name}</p><p className="text-xs opera-subtle">{w.open} attive · {w.total} totali</p></div></div><PBar pct={w.open === 0 ? 0 : Math.min((w.open / 5) * 100, 100)} /></div>))}
        </div>
        {nuove.length > 0 && <><Sec>Pratiche da Assegnare ({nuove.length})</Sec><div className="space-y-4 mb-10 animate-stagger">{nuove.map((c) => (<CaseCard key={c.id} c={c}><div className="flex flex-wrap gap-2 mt-3"><button className="opera-btn text-sm flex items-center gap-1.5" onClick={() => autoAssign(c.id)}>{I.zap} Auto-assegna</button>{cons.map((co) => (<button key={co.name} className="opera-btn-sm flex items-center gap-1" onClick={() => assignCase(c.id, co.name)}>{I.arrowRight} {co.name}</button>))}</div></CaseCard>))}</div></>}
        <Sec>Tutte le Pratiche</Sec>
        <div className="space-y-4 animate-stagger">{cases.filter((c) => c.stato !== STATUS.NUOVA).map((c) => (<CaseCard key={c.id} c={c}>{!c.consulente && <div className="flex flex-wrap gap-2 mt-3"><button className="opera-btn text-sm flex items-center gap-1.5" onClick={() => autoAssign(c.id)}>{I.zap} Auto-assegna</button></div>}</CaseCard>))}</div>
      </Page>
    );
  }

  /* ================================================================ CONSULENTE ================================================================ */
  if (user.role === "consulente") {
    const my = cases.filter((c) => c.consulente === user.consulente);
    const fonte: Fonte = { tipo: "consulente", nome: user.consulente || user.name };
    return (
      <Page title={`Consulente — ${user.name}`} onBack={goBack}>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="grid grid-cols-3 gap-4 flex-1 min-w-[300px] animate-stagger">
            <KpiCard label="Assegnate" value={my.length} icon={I.clipboard} />
            <KpiCard label="Da completare" value={my.filter((c) => ![STATUS.COMPLETATA, STATUS.PRE_INVIO, STATUS.INVIATA].includes(c.stato as any)).length} icon={I.clock} />
            <KpiCard label="Completate" value={my.filter((c) => [STATUS.COMPLETATA, STATUS.PRE_INVIO, STATUS.INVIATA].includes(c.stato as any)).length} icon={I.checkCircle} />
          </div>
          <button className="opera-btn text-sm flex items-center gap-2" onClick={() => setShowNewCase(true)}>{I.plus} Nuova Pratica</button>
        </div>
        <Sec>Le mie Pratiche</Sec>
        {my.length === 0 ? <Empty msg={`Nessuna pratica assegnata a ${user.name}.`} /> : (
          <div className="space-y-4 animate-stagger">{my.map((c) => { const exp = expCase === c.id; const dk = Object.keys(c.docs); return (
            <CaseCard key={c.id} c={c}>
              <button onClick={() => setExpCase(exp ? null : c.id)} className="text-sm font-semibold opera-subtle hover:opacity-80 transition-opacity flex items-center gap-1 mt-2"><span>{exp ? "▾" : "▸"}</span> Checklist Documenti ({dk.length})</button>
              {exp && <div className="mt-4 space-y-2">
                {dk.map((d) => { const s = c.docs[d]; const stL = !s.required ? "Non richiesto" : s.approved ? "Approvato" : s.uploaded ? "Caricato" : "Mancante"; const stC = !s.required ? "bg-slate-200/30 text-slate-500/60" : s.approved ? "bg-emerald-400/15 text-emerald-700/80" : s.uploaded ? "bg-amber-400/15 text-amber-700/80" : "bg-red-400/15 text-red-500/80"; return (
                  <div key={d} className="glass-card-flat flex flex-wrap items-center gap-3">
                    <DocIcon name={d} />
                    <div className="flex-1 min-w-[120px]"><p className="text-sm font-semibold opera-text">{d}</p>{s.fileName && <p className="text-xs opera-ghost">{s.fileName}</p>}</div>
                    <label className="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={s.required} onChange={() => toggleRequired(c.id, d)} className="w-4 h-4 rounded" /><span className="text-xs opera-subtle">Richiesto</span></label>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${stC}`}>{stL}</span>
                    {s.required && s.uploaded && !s.approved && <div className="flex gap-2"><button onClick={() => approveDoc(c.id, d)} className="opera-btn-sm !bg-emerald-400/10 !text-emerald-700/80 !border-emerald-300/20 !shadow-none flex items-center gap-1">{I.check}</button><button onClick={() => rejectDoc(c.id, d)} className="opera-btn-sm !bg-red-400/10 !text-red-500/80 !border-red-300/20 !shadow-none flex items-center gap-1">{I.x}</button></div>}
                    {!s.uploaded && <button onClick={() => removeDoc(c.id, d)} className="opacity-40 hover:opacity-80 transition-opacity" title="Rimuovi">{I.trash}</button>}
                  </div>); })}
                <div className="glass-card-flat flex items-center gap-2"><input className="input-glass !py-2 !text-sm flex-1" placeholder="Aggiungi voce checklist..." value={newDocName} onChange={(e) => setNewDocName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && newDocName.trim()) { addDocToCase(c.id, newDocName.trim()); setNewDocName(""); } }} /><button className="opera-btn-sm flex items-center gap-1" onClick={() => { if (newDocName.trim()) { addDocToCase(c.id, newDocName.trim()); setNewDocName(""); } }}>{I.plus} Aggiungi</button></div>
              </div>}
            </CaseCard>); })}</div>
        )}
        {showNewCase && <NewCaseModal fonte={fonte} onClose={() => setShowNewCase(false)} />}
      </Page>
    );
  }

  /* ================================================================ CLIENTE ================================================================ */
  if (user.role === "cliente") {
    const clientCases = cases.filter((c) => c.stato !== STATUS.NUOVA && c.consulente);
    return (
      <Page title="Area Cliente" onBack={goBack}>
        <div className="glass-card mb-6"><label className="block text-xs font-medium opera-subtle mb-2">Seleziona la tua pratica:</label><select className="input-glass" value={activeClientCase} onChange={(e) => setActiveClientCase(Number(e.target.value))}>{clientCases.map((c) => <option key={c.id} value={c.id}>#{c.id} — {c.cliente} ({c.tipoPratica})</option>)}</select></div>
        {(() => { const c = cases.find((x) => x.id === activeClientCase); if (!c) return <Empty msg="Seleziona una pratica." />;
          const reqDocs = Object.entries(c.docs).filter(([, s]) => s.required); const p = docProg(c);
          return <>
            <div className="glass-card mb-6 animate-fade-up"><div className="flex flex-wrap items-start justify-between gap-3 mb-4"><div><p className="text-xs opera-ghost uppercase tracking-widest font-semibold mb-1">Pratica #{c.id} · {c.tipoPratica}</p><h2 className="text-2xl font-bold opera-text">{c.cliente}</h2></div><Badge status={c.stato} /></div>{p.req > 0 && <div className="flex items-center gap-3"><div className="flex-1"><PBar pct={p.pct} /></div><span className="text-sm font-semibold opera-subtle">{p.ap}/{p.req} approvati</span></div>}</div>
            <Sec>Documenti Richiesti</Sec>
            {reqDocs.length === 0 ? <Empty msg="Il consulente non ha ancora definito i documenti." /> : (
              <div className="space-y-4 animate-stagger">{reqDocs.map(([d, s]) => { const stL = s.approved ? "Approvato" : s.uploaded ? "In attesa" : "Da caricare"; const stC = s.approved ? "bg-emerald-400/15 text-emerald-700/80" : s.uploaded ? "bg-amber-400/15 text-amber-700/80" : "bg-red-400/15 text-red-500/80"; return (
                <div key={d} className="glass-card animate-fade-up">
                  <div className="flex flex-wrap items-center gap-3 mb-4"><div className="opera-icon"><DocIcon name={d} /></div><div className="flex-1"><p className="font-semibold opera-text">{d}</p>{s.fileName && <p className="text-xs opera-ghost mt-0.5">{s.fileName}</p>}</div><span className={`text-xs font-bold px-3 py-1.5 rounded-xl ${stC}`}>{stL}</span></div>
                  {!s.approved && <label className="block cursor-pointer"><div className="opera-upload"><div className="flex justify-center mb-2 opacity-40">{I.upload}</div><p className="text-sm opera-subtle font-medium">{s.uploaded ? "Ricarica" : "Carica documento"}</p><p className="text-xs opera-ghost mt-1">Clicca o trascina</p></div><input type="file" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; uploadDoc(c.id, d, f.name); e.currentTarget.value = ""; }} /></label>}
                </div>); })}</div>)}
          </>;
        })()}
      </Page>
    );
  }

  /* ================================================================ HUB FINANZIARIA (PRE-INVIO) ================================================================ */
  if (user.role === "hub_fin") {
    const completate = cases.filter((c) => c.stato === STATUS.COMPLETATA);
    const preInvio = cases.filter((c) => c.stato === STATUS.PRE_INVIO);
    const inviate = cases.filter((c) => c.stato === STATUS.INVIATA);
    const [selEnte, setSelEnte] = useState<Record<number, string>>({});

    return (
      <Page title="HUB Finanziaria — Pre-Invio" onBack={goBack}>
        <div className="grid grid-cols-3 gap-4 mb-10 animate-stagger">
          <KpiCard label="Pronte" value={completate.length} icon={I.package} />
          <KpiCard label="Pre-Invio" value={preInvio.length} icon={I.send} />
          <KpiCard label="Inviate" value={inviate.length} icon={I.checkCircle} />
        </div>

        {completate.length > 0 && <>
          <Sec>Pratiche Completate — Scegli Ente</Sec>
          <div className="space-y-4 mb-10 animate-stagger">
            {completate.map((c) => (
              <CaseCard key={c.id} c={c}>
                <div className="flex flex-wrap items-center gap-3 mt-3">
                  <select className="input-glass !w-auto !flex-1" value={selEnte[c.id] || c.ente} onChange={(e) => setSelEnte((p) => ({ ...p, [c.id]: e.target.value }))}>
                    {ENTI.map((e) => <option key={e} value={e}>{e}</option>)}
                  </select>
                  <button className="opera-btn text-sm flex items-center gap-1.5" onClick={() => sendToPreInvio(c.id, selEnte[c.id] || c.ente)}>{I.send} Invia a Pre-Invio</button>
                </div>
              </CaseCard>
            ))}
          </div>
        </>}

        {preInvio.length > 0 && <>
          <Sec>In Pre-Invio</Sec>
          <div className="space-y-4 mb-10 animate-stagger">{preInvio.map((c) => <CaseCard key={c.id} c={c}><p className="text-xs opera-subtle mt-2">Destinazione: <b className="opera-text">{c.enteInvio || c.ente}</b></p></CaseCard>)}</div>
        </>}

        {inviate.length > 0 && <>
          <Sec>Inviate agli Enti</Sec>
          <div className="space-y-4 animate-stagger">{inviate.map((c) => <CaseCard key={c.id} c={c}><div className="flex items-center gap-2 text-sm font-semibold text-emerald-600/70 mt-2">{I.checkCircle} Inviata a {c.enteInvio || c.ente}</div></CaseCard>)}</div>
        </>}

        {completate.length === 0 && preInvio.length === 0 && inviate.length === 0 && <Empty msg="Nessuna pratica da gestire." />}
      </Page>
    );
  }

  /* ================================================================ HUB ENTE (Ricezione) ================================================================ */
  if (user.role === "hub_ente") {
    const myCases = cases.filter((c) => (c.stato === STATUS.PRE_INVIO || c.stato === STATUS.INVIATA) && (c.enteInvio === user.ente || c.ente === user.ente));
    const daRicevere = myCases.filter((c) => c.stato === STATUS.PRE_INVIO);
    const ricevute = myCases.filter((c) => c.stato === STATUS.INVIATA);

    return (
      <Page title={`${user.name} — Ricezione Pratiche`} onBack={goBack}>
        <div className="grid grid-cols-2 gap-4 mb-10 animate-stagger">
          <KpiCard label="Da ricevere" value={daRicevere.length} icon={I.inbox} />
          <KpiCard label="Ricevute" value={ricevute.length} icon={I.checkCircle} />
        </div>

        {daRicevere.length > 0 && <>
          <Sec>Pratiche in Arrivo</Sec>
          <div className="space-y-4 mb-10 animate-stagger">
            {daRicevere.map((c) => (
              <CaseCard key={c.id} c={c}>
                <button className="opera-btn text-sm flex items-center gap-1.5 mt-2" onClick={() => sendToEnte(c.id)}>{I.check} Conferma Ricezione</button>
              </CaseCard>
            ))}
          </div>
        </>}

        {ricevute.length > 0 && <>
          <Sec>Pratiche Ricevute</Sec>
          <div className="space-y-4 animate-stagger">{ricevute.map((c) => <CaseCard key={c.id} c={c}><div className="flex items-center gap-2 text-sm font-semibold text-emerald-600/70 mt-2">{I.checkCircle} Ricevuta e in lavorazione</div></CaseCard>)}</div>
        </>}

        {myCases.length === 0 && <Empty msg="Nessuna pratica per questo ente." />}
      </Page>
    );
  }

  return <Page title="Dashboard" onBack={goBack}><Empty msg="Area in costruzione." /></Page>;
}
