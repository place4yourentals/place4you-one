
import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [kunden, setKunden] = useState([]);
  const [kunde, setKunde] = useState({
    firma: "",
    ansprechpartner: "",
    telefon: "",
    email: "",
    adresse: "",
    ustId: "",
    notizen: "",
  });

  function speichern() {
    if (!kunde.firma) {
      alert("Bitte Firmenname eintragen");
      return;
    }

    setKunden([...kunden, kunde]);

    setKunde({
      firma: "",
      ansprechpartner: "",
      telefon: "",
      email: "",
      adresse: "",
      ustId: "",
      notizen: "",
    });
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6", fontFamily: "Arial" }}>
      <header style={{ background: "#111827", color: "white", padding: "25px 40px" }}>
        <h1>Place4You One</h1>
        <p>Willkommen, Karina</p>
      </header>

      <main style={{ padding: "40px" }}>
        {page === "dashboard" && (
          <>
            <h2>Dashboard</h2>

            <div style={grid}>
              <button style={card}>➕ Neuer Auftrag</button>
              <button onClick={() => setPage("kunden")} style={card}>👤 Kunden</button>
              <button style={card}>🏠 Unterkünfte</button>
              <button style={card}>👨 Vermieter</button>
              <button style={card}>📄 Rechnungen</button>
              <button style={card}>📊 Übersicht</button>
            </div>
          </>
        )}

        {page === "kunden" && (
          <>
            <button onClick={() => setPage("dashboard")} style={backBtn}>← Zurück</button>
            <h2>Kundenverwaltung</h2>

            <div style={formBox}>
              <input placeholder="Firma" value={kunde.firma} onChange={(e) => setKunde({ ...kunde, firma: e.target.value })} style={input} />
              <input placeholder="Ansprechpartner" value={kunde.ansprechpartner} onChange={(e) => setKunde({ ...kunde, ansprechpartner: e.target.value })} style={input} />
              <input placeholder="Telefonnummer" value={kunde.telefon} onChange={(e) => setKunde({ ...kunde, telefon: e.target.value })} style={input} />
              <input placeholder="E-Mail" value={kunde.email} onChange={(e) => setKunde({ ...kunde, email: e.target.value })} style={input} />
              <input placeholder="Rechnungsadresse" value={kunde.adresse} onChange={(e) => setKunde({ ...kunde, adresse: e.target.value })} style={input} />
              <input placeholder="USt.-ID" value={kunde.ustId} onChange={(e) => setKunde({ ...kunde, ustId: e.target.value })} style={input} />
              <textarea placeholder="Bemerkungen" value={kunde.notizen} onChange={(e) => setKunde({ ...kunde, notizen: e.target.value })} style={{ ...input, height: "90px" }} />

              <button onClick={speichern} style={saveBtn}>Kunde speichern</button>
            </div>

            <h3 style={{ marginTop: "30px" }}>Gespeicherte Kunden</h3>

            {kunden.length === 0 ? (
              <p>Noch keine Kunden gespeichert.</p>
            ) : (
              kunden.map((k, index) => (
                <div key={index} style={customerCard}>
                  <strong>{k.firma}</strong>
                  <p>{k.ansprechpartner}</p>
                  <p>{k.telefon}</p>
                  <p>{k.email}</p>
                  <p>{k.adresse}</p>
                </div>
              ))
            )}
          </>
        )}
      </main>
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
};

const card = {
  background: "white",
  padding: "30px",
  borderRadius: "14px",
  border: "none",
  boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
  fontSize: "18px",
  cursor: "pointer",
  textAlign: "left",
};

const formBox = {
  background: "white",
  padding: "30px",
  borderRadius: "14px",
  maxWidth: "700px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
};

const input = {
  width: "100%",
  padding: "12px",
  marginTop: "12px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
};

const saveBtn = {
  width: "100%",
  padding: "14px",
  marginTop: "20px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const backBtn = {
  marginBottom: "20px",
  background: "transparent",
  border: "none",
  cursor: "pointer",
  color: "#2563eb",
};

const customerCard = {
  background: "white",
  padding: "20px",
  marginTop: "15px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
};