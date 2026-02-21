import { useState } from "react";

/* ---- TYPES ---- */

type Role = "admin" | "consulente" | "cliente" | "partner" | "hub";

type Case = {
  id: number;
  cliente: string;
  stato: "aperta" | "in_lavorazione" | "completata";
  consulente?: string;
};

type Consultant = {
  name: string;
  openCases: number;
};

/* ---- MOCK DATA ---- */

const MOCK_CONSULTANTS: Consultant[] = [
  { name: "Paolo", openCases: 1 },
  { name: "Sara", openCases: 0 },
  { name: "Marco", openCases: 0 },
];

const MOCK_CASES: Case[] = [
  { id: 1, cliente: "Mario Rossi", stato: "aperta" },
  { id: 2, cliente: "Lucia Bianchi", stato: "in_lavorazione", consulente: "Paolo" },
  { id: 3, cliente: "Gianni Verdi", stato: "completata", consulente: "Sara" },
];

/* ---- APP ---- */

export default function App() {
  const [role, setRole] = useState<Role | null>(null);
  const [cases, setCases] = useState<Case[]>(MOCK_CASES);
  const [consultants, setConsultants] =
    useState<Consultant[]>(MOCK_CONSULTANTS);

  /* ---- ASSIGN LOGIC ---- */

  function autoAssign(caseId: number) {
    const available = [...consultants].sort(
      (a, b) => a.openCases - b.openCases
    )[0];

    if (!available) return;

    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? {
              ...c,
              consulente: available.name,
              stato: "in_lavorazione",
            }
          : c
      )
    );

    setConsultants((prev) =>
      prev.map((c) =>
        c.name === available.name
          ? { ...c, openCases: c.openCases + 1 }
          : c
      )
    );
  }

  /* ---- LOGIN ---- */

  if (!role) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Accesso Demo</h2>

        {["admin", "consulente", "cliente", "partner", "hub"].map((r) => (
          <div key={r} style={{ marginBottom: 10 }}>
            <button onClick={() => setRole(r as Role)}>
              {r.toUpperCase()}
            </button>
          </div>
        ))}
      </div>
    );
  }

  /* ---- ADMIN ---- */

  if (role === "admin") {
    return (
      <div style={{ padding: 20 }}>
        <h2>Dashboard ADMIN</h2>

        <h4>Consulenti</h4>

        {consultants.map((c) => (
          <div key={c.name}>
            {c.name} — Pratiche aperte: {c.openCases}
          </div>
        ))}

        <h4>Pratiche</h4>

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
            Stato: {c.stato}
            <br />
            Consulente: {c.consulente || "Non assegnato"}
            <br />

            {!c.consulente && (
              <button onClick={() => autoAssign(c.id)}>
                Auto assegna
              </button>
            )}
          </div>
        ))}

        <br />

        <button onClick={() => setRole(null)}>Logout</button>
      </div>
    );
  }

  /* ---- CONSULENTE ---- */

  if (role === "consulente") {
    return (
      <div style={{ padding: 20 }}>
        <h2>Dashboard CONSULENTE</h2>

        {cases
          .filter((c) => c.consulente)
          .map((c) => (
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
              Stato: {c.stato}
            </div>
          ))}

        <button onClick={() => setRole(null)}>Logout</button>
      </div>
    );
  }

  /* ---- CLIENTE ---- */

  if (role === "cliente") {
    return (
      <div style={{ padding: 20 }}>
        <h2>Area CLIENTE</h2>

        <p>Upload documenti (demo)</p>

        <input type="file" />

        <br /><br />

        <button onClick={() => alert("Documento caricato (demo)")}>
          Carica
        </button>

        <br /><br />

        <button onClick={() => setRole(null)}>Logout</button>
      </div>
    );
  }

  /* ---- HUB ---- */

  if (role === "hub") {
    return (
      <div style={{ padding: 20 }}>
        <h2>HUB Centrale</h2>

        {cases
          .filter((c) => c.stato === "completata")
          .map((c) => (
            <div key={c.id}>
              #{c.id} — {c.cliente} → Pronta per invio banca
            </div>
          ))}

        <button onClick={() => setRole(null)}>Logout</button>
      </div>
    );
  }

  return null;
}

