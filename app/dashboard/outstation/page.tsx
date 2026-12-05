"use client";
import { useState, useEffect } from "react";

const ALL_OUTSTATIONS = ["Kinoo", "Uthiru", "Kagondo"];

export default function OutstationPage() {
  const [user, setUser] = useState<any>(null);
  const [selected, setSelected] = useState("");
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    setDarkMode(localStorage.getItem("kinoo_theme") === "dark");
    const s = localStorage.getItem("kinoo_user");
    if (s) {
      const u = JSON.parse(s);
      setUser(u);
      const isAdmin = (u.roles || []).some((r: string) => r === "father" || r === "parish_moderator" || r === "moderator");
      setSelected(u.outstation || (isAdmin ? "Kinoo" : ""));
    } else { setLoading(false); }
  }, []);

  useEffect(() => {
    if (!selected || !user) return;
    setLoading(true); setError("");
    fetch(`/api/dashboard/outstation?userId=${user.id || user._id}&outstation=${selected}`)
      .then(r => r.json())
      .then(d => { if (d.error) setError(d.error); else setData(d); })
      .catch(() => setError("Failed to load.")).finally(() => setLoading(false));
  }, [selected, user]);

  const textColor = darkMode ? '#e2e8f0' : '#1e293b';
  const bgColor = darkMode ? '#1e293b' : '#ffffff';
  const borderColor = darkMode ? '#334155' : '#e5e7eb';
  const card = { background: bgColor, borderRadius: 12, padding: 20, border: `1px solid ${borderColor}`, color: textColor };

  const isParishAdmin = (user?.roles || []).some((r: string) => r === "father" || r === "parish_moderator" || r === "moderator");
  if (!user?.outstation && !isParishAdmin) return <div style={{padding:40,textAlign:"center", color: textColor}}>No outstation assigned. Update your profile.</div>;

  const leaders = (data?.members || []).filter((m: any) => (m.roles || []).some((r: string) => r !== 'member'));
  const regularMembers = (data?.members || []).filter((m: any) => !(m.roles || []).some((r: string) => r !== 'member'));

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: 20, color: textColor }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <div><h1 style={{ fontSize: 26, fontWeight: "bold", margin: 0 }}>Outstation Dashboard</h1></div>
        {isParishAdmin && (
          <select value={selected} onChange={e => setSelected(e.target.value)} style={{ padding: "10px 16px", borderRadius: 8, border: `1px solid ${borderColor}`, background: bgColor, color: textColor, fontSize: 14, fontWeight: 600 }}>
            {ALL_OUTSTATIONS.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        )}
      </div>

      {loading ? <p style={{ textAlign: "center", padding: 40 }}>Loading...</p> : error ? <p style={{ color: "#dc2626" }}>{error}</p> : data ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={card}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>{data.outstation} Leaders</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 }}>
              {leaders.map((m: any) => (
                <div key={m._id} style={{ padding: 12, borderRadius: 8, background: darkMode ? '#0f172a' : '#f8fafc', border: `1px solid ${borderColor}` }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>{m.fullName}</p>
                  <p style={{ margin: "4px 0 0", fontSize: 11, color: "#3b82f6", fontWeight: 600 }}>{(m.roles || []).filter((r: string) => r !== 'member').join(", ").replace(/_/g, " ")}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={card}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Members ({regularMembers.length})</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 10 }}>
              {regularMembers.map((m: any) => (
                <div key={m._id} style={{ padding: 10, borderRadius: 8, background: darkMode ? '#0f172a' : '#f8fafc' }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 13 }}>{m.fullName}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
