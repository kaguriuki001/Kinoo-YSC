"use client";
import { useState, useEffect } from "react";

export default function ParishPage() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const s = localStorage.getItem("kinoo_user");
    if (!s) return;
    const u = JSON.parse(s);
    fetch("/api/dashboard/parish?userId=" + (u.id || u._id))
      .then(r => r.json())
      .then(d => { if (d.error) setError(d.error); else setData(d); })
      .catch(() => setError("Failed to load"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{padding:40,textAlign:"center"}}>Loading...</div>;
  if (error) return <div style={{padding:40,textAlign:"center",color:"#dc2626"}}>{error}</div>;
  if (!data) return null;

  return (
    <div style={{maxWidth:1000,margin:"0 auto",padding:20}}>
      <h1 style={{fontSize:26,fontWeight:"bold",marginBottom:4}}>Parish Overview</h1>
      <p style={{fontSize:13,opacity:0.7,marginBottom:20}}>{data.totalMembers} active members across all outstations</p>

      <div style={{border:"1px solid #e5e7eb",borderRadius:12,padding:16,background:"white"}}>
        <h2 style={{fontSize:16,fontWeight:700,marginBottom:12}}>Members by Outstation</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:10}}>
          {Object.entries(data.byOutstation || {}).map(([name, count]: any) => (
            <div key={name} style={{padding:14,borderRadius:10,background:"linear-gradient(135deg,#dbeafe,#e0e7ff)",border:"1px solid #93c5fd",textAlign:"center"}}>
              <p style={{margin:0,fontSize:24,fontWeight:700,color:"#1d4ed8"}}>{count}</p>
              <p style={{margin:0,fontSize:12,fontWeight:600,color:"#1e40af"}}>{name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}