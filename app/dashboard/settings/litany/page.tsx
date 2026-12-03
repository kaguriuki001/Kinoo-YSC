"use client";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function LitanyMgmt() {
const [titles, setTitles] = useState<any[]>([]);
const [callerId, setCallerId] = useState("");
const [addEn, setAddEn] = useState("");
const [addSw, setAddSw] = useState("");
const [selRe, setSelRe] = useState("");
useEffect(() => {
const s = localStorage.getItem("kinoo_user");
if (s) { try { const u = JSON.parse(s); setCallerId(u.id || u._id || ""); } catch {} }
load();
}, []);
const load = () => fetch("/api/litany?t=" + Date.now()).then(r => r.json()).then(d => setTitles(Array.isArray(d) ? d : []));
const toggle = async (id: string, enabled: boolean) => {
const r = await fetch("/api/litany", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, enabled, callerId }) });
if (r.ok) setTitles(titles.map(t => t.id === id ? { ...t, enabled } : t)); else toast.error("Failed");
};
const add = async () => {
if (!addEn.trim() || !addSw.trim()) return toast.error("Both languages required");
const r = await fetch("/api/litany", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ en: addEn.trim(), sw: addSw.trim(), callerId }) });
if (r.ok) { setAddEn(""); setAddSw(""); load(); toast.success("Added"); } else toast.error("Failed");
};
const rm = async (id: string) => {
if (!confirm("Delete custom title?")) return;
const r = await fetch("/api/litany", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, callerId }) });
if (r.ok) { load(); toast.success("Deleted"); }
};
const disabled = titles.filter(t => !t.enabled);
return (
<div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
<h1>Litany of Mary - Titles</h1>
<p>Check to include. Uncheck to remove. Live immediately.</p>
<div style={{ border: "1px solid #ccc", padding: "12px", borderRadius: "8px", marginBottom: "12px" }}>
<b>Quick re-enable</b>
<select value={selRe} onChange={e => setSelRe(e.target.value)} style={{ marginLeft: 8, padding: 6 }}>
<option value="">- pick disabled -</option>
{disabled.map(d => <option key={d.id} value={d.id}>{d.en}</option>)}
</select>
<button onClick={() => selRe && toggle(selRe, true).then(() => setSelRe(""))} style={{ marginLeft: 8 }} disabled={!selRe}>Re-enable</button>
</div>
<div style={{ border: "1px solid #ccc", padding: "12px", borderRadius: "8px", marginBottom: "12px" }}>
<b>Add custom</b><br/>
<input value={addEn} onChange={e => setAddEn(e.target.value)} placeholder="English" style={{ marginRight: 8, padding: 6 }} />
<input value={addSw} onChange={e => setAddSw(e.target.value)} placeholder="Kiswahili" style={{ marginRight: 8, padding: 6 }} />
<button onClick={add}>Add</button>
</div>
<div style={{ border: "1px solid #ccc", padding: "12px", borderRadius: "8px" }}>
<b>All titles ({titles.filter(t => t.enabled).length}/{titles.length})</b>
{titles.map(t => (
<div key={t.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: "1px solid #eee" }}>
<input type="checkbox" checked={!!t.enabled} onChange={e => toggle(t.id, e.target.checked)} />
<div style={{ flex: 1 }}>
<div style={{ fontSize: 13 }}>{t.en}</div>
<div style={{ fontSize: 11, opacity: 0.6 }}>{t.sw}</div>
</div>
{t.custom && <button onClick={() => rm(t.id)} style={{ fontSize: 11, color: "red" }}>Delete</button>}
</div>
))}
</div>
</div>
);
}
