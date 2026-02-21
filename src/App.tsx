import { useState } from "react";

/* ---- TYPES ---- */

type Role = "admin" | "consulente" | "cliente" | "partner" | "hub";

type Case = {
  id: number;
  cliente: string;
  stato: "aperta" | "in_lavorazione" | "completata";
  consulente?: string;
};

/* ---- MOCK DATA ---- */

const MOCK_CASES: Case[] = [
  { id: 1, cliente: "Mario Rossi", stato: "aperta" },
  { id: 2, cliente: "Lucia Bianchi", stato: "in_lavorazione", consulente: "Paolo" },
  { id: 3, cliente: "Gianni Verdi", stato: "completata", consulente: "Sara" },
];

/* ---- COMPONENT ---- */

export default function App() {
  const [role, setRole] = useState<Role | null>(null);
  const [cases] = useState<Case[]>(MOCK_CASES);

  /* ---- LOGIN ---- */

  if (!role) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Accesso Demo</h2>

        <p>Seleziona ruolo:</p>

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

  /* ---- ADMIN DASHBOARD ---- */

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
          <li>Completate: {completate}</li>
        </ul>

        <h4>Elenco Pratiche</h4>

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
          </div>
        ))}

        <br />

        <button onClick={() => setRole(null)}>Logout</button>
      </div>
    );
  }

  /* ---- OTHER ROLES PLACEHOLDER ---- */

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard {role.toUpperCase()}</h2>

      <p>Area in costruzione</p>

      <button onClick={() => setRole(null)}>Logout</button>
    </div>
  );
}
