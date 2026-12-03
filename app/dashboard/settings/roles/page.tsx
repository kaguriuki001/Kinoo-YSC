"use client";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const ALL_ROLES = ["member","father","moderator","secretary","treasurer","organizing-secretary","vice-moderator","vice-secretary","liturgist","patron","matron"];

export default function RolesPage() {
const [users, setUsers] = useState<any[]>([]);
const [callerId, setCallerId] = useState("");
const [search, setSearch] = useState("");
const [loading, setLoading] = useState(true);
const [saving, setSaving] = useState("");

useEffect(() => {
const s = localStorage.getItem("kinoo_user");
if (s) { try { setCallerId(JSON.parse(s).id || JSON.parse(s)._id || ""); } catch {} }
}, []);

useEffect(() => {
if (!callerId) return;
setLoading(true);
fetch("/api/users/roles?callerId=" + callerId)
  .then(r => r.json())
  .then(d => setUsers(Array.isArray(d) ? d : []))
  .catch(() => toast.error("Load failed"))
  .finally(() => setLoading(false));
}, [callerId]);

const toggle = async (userId: string, role: string, add: boolean) => {
const user = users.find(u => u._id === userId);
if (!user) return;
let next = [...user.roles];
if (add && !next.includes(role)) next.push(role);
if (!add) next = next.filter((r: string) => r !== role);
if (next.length === 0) next = ["member"];
setSaving(userId);
const r = await fetch("/api/users/roles", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ userId, roles: next, callerId }),
});
setSaving("");
if (r.ok) {
  setUsers(users.map(u => u._id === userId ? { ...u, roles: next } : u));
  toast.success("Updated");
} else {
  const err = await r.json().catch(() => ({}));
  toast.error(err.error || "Failed");
}
};

const filtered = users.filter(u => !search || (u.fullName||"").toLowerCase().includes(search.toLowerCase()) || (u.phone||"").includes(search));

return (
<div style={{maxWidth:1100,margin:"0 auto",padding:20}}>
<h1 style={{fontSize:24,fontWeight:"bold",marginBottom:8}}>Assign Roles</h1>
<p style={{fontSize:13,opacity:0.7,marginBottom:16}}>Check a box to grant authority. Uncheck to remove. Saves instantly.</p>
<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name or phone" style={{width:"100%",padding:12,borderRadius:8,border:"1px solid #cbd5e1",marginBottom:16,fontSize:14}} />
{loading ? <p>Loading...</p> : filtered.length === 0 ? <p>No users.</p> : (
<div style={{display:"flex",flexDirection:"column",gap:12}}>
{filtered.map(u => (
<div key={u._id} style={{border:"1px solid #e5e7eb",borderRadius:12,padding:16,background:"white"}}>
<div style={{marginBottom:8}}>
<strong style={{fontSize:15}}>{u.fullName}</strong>
<span style={{fontSize:12,opacity:0.6,marginLeft:8}}>{u.phone} · {u.outstation||"no outstation"}</span>
</div>
<div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
{ALL_ROLES.map(role => {
const checked = u.roles.includes(role);
const isSelf = u._id === callerId;
return (
<label key={role} style={{display:"inline-flex",alignItems:"center",gap:4,padding:"4px 10px",borderRadius:20,border:"1px solid "+(checked?"#3b82f6":"#cbd5e1"),background:checked?"#dbeafe":"white",cursor:isSelf?"not-allowed":"pointer",opacity:isSelf?0.5:1,fontSize:12,fontWeight:600}}>
<input type="checkbox" checked={checked} disabled={isSelf || saving===u._id} onChange={e=>toggle(u._id,role,e.target.checked)} style={{margin:0}} />
{role.replace(/-/g," ")}
</label>
);
})}
</div>
{saving === u._id && <p style={{fontSize:11,opacity:0.6,marginTop:8,margin:0}}>Saving...</p>}
</div>
))}
</div>
)}
</div>
);
}