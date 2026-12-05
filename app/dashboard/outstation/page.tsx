"use client";
import { useState, useEffect } from "react";

const ALL_OUTSTATIONS = ["Kinoo", "Uthiru", "Kagondo"];

export default function OutstationPage() {
  const [user, setUser] = useState<any>(null);
  const [selected, setSelected] = useState("");
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const s = localStorage.getItem("kinoo_user");
    if (s) {
      const u = JSON.parse(s);
      setUser(u);
      const isAdmin = (u.roles || []).some((r: string) => r === "father" || r === "moderator");
      const defaultOutstation = u.outstation || (isAdmin ? "Kinoo" : "");
      setSelected(defaultOutstation);
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!selected || !user) return;
    setLoading(true);
    setError("");
    const uid = user.id || user._id;
    fetch(`/api/dashboard/outstation?userId=${uid}&outstation=${selected}`)
      .then(r => r.json())
      .then(d => {
        if (d.error) setError(d.error);
        else setData(d);
      })
      .catch(() => setError("Failed to load outstation data."))
      .finally(() => setLoading(false));
  }, [selected, user]);

  const isParishAdmin = (user?.roles || []).some((r: string) => r === "father" || r === "moderator");
  const hasOutstation = !!user?.outstation || isParishAdmin;

  if (!hasOutstation) {
    return (
      <div style={{ maxWidth: 600, margin: "0 auto", padding: 40, textAlign: "center" }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>No Outstation Assigned</h2>
        <p style={{ fontSize: 14, opacity: 0.7 }}>You are not assigned to an outstation yet. Please update your Profile to select Kinoo, Uthiru, or Kagondo.</p>
      </div>
    );
  }

  const leaders = (data?.members || []).filter((m: any) => 
    (m.roles || []).some((r: string) => r !== 'member')
  );
  const regularMembers = (data?.members || []).filter((m: any) => 
    !(m.roles || []).some((r: string) => r !== 'member')
  );

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: "bold", margin: 0 }}>Outstation Dashboard</h1>
          <p style={{ fontSize: 13, opacity: 0.7, margin: 0 }}>Internal operations for the selected outstation.</p>
        </div>
        
        {isParishAdmin && (
          <select 
            value={selected} 
            onChange={e => setSelected(e.target.value)}
            style={{ padding: "10px 16px", borderRadius: 8, border: "1px solid #cbd5e1", background: darkMode ? "#1e293b" : "white", fontSize: 14, fontWeight: 600 }}
          >
            {ALL_OUTSTATIONS.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        )}
      </div>

      {loading ? (
        <p style={{ textAlign: "center", padding: 40 }}>Loading...</p>
      ) : error ? (
        <p style={{ textAlign: "center", padding: 40, color: "#dc2626" }}>{error}</p>
      ) : data ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          
          <div style={{ background: darkMode ? "#1e293b" : "white", borderRadius: 12, padding: 20, border: "1px solid #e5e7eb" }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>{data.outstation} Leaders</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 }}>
              {leaders.length === 0 ? <p style={{ opacity: 0.6, fontSize: 13 }}>No leaders assigned yet.</p> : leaders.map((m: any) => (
                <div key={m._id} style={{ padding: 12, borderRadius: 8, background: "#f8fafc", border: "1px solid #e5e7eb" }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>{m.fullName}</p>
                  <p style={{ margin: "4px 0 0", fontSize: 11, color: "#3b82f6", fontWeight: 600 }}>
                    {(m.roles || []).filter((r: string) => r !== 'member').join(", ").replace(/_/g, " ")}
                  </p>
                  <p style={{ margin: "2px 0 0", fontSize: 11, opacity: 0.6 }}>{m.phone}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: darkMode ? "#1e293b" : "white", borderRadius: 12, padding: 20, border: "1px solid #e5e7eb" }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Members ({regularMembers.length})</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 10 }}>
              {regularMembers.map((m: any) => (
                <div key={m._id} style={{ padding: 10, borderRadius: 8, background: "#f8fafc" }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 13 }}>{m.fullName}</p>
                  <p style={{ margin: 0, fontSize: 11, opacity: 0.6 }}>{m.phone}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: darkMode ? "#1e293b" : "white", borderRadius: 12, padding: 20, border: "1px solid #e5e7eb" }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Recent Events</h2>
            {data.events.length === 0 ? <p style={{ opacity: 0.6, fontSize: 13 }}>No events found for this outstation.</p> : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {data.events.map((e: any) => (
                  <div key={e._id} style={{ padding: 12, borderRadius: 8, background: "#f8fafc" }}>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>{e.title}</p>
                    <p style={{ margin: 0, fontSize: 11, opacity: 0.6 }}>{e.date ? new Date(e.date).toLocaleDateString() : ""}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      ) : null}
    </div>
  );
}