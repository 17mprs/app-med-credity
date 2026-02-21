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

type CaseStatus = "aperta" | "in_lavorazione" | "completata";

type Case = {
  id: number;
  cliente: string;
  stato: CaseStatus;
  consulente?: string;
  docs: Record<DocType, DocStatus>;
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

const MOCK_CASES: Case[] = [
  { id: 1, cliente: "Mario Rossi", stato: "aperta", docs: defaultDocs() },
  {
    id: 2,
    cliente: "Lucia Bianchi",
    stato: "in_lavorazione",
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
  },
  {
    id: 3,
    cliente: "Gianni Verdi",
    stato: "completata",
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
      (c.stato === "aperta" || c.stato === "in_lavorazione")
  ).length;
}

/* -------------------- APP -------------------- */

export default function App() {
  const [role, setRole] = useState<Role | null>(null);

  // Per DEMO: scegliamo un consulente “attivo” (poi diventerà login vero)
const [activeConsultant, setActiveConsultant] = useState<string>(() =>
  loadJSON(LS_KEYS.activeConsultant, "Paolo")
);

const [activeClientCaseId, setActiveClientCaseId] = useState<number>(() =>
  loadJSON(LS_KEYS.activeClientCaseId, 2)
);

const [cases, setCases] = useState<Case[]>(() =>
  loadJSON(LS_KEYS.cases, MOCK_CASES)
);

const [consultants] = useState<Consultant[]>(() =>
  loadJSON(LS_KEYS.consultants, MOCK_CONSULTANTS)
);

useEffect(() => saveJSON(LS_KEYS.cases, cases), [cases]);
useEffect(() => saveJSON(LS_KEYS.activeConsultant, activeConsultant), [activeConsultant]);
useEffect(() => saveJSON(LS_KEYS.activeClientCaseId, activeClientCaseId), [activeClientCaseId]);
useEffect(() => saveJSON(LS_KEYS.consultants, consultants), [consultants]);

  const completedForHub = useMemo(
    () => cases.filter((c) => c.stato === "completata"),
    [cases]
  );

  /* ----------- ADMIN: AUTO ASSIGN ----------- */

  function autoAssign(caseId: number) {
    const openSorted = [...consultants]
     const openSorted = consultants
  .map((c) => ({ name: c.name, openCases: countOpenCasesFor(c.name, cases) }))
  .sort((a, b) => a.openCases - b.openCases);
      .sort((a, b) => a.openCases - b.openCases);

    const chosen = openSorted[0];
    if (!chosen) return;

    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? { ...c, consulente: chosen.name, stato: "in_lavorazione" }
          : c
      )
    );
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
        if (updated.stato === "completata") updated.stato = "in_lavorazione";
        return updated;
      })
    );
  }

  function approveDoc(caseId: number, doc: DocType) {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;
        const s = c.docs[doc];
        if (!s.required || !s.uploaded) return c;

        const updated: Case = {
          ...c,
          docs: { ...c.docs, [doc]: { ...s, approved: true } },
        };

        // Se tutto approvato -> completata
        if (allRequiredApproved(updated)) updated.stato = "completata";
        return updated;
      })
    );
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
          stato: "in_lavorazione",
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
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;
        const s = c.docs[doc];
        if (!s.required) return c;

        return {
          ...c,
          stato: "in_lavorazione",
          docs: {
            ...c.docs,
            [doc]: { ...s, uploaded: true, approved: false, fileName },
          },
        };
      })
    );
  }

  /* -------------------- LOGIN -------------------- */

  if (!role) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Accesso Demo</h2>

        {(["admin", "consulente", "cliente", "partner", "hub"] as Role[]).map(
          (r) => (
            <div key={r} style={{ marginBottom: 10 }}>
              <button onClick={() => setRole(r)}>{r.toUpperCase()}</button>
            </div>
          )
        )}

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

  if (role === "admin") {
    const aperte = cases.filter((c) => c.stato === "aperta").length;
    const lavorazione = cases.filter((c) => c.stato === "in_lavorazione").length;
    const completate = cases.filter((c) => c.stato === "completata").length;

    return (
      <div style={{ padding: 20 }}>
        <h2>Dashboard ADMIN</h2>

        <h4>KPI</h4>
        <ul>
          <li>Pratiche Aperte: {aperte}</li>
          <li>In Lavorazione: {lavorazione}</li>
          <li>Completate (pronte HUB): {completate}</li>
        </ul>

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
{c.stato === "completata" && (
  <span style={{ marginLeft: 8, padding: "2px 8px", border: "1px solid #666", borderRadius: 999 }}>
    ✅ Pronta HUB
  </span>
)}
            <br />
            Consulente: {c.consulente || "Non assegnato"}
            <br />

            {!c.consulente && (
              <button onClick={() => autoAssign(c.id)}>Auto assegna</button>
            )}
          </div>
        ))}

        <br />
        <button onClick={() => setRole(null)}>Logout</button>
      </div>
    );
  }

  /* -------------------- CONSULENTE -------------------- */

if (role === "consulente") {
  const myCases = cases.filter(
    (c) =>
      (c.consulente || "").trim().toLowerCase() ===
      activeConsultant.trim().toLowerCase()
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

      <button onClick={() => setRole(null)}>Logout</button>
    </div>
  );
}

  /* -------------------- CLIENTE -------------------- */

  if (role === "cliente") {
    const c = cases.find((x) => x.id === activeClientCaseId);

    if (!c) {
      return (
        <div style={{ padding: 20 }}>
          <p>Pratica non trovata.</p>
          <button onClick={() => setRole(null)}>Logout</button>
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

        <button onClick={() => setRole(null)}>Logout</button>
      </div>
    );
  }

  /* -------------------- HUB -------------------- */

  if (role === "hub") {
    return (
      <div style={{ padding: 20 }}>
        <h2>HUB Centrale</h2>
        <p style={{ opacity: 0.8 }}>
          Qui vedi le pratiche <b>completate</b> e pronte per invio.
        </p>

        {completedForHub.length === 0 && <p>Nessuna pratica completata.</p>}

        {completedForHub.map((c) => (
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
            Stato: {c.stato} ✅
            <br />
            Azione (demo): <button onClick={() => alert("Inviata a banca (demo)")}>Invia a ente</button>
          </div>
        ))}

        <button onClick={() => setRole(null)}>Logout</button>
      </div>
    );
  }

  /* Partner placeholder */
  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard {role.toUpperCase()}</h2>
      <p>Area in costruzione</p>
      <button onClick={() => setRole(null)}>Logout</button>
    </div>
  );
}
