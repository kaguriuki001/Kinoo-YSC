"use client";
import { useState, useEffect } from "react";

export default function OutstationPage() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const s = localStorage.getItem("kinoo_user");
    if (!s) return;
    const u = JSON.parse(s);
    fetch("/api/dashboard/outstation?userId=" + (u.id || u._id))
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
      <h1 style={{fontSize:26,fontWeight:"bold",marginBottom:4}}>{data.outstation}</h1>
      <p style={{fontSize:13,opacity:0.7,marginBottom:20}}>{data.memberCount} active members</p>

      <div style={{border:"1px solid #e5e7eb",borderRadius:12,padding:16,marginBottom:16,background:"white"}}>
        <h2 style={{fontSize:16,fontWeight:700,marginBottom:12}}>Members</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:8}}>
          {data.members.map((m: any) => (
            <div key={m._id} style={{padding:10,borderRadius:8,background:"#f8fafc",border:"1px solid #e5e7eb"}}>
              <p style={{margin:0,fontWeight:600,fontSize:14}}>{m.fullName}</p>
              <p style={{margin:0,fontSize:11,opacity:0.6}}>{m.phone}</p>
              <p style={{margin:"4px 0 0",fontSize:11,color:"#3b82f6",fontWeight:600}}>{(m.roles||[]).join(", ")}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{border:"1px solid #e5e7eb",borderRadius:12,padding:16,background:"white"}}>
        <h2 style={{fontSize:16,fontWeight:700,marginBottom:12}}>Recent Events</h2>
        {data.events.length === 0 ? <p style={{opacity:0.6,fontSize:13}}>No events yet.</p> : (
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {data.events.map((e: any) => (
              <div key={e._id} style={{padding:10,borderRadius:8,background:"#f8fafc"}}>
                <p style={{margin:0,fontWeight:600,fontSize:14}}>{e.title}</p>
                <p style={{margin:0,fontSize:11,opacity:0.6}}>{e.date ? new Date(e.date).toLocaleDateString() : ""}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}