import { useState } from "react";

type Role = "admin" | "consulente" | "cliente" | "partner" | "hub";

export default function App() {
  const [role, setRole] = useState<Role | null>(null);

  if (!role) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Accesso Demo</h2>

        <p>Seleziona ruolo:</p>

        <button onClick={() => setRole("admin")}>
          Admin
        </button>
        <br /><br />

        <button onClick={() => setRole("consulente")}>
          Consulente
        </button>
        <br /><br />

        <button onClick={() => setRole("cliente")}>
          Cliente
        </button>
        <br /><br />

        <button onClick={() => setRole("partner")}>
          Partner
        </button>
        <br /><br />

        <button onClick={() => setRole("hub")}>
          HUB
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard {role.toUpperCase()}</h2>

      <p>Area riservata demo</p>

      <button onClick={() => setRole(null)}>
        Logout
      </button>
    </div>
  );
}
