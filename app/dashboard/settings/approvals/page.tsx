"use client";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function ApprovalsPage() {
const [pending, setPending] = useState<any[]>([]);
const [callerId, setCallerId] = useState("");
const [loading, setLoading] = useState(true);
const [processing, setProcessing] = useState("");

useEffect(() => {
const s = localStorage.getItem("kinoo_user");
if (s) { try { const u = JSON.parse(s); setCallerId(u.id || u._id || ""); } catch {} }
}, []);

useEffect(() => {
if (!callerId) return;
setLoading(true);
fetch("/api/users/approve?callerId=" + callerId)
  .then(r => r.json())
  .then(d => setPending(Array.isArray(d) ? d : []))
  .catch(() => toast.error("Load failed"))
  .finally(() => setLoading(false));
}, [callerId]);

const act = async (userId: string, action: string) => {
setProcessing(userId);
const r = await fetch("/api/users/approve", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ userId, action, callerId }),
});
setProcessing("");
if (r.ok) { setPending(pending.filter(p => p._id !== userId)); toast.success(action === "approve" ? "Approved" : "Rejected"); }
else { const err = await r.json().catch(() => ({})); toast.error(err.error || "Failed"); }
};

return (
<div style={{maxWidth:900,margin:"0 auto",padding:20}}>
<h1 style={{fontSize:24,fontWeight:"bold",marginBottom:8}}>Member Approvals</h1>
<p style={{fontSize:13,opacity:0.7,marginBottom:20}}>New registrations appear here as pending. Approve to grant access, reject to dismiss.</p>
{loading ? <p>Loading...</p> : pending.length === 0 ? (
<div style={{padding:40,textAlign:"center",background:"#f0fdf4",borderRadius:12,border:"1px solid #86efac"}}>
<p style={{fontSize:32,margin:0}}>✓</p>
<p style={{margin:0,fontWeight:600}}>No pending approvals</p>
</div>
) : (
<div style={{display:"flex",flexDirection:"column",gap:12}}>
{pending.map(u => (
<div key={u._id} style={{border:"1px solid #e5e7eb",borderRadius:12,padding:16,background:"white",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
<div>
<strong style={{fontSize:15}}>{u.fullName}</strong>
<div style={{fontSize:12,opacity:0.6,marginTop:4}}>{u.phone} · {u.outstation||"no outstation"}</div>
</div>
<div style={{display:"flex",gap:8}}>
<button onClick={()=>act(u._id,"approve")} disabled={processing===u._id} style={{padding:"8px 16px",borderRadius:8,border:"none",background:"#10b981",color:"white",fontWeight:700,cursor:processing===u._id?"not-allowed":"pointer",fontSize:13}}>{processing===u._id?"...":"Approve"}</button>
<button onClick={()=>act(u._id,"reject")} disabled={processing===u._id} style={{padding:"8px 16px",borderRadius:8,border:"1px solid #ef4444",background:"white",color:"#ef4444",fontWeight:700,cursor:processing===u._id?"not-allowed":"pointer",fontSize:13}}>Reject</button>
</div>
</div>
))}
</div>
)}
</div>
);
}