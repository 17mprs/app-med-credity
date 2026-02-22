import { useEffect, useMemo, useState } from "react";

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

type CaseStatus = typeof STATUS[keyof typeof STATUS];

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
  fonte: Fonte; // 👈 AGGIUNTO
  history: {
  date: string;
  action: string;
  by: string;
}[];
};

type HubRole = "master" | "admin" | "operator";

type HubUser = {
  role: HubRole;
  ente: string;
};

type Consultant = {
  name: string;
};

/* -------------------- MOCK DATA -------------------- */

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

/* -------------------- USERS (FAKE LOGIN) -------------------- */

type User = {
  id: number;
  name: string;
  role: Role;
  ente?: string;
  fonte?: string;
  consulente?: string;
};

const MOCK_USERS: User[] = [
  {
    id: 1,
    name: "Admin Centrale",
    role: "admin",
  },
  {
    id: 2,
    name: "Paolo",
    role: "consulente",
    consulente: "Paolo",
  },
  {
    id: 3,
    name: "Sara",
    role: "consulente",
    consulente: "Sara",
  },
  {
    id: 4,
    name: "CAF Roma Centro",
    role: "partner",
    fonte: "CAF Roma Centro",
  },
  {
    id: 5,
    name: "Rete Broker Lazio",
    role: "partner",
    fonte: "Rete Broker Lazio",
  },
  {
    id: 6,
    name: "HUB Poste",
    role: "hub",
    ente: "Poste Italiane (demo)",
  },
  {
    id: 7,
    name: "HUB Banca",
    role: "hub",
    ente: "Banca Partner (demo)",
  },
];

const MOCK_CASES: Case[] = [
{
  id: 1,
  cliente: "Mario Rossi",
  ente: "Poste Italiane (demo)",
  fonte: {
    tipo: "partner",
    nome: "CAF Roma Centro",
  },
  stato: "aperta",
  docs: defaultDocs(),
  history: [
    {
      date: new Date().toISOString(),
      action: "Pratica creata",
      by: "Sistema",
    },
  ],
},
  {
    id: 2,
    cliente: "Lucia Bianchi",
    ente: "Poste Italiane (demo)",   // 👈 AGGIUNGI
    fonte: {
  tipo: "consulente",
  nome: "Paolo",
},
    stato: STATUS.LAVORAZIONE,
    consulente: "Paolo",
    docs: {
      ...defaultDocs(),
      "Documento Identità": { required: true, uploaded: true, approved: false, fileName: "carta-id.pdf" },
      "Codice Fiscale": { required: true, uploaded: false, approved: false },
      "Busta Paga": { required: true, uploaded: true, approved: true, fileName: "busta-paga-gen.pdf" },
      "ISEE": { required: false, uploaded: false, approved: false },
      "Estratto Conto": { required: false, uploaded: false, approved: false },
      "Contratto Lavoro": { required: false, uploaded: false, approved: false },
    },
    history: [
  {
    date: new Date().toISOString(),
    action: "Pratica creata",
    by: "Sistema",
  },
],
  },
   {
  id: 3,
  cliente: "Gianni Verdi",
  ente: "Banca Partner (demo)",
  fonte: {
  tipo: "struttura",
  nome: "Rete Broker Lazio",
},
  stato: STATUS.COMPLETATA,
  consulente: "Sara",
  docs: {
    ...defaultDocs(),
    "Documento Identità": { required: true, uploaded: true, approved: true, fileName: "id.pdf" },
    "Codice Fiscale": { required: true, uploaded: true, approved: true, fileName: "cf.pdf" },
    "Busta Paga": { required: true, uploaded: true, approved: true, fileName: "bp.pdf" },
    "ISEE": { required: false, uploaded: false, approved: false },
    "Estratto Conto": { required: false, uploaded: false, approved: false },
    "Contratto Lavoro": { required: false, uploaded: false, approved: false },
  },
history: [
      {
        date: new Date().toISOString(),
        action: "Pratica creata",
        by: "Rete Broker Lazio",
      },
      {
        date: new Date().toISOString(),
        action: "Documenti approvati",
        by: "Sara",
      },
      {
        date: new Date().toISOString(),
        action: "Pratica completata",
        by: "Sistema",
      },
    ],
  },
];

const LS_KEYS = {
  cases: "demo_cases_v1",
  consultants: "demo_consultants_v1",
  activeConsultant: "demo_activeConsultant_v1",
  activeClientCaseId: "demo_activeClientCaseId_v1",
};

function loadJSON<T>(key: string, fallback: T): T {
  try {
    if (typeof window === "undefined") return fallback;
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key: string, value: any) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

/* -------------------- HELPERS -------------------- */

function allRequiredApproved(c: Case): boolean {
  return DOC_TYPES.every((t) => {
    const s = c.docs[t];
    if (!s.required) return true;
    return s.uploaded && s.approved;
  });
}

function countOpenCasesFor(name: string, cases: Case[]) {
  return cases.filter(
    (c) =>
      c.consulente === name &&
      (c.stato === STATUS.APERTA || c.stato === STATUS.LAVORAZIONE)
  ).length;
}

function addHistory(
  cases: Case[],
  caseId: number,
  action: string,
  by: string
) {
  return cases.map((c) => {
    if (c.id !== caseId) return c;

    return {
      ...c,
      history: [
        ...c.history,
        {
          date: new Date().toISOString(),
          action,
          by,
        },
      ],
    };
  });
}

/* -------------------- APP -------------------- */

export default function App() {
 const [user, setUser] = useState<User | null>(null);
  
  const [hubUser] = useState<HubUser>({
  role: "master", // prova: "admin" o "operator"
  ente: "Poste Italiane (demo)",
});

  // Per DEMO: scegliamo un consulente “attivo” (poi diventerà login vero)
const [activeConsultant, setActiveConsultant] = useState<string>(() =>
  loadJSON(LS_KEYS.activeConsultant, "Paolo")
);

const [activeClientCaseId, setActiveClientCaseId] = useState<number>(() =>
  loadJSON(LS_KEYS.activeClientCaseId, 2)
);

const [cases, setCases] = useState<Case[]>(() => {
  const loaded = loadJSON(LS_KEYS.cases, MOCK_CASES);

  return loaded.map((c: any) => ({
    ...c,
    ente: c.ente || ENTI[0],
    fonte: c.fonte || {
      tipo: "partner",
      nome: "Non assegnata",
    },
  }));
}); 
  
const [consultants] = useState<Consultant[]>(() =>
  loadJSON(LS_KEYS.consultants, MOCK_CONSULTANTS)
);

useEffect(() => saveJSON(LS_KEYS.cases, cases), [cases]);
useEffect(() => saveJSON(LS_KEYS.activeConsultant, activeConsultant), [activeConsultant]);
useEffect(() => saveJSON(LS_KEYS.activeClientCaseId, activeClientCaseId), [activeClientCaseId]);
useEffect(() => saveJSON(LS_KEYS.consultants, consultants), [consultants]);

const completedForHub = useMemo(() => {
  if (hubUser.role === "master") {
    return cases.filter((c) => c.stato === STATUS.COMPLETATA);
  }

  return cases.filter(
    (c) =>
      c.stato === STATUS.COMPLETATA &&
      c.ente === hubUser.ente
  );

}, [cases, hubUser]);

  /* ----------- ADMIN: AUTO ASSIGN ----------- */

function autoAssign(caseId: number) {
  const openSorted = consultants
    .map((c) => ({
      name: c.name,
      openCases: countOpenCasesFor(c.name, cases),
    }))
    .sort((a, b) => a.openCases - b.openCases);

  const chosen = openSorted[0];
  if (!chosen) return;

  setCases((prev) => {
    let updated = prev.map((c) =>
      c.id === caseId
        ? { ...c, consulente: chosen.name, stato: STATUS.LAVORAZIONE }
        : c
    );

    return addHistory(
      updated,
      caseId,
      `Assegnata a ${chosen.name}`,
      "Admin"
    );
  });
}

  /* ----------- CONSULENTE: CHECKLIST ----------- */

  function toggleRequired(caseId: number, doc: DocType) {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;
        const current = c.docs[doc];
        const nextRequired = !current.required;

        // Se tolgo required, resetto approvazione (scelta demo)
        const next: DocStatus = nextRequired
          ? { ...current, required: true }
          : { required: false, uploaded: false, approved: false };

        const updated: Case = {
          ...c,
          docs: { ...c.docs, [doc]: next },
        };

        // se cambia la checklist, la pratica non può essere completata automaticamente
        if (updated.stato === "completata") updated.stato = STATUS.LAVORAZIONE;
        return updated;
      })
    );
  }

 function approveDoc(caseId: number, doc: DocType) {
  setCases((prev) => {
    let updated = prev.map((c) => {
      if (c.id !== caseId) return c;

      const s = c.docs[doc];
      if (!s.required || !s.uploaded) return c;

      const next: Case = {
        ...c,
        docs: {
          ...c.docs,
          [doc]: { ...s, approved: true },
        },
      };

      if (allRequiredApproved(next)) {
        next.stato = "completata";
      }

      return next;
    });

    return addHistory(
      updated,
      caseId,
      `Documento approvato: ${doc}`,
      activeConsultant
    );
  });
}

  function rejectDoc(caseId: number, doc: DocType) {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;
        const s = c.docs[doc];
        if (!s.required) return c;
        // reject = uploaded true ma approved false, e rimuovo fileName (demo)
        return {
          ...c,
          stato: STATUS.LAVORAZIONE,
          docs: {
            ...c.docs,
            [doc]: { ...s, uploaded: false, approved: false, fileName: undefined },
          },
        };
      })
    );
  }

  /* ----------- CLIENTE: UPLOAD DEMO ----------- */

function uploadDoc(caseId: number, doc: DocType, fileName: string) {
  setCases((prev) => {
    let updated = prev.map((c) => {
      if (c.id !== caseId) return c;

      const s = c.docs[doc];
      if (!s.required) return c;

      return {
        ...c,
        stato: STATUS.LAVORAZIONE,
        docs: {
          ...c.docs,
          [doc]: { ...s, uploaded: true, approved: false, fileName },
        },
      };
    });

    return addHistory(
      updated,
      caseId,
      `Documento caricato: ${doc}`,
      "Cliente"
    );
  });
}

  function sendToHub(caseId: number) {
  setCases((prev) => {
    let updated = prev.map((c) =>
      c.id === caseId
        ? { ...c, stato: STATUS.INVIATA }
        : c
    );

    return addHistory(
      updated,
      caseId,
      "Inviata all’ente",
      "HUB"
    );
  });
}
  
  
  /* -------------------- LOGIN -------------------- */

  if (!user) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Accesso Demo</h2>

        <h3>Seleziona Utente</h3>

{MOCK_USERS.map((u) => (
  <div key={u.id} style={{ marginBottom: 10 }}>
    <button
      style={{ width: "100%", padding: 8 }}
      onClick={() => setUser(u)}
    >
      {u.name} — {u.role.toUpperCase()}
    </button>
  </div>
))}

        <hr style={{ margin: "20px 0", opacity: 0.2 }} />

        <p style={{ opacity: 0.8 }}>
          (Demo) Se entri come <b>CONSULENTE</b> o <b>CLIENTE</b> puoi cambiare
          profilo qui:
        </p>

        <div style={{ marginBottom: 10 }}>
          <label>Consulente attivo: </label>
          <select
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
          <label>Cliente (ID pratica): </label>
          <select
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
        <button
  onClick={() => {
    Object.values(LS_KEYS).forEach((k) => localStorage.removeItem(k));
    window.location.reload();
  }}
>
  Reset Demo
</button>
      </div>
    );
  }

  /* -------------------- ADMIN -------------------- */

  if (user?.role === "admin") {
    const aperte = cases.filter((c) => c.stato === "aperta").length;
const lavorazione = cases.filter((c) => c.stato === STATUS.LAVORAZIONE).length;
    const completate = cases.filter((c) => c.stato === STATUS.COMPLETATA).length;

    return (
      <div style={{ padding: 20 }}>
        <h2>Dashboard ADMIN</h2>

        <h4>KPI</h4>
        <ul>
          <li>Pratiche Aperte: {aperte}</li>
          <li>In Lavorazione: {lavorazione}</li>
          <li>Completate (pronte HUB): {completate}</li>
        </ul>

        <h4>Performance Fonti</h4>

{["consulente", "partner", "struttura"].map((t) => {
  const count = cases.filter(
    (c) => c.fonte.tipo === t
  ).length;

  return (
    <div key={t}>
      {t}: {count} pratiche
    </div>
  );
})}

        <h4>Consulenti</h4>
        {consultants.map((c) => (
          <div key={c.name} style={{ marginBottom: 6 }}>
            {c.name} — Pratiche aperte: {countOpenCasesFor(c.name, cases)}
          </div>
        ))}

        <h4 style={{ marginTop: 20 }}>Pratiche</h4>

        {cases.map((c) => (
          <div
            key={c.id}
            style={{
              border: "1px solid #444",
              padding: 10,
              marginBottom: 10,
            }}
          >
            <b>#{c.id}</b> — {c.cliente}
            <br />
            Stato: {c.stato}{" "}
{c.stato === STATUS.COMPLETATA && (
  <span style={{ marginLeft: 8, padding: "2px 8px", border: "1px solid #666", borderRadius: 999 }}>
    ✅ Pronta HUB
  </span>
)}
            <br />
            Consulente: {c.consulente || "Non assegnato"}
            <br />
            <div>
  Fonte: {c.fonte.nome} ({c.fonte.tipo})
</div>
<details style={{ marginTop: 6 }}>
  <summary>Storico</summary>

  {c.history.map((h, i) => (
    <div key={i} style={{ fontSize: 12, opacity: 0.8 }}>
      {new Date(h.date).toLocaleString()} — {h.action} ({h.by})
    </div>
  ))}
</details>
            {!c.consulente && (
              <button onClick={() => autoAssign(c.id)}>Auto assegna</button>
            )}
            <select
  value={c.ente}
  onChange={(e) =>
    setCases(prev =>
      prev.map(x =>
        x.id === c.id
          ? { ...x, ente: e.target.value }
          : x
      )
    )
  }
>
  {ENTI.map((e) => (
  <option key={e} value={e}>
    {e}
  </option>
))}
</select>
          </div>
        ))}

        <br />
        <button onClick={() => setUser(null)}>Logout</button>
      </div>
    );
  }

  /* -------------------- CONSULENTE -------------------- */

if (user?.role === "consulente") {

const myCases = cases.filter(
  (c) => c.consulente === user.consulente
);

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard CONSULENTE</h2>

      <div style={{ marginBottom: 12 }}>
        <label>Consulente attivo (demo): </label>
        <select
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

      {myCases.length === 0 ? (
        <p>Nessuna pratica assegnata a {activeConsultant}.</p>
      ) : (
        myCases.map((c) => (
          <div
            key={c.id}
            style={{
              border: "1px solid #444",
              padding: 10,
              marginBottom: 14,
            }}
          >
            <b>#{c.id}</b> — {c.cliente}
            <br />
            Stato: {c.stato}
             <br />
            Consulente: {c.consulente}
            <br />
            {(() => {
  const requiredCount = DOC_TYPES.filter((d) => c.docs[d].required).length;
  const approvedCount = DOC_TYPES.filter(
    (d) => c.docs[d].required && c.docs[d].approved
  ).length;

  return (
    <div style={{ marginTop: 6, opacity: 0.9 }}>
      Checklist: <b>{approvedCount}/{requiredCount}</b> approvati
      <div style={{ border: "1px solid #444", height: 10, marginTop: 6, borderRadius: 999, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: requiredCount === 0 ? "0%" : `${Math.round((approvedCount / requiredCount) * 100)}%`,
            background: "#999",
          }}
        />
      </div>
    </div>
  );
})()}

            <details style={{ marginTop: 10 }}>
              <summary>Gestisci checklist documenti</summary>

              <div style={{ marginTop: 10 }}>
                {DOC_TYPES.map((d) => {
                  const s = c.docs[d];
                  return (
                    <div
                      key={d}
                      style={{
                        borderTop: "1px dashed #444",
                        paddingTop: 8,
                        marginTop: 8,
                      }}
                    >
                      <b>{d}</b>
                      <br />

                      <label>
                        <input
                          type="checkbox"
                          checked={s.required}
                          onChange={() => toggleRequired(c.id, d)}
                        />{" "}
                        Richiesto
                      </label>

                      <div style={{ opacity: 0.85, marginTop: 4 }}>
                        Stato:{" "}
                        {!s.required
                          ? "—"
                          : s.approved
                          ? "APPROVATO ✅"
                          : s.uploaded
                          ? "CARICATO (da approvare)"
                          : "MANCANTE"}
                      </div>

                      {s.required && s.uploaded && !s.approved && (
                        <div style={{ marginTop: 6 }}>
                          <button onClick={() => approveDoc(c.id, d)}>
                            Approva
                          </button>{" "}
                          <button onClick={() => rejectDoc(c.id, d)}>
                            Richiedi nuovo upload
                          </button>
                        </div>
                      )}

                      {s.fileName && (
                        <div style={{ marginTop: 4, opacity: 0.8 }}>
                          File: {s.fileName}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </details>
          </div>
        ))
      )}

      <button onClick={() => setUser(null)}>Logout</button>
    </div>
  );
}

    /* -------------------- PARTNERs -------------------- */

  if (user?.role === "partner") {
  const myCases = cases.filter(
    (c) => c.fonte.nome === user.fonte
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard PARTNER</h2>

      <p>Fonte: {user.name}</p>

      {myCases.map((c) => (
        <div key={c.id} style={{ border: "1px solid #444", padding: 10, marginBottom: 10 }}>
          <b>#{c.id}</b> — {c.cliente}
          <br />
          Stato: {c.stato}
        </div>
      ))}

      <button onClick={() => setUser(null)}>Logout</button>
    </div>
  );
}
  
  /* -------------------- CLIENTE -------------------- */

  if (user?.role === "cliente") {
    const c = cases.find((x) => x.id === activeClientCaseId);

    if (!c) {
      return (
        <div style={{ padding: 20 }}>
          <p>Pratica non trovata.</p>
          <button onClick={() => setUser(null)}>Logout</button>
        </div>
      );
    }

    const requiredDocs = DOC_TYPES.filter((d) => c.docs[d].required);

    return (
      <div style={{ padding: 20 }}>
        <h2>Area CLIENTE</h2>
        <p style={{ opacity: 0.8 }}>
          Cliente (demo): <b>#{c.id} — {c.cliente}</b>
        </p>

        <p>
          Stato pratica: <b>{c.stato}</b>
        </p>

        <h4>Documenti richiesti</h4>

        {requiredDocs.length === 0 && (
          <p>Nessun documento richiesto dal consulente (ancora).</p>
        )}

        {requiredDocs.map((d) => {
          const s = c.docs[d];

          return (
            <div
              key={d}
              style={{
                border: "1px solid #444",
                padding: 10,
                marginBottom: 10,
              }}
            >
              <b>{d}</b>
              <br />
              Stato:{" "}
              {s.approved
                ? "APPROVATO ✅"
                : s.uploaded
                ? "CARICATO (in attesa)"
                : "DA CARICARE"}

              {s.fileName && (
                <div style={{ marginTop: 4, opacity: 0.8 }}>
                  File: {s.fileName}
                </div>
              )}

              {!s.approved && (
                <div style={{ marginTop: 8 }}>
                  <input
                    type="file"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      uploadDoc(c.id, d, file.name);
                      // reset input (così puoi ricaricare lo stesso file se serve)
                      e.currentTarget.value = "";
                      alert("Caricato (demo): " + file.name);
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}

        <button onClick={() => setUser(null)}>Logout</button>
      </div>
    );
  }

  /* -------------------- HUB -------------------- */

if (user?.role === "hub") {

  const myCases = cases.filter(
    (c) =>
      c.stato === STATUS.COMPLETATA &&
      c.ente === user.ente
  );
    
    return (
      <div style={{ padding: 20 }}>
        <h2>HUB Centrale</h2>
        <p style={{ opacity: 0.8 }}>
          Qui vedi le pratiche <b>completate</b> e pronte per invio.
        </p>

        {myCases.length === 0 && <p>Nessuna pratica completata.</p>}

        {myCases.map((c) => (
          <div
            key={c.id}
            style={{
              border: "1px solid #444",
              padding: 10,
              marginBottom: 10,
            }}
          >
            <b>#{c.id}</b> — {c.cliente}
            <br />
            Consulente: {c.consulente || "—"}
            <br />
           Stato: {c.stato}

{c.stato === STATUS.INVIATA && (
  <span style={{ marginLeft: 8, color: "green" }}>
    📤 INVIATA
  </span>
)}

<br />
            Azione (demo):  <details style={{ marginTop: 6 }}>
  <summary>Storico</summary>

  {c.history.map((h, i) => (
    <div key={i} style={{ fontSize: 12, opacity: 0.8 }}>
      {new Date(h.date).toLocaleString()} — {h.action} ({h.by})
    </div>
  ))}
</details>
         {c.stato !== "inviata" && (
  <button onClick={() => sendToHub(c.id)}>
    Segna come Inviata
  </button>
)}
          </div>
        ))}
        <button onClick={() => setUser(null)}>Logout</button>
      </div>
    );
  }

  /* Partner placeholder */
  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>
      <p>Area in costruzione</p>
      <button onClick={() => setUser(null)}>Logout</button>
    </div>
  );
}
