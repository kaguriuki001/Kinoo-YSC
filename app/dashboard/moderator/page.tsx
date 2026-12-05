"use client";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const PARISH_ROLES = ['father', 'parish_moderator', 'parish_secretary', 'parish_treasurer', 'parish_organizing_secretary'];
const OUTSTATION_ROLES = ['member', 'moderator', 'secretary', 'treasurer', 'organizing_secretary', 'vice_moderator', 'vice_secretary', 'liturgist', 'patron_matron'];

export default function ModeratorPage() {
  const [activeTab, setActiveTab] = useState("approvals");
  const [users, setUsers] = useState<any[]>([]);
  const [pending, setPending] = useState<any[]>([]);
  const [darkMode, setDarkMode] = useState(false);
  const [callerId, setCallerId] = useState("");
  const [saving, setSaving] = useState("");
  const [search, setSearch] = useState("");

  const textColor = darkMode ? '#e2e8f0' : '#1e293b';
  const bgColor = darkMode ? '#1e293b' : '#ffffff';
  const borderColor = darkMode ? '#334155' : '#e5e7eb';
  const cardStyle: any = { background: bgColor, padding: '20px', borderRadius: '12px', border: `1px solid ${borderColor}`, color: textColor };

  useEffect(() => {
    setDarkMode(localStorage.getItem('kinoo_theme') === 'dark');
    const s = localStorage.getItem('kinoo_user');
    if (s) { try { const u = JSON.parse(s); setCallerId(u.id || u._id || ""); } catch {} }
  }, []);

  useEffect(() => { if (callerId) fetchUsers(); }, [callerId]);

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/users");
      const data = await res.json();
      if (Array.isArray(data)) {
        setUsers(data.filter((u: any) => u.status === 'active'));
        setPending(data.filter((u: any) => u.status === 'pending'));
      }
    } catch (e) {}
  };

  const approve = async (id: string) => {
    const r = await fetch("/api/users/approve", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userId: id, action: "approve", callerId }) });
    if (r.ok) { toast.success("Approved"); fetchUsers(); } else toast.error("Failed");
  };

  const reject = async (id: string) => {
    const r = await fetch("/api/users/approve", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userId: id, action: "reject", callerId }) });
    if (r.ok) { toast.success("Rejected"); fetchUsers(); } else toast.error("Failed");
  };

  const resetPass = async (id: string) => {
    await fetch("/api/reset-password", { method: "POST", headers: {"Content-Type": "application/json" }, body: JSON.stringify({ userId: id, newPassword: "Kinoo123!" }) });
    toast.success("Password reset to Kinoo123!");
  };

  const toggleRole = async (userId: string, role: string, add: boolean) => {
    const user = users.find(u => u._id === userId);
    if (!user) return;
    let next = [...(user.roles || [])];
    if (add && !next.includes(role)) next.push(role);
    if (!add) next = next.filter((r: string) => r !== role);
    if (next.length === 0) next = ['member'];
    
    setSaving(userId);
    const r = await fetch("/api/users/roles", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, roles: next, callerId }),
    });
    setSaving("");
    if (r.ok) {
      setUsers(users.map(u => u._id === userId ? { ...u, roles: next } : u));
      toast.success("Roles updated");
    } else {
      const err = await r.json().catch(() => ({}));
      toast.error(err.error || "Failed");
    }
  };

  const tabs = [
    { id: 'approvals', label: 'Approvals' },
    { id: 'members', label: 'Members' },
    { id: 'roles', label: 'Assign Roles' },
  ];

  const filtered = users.filter(u => !search || (u.fullName||"").toLowerCase().includes(search.toLowerCase()) || (u.phone||"").includes(search));

  return (
    <div style={{ color: textColor }}>
      <h1 style={{ fontSize: '26px', marginBottom: '20px', fontWeight: 'bold' }}>Moderator Console</h1>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {tabs.map(t => (<button key={t.id} onClick={() => setActiveTab(t.id)} style={{ padding: '10px 20px', border: 'none', borderRadius: '10px', cursor: 'pointer', background: activeTab === t.id ? 'linear-gradient(135deg,#3b82f6,#6366f1)' : (darkMode ? '#334155' : '#e5e7eb'), color: activeTab === t.id ? 'white' : textColor, fontSize: '14px', fontWeight: 600 }}>{t.label}</button>))}
      </div>

      {activeTab === 'approvals' && (
        <div style={cardStyle}>
          <h2 style={{ marginBottom: '15px', fontSize: 18, fontWeight: 700 }}>Pending Approvals ({pending.length})</h2>
          {pending.length === 0 ? <p style={{ opacity: 0.7, fontSize: 13 }}>No pending approvals</p> : pending.map((u: any) => (
            <div key={u._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', borderBottom: `1px solid ${borderColor}`, flexWrap: 'wrap', gap: 8 }}>
              <div>
                <p style={{ fontWeight: 600, margin: 0 }}>{u.fullName}</p>
                <p style={{ opacity: 0.7, fontSize: 13, margin: 0 }}>{u.phone} · {u.outstation || "no outstation"}</p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => approve(u._id)} style={{ background: '#10b981', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>Approve</button>
                <button onClick={() => reject(u._id)} style={{ background: 'white', color: '#ef4444', border: '1px solid #ef4444', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'members' && (
        <div style={cardStyle}>
          <h2 style={{ marginBottom: '15px', fontSize: 18, fontWeight: 700 }}>All Members ({users.length})</h2>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or phone..." style={{ width: '100%', padding: 10, borderRadius: 8, border: `1px solid ${borderColor}`, background: darkMode ? '#0f172a' : '#f8fafc', color: textColor, marginBottom: 16, fontSize: 14, boxSizing: 'border-box' }} />
          {filtered.map((u: any) => (
            <div key={u._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', borderBottom: `1px solid ${borderColor}`, gap: 8, flexWrap: 'wrap' }}>
              <div>
                <p style={{ fontWeight: 600, margin: 0 }}>{u.fullName}</p>
                <p style={{ opacity: 0.7, fontSize: 12, margin: 0 }}>{u.phone} · {u.outstation || "—"}</p>
                <p style={{ fontSize: 11, opacity: 0.5, margin: 0 }}>Roles: {(u.roles || []).join(', ')}</p>
              </div>
              <button onClick={() => resetPass(u._id)} style={{ background: 'white', color: '#3b82f6', border: '1px solid #3b82f6', padding: '6px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>Reset Password</button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'roles' && (
        <div style={cardStyle}>
          <h2 style={{ marginBottom: '15px', fontSize: 18, fontWeight: 700 }}>Assign Roles</h2>
          <p style={{ fontSize: 13, opacity: 0.7, marginBottom: 16 }}>Parish roles affect the whole parish. Outstation roles only affect the user's assigned outstation.</p>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search user..." style={{ width: '100%', padding: 10, borderRadius: 8, border: `1px solid ${borderColor}`, background: darkMode ? '#0f172a' : '#f8fafc', color: textColor, marginBottom: 16, fontSize: 14, boxSizing: 'border-box' }} />
          
          {filtered.map((u: any) => (
            <div key={u._id} style={{ padding: '14px', border: `1px solid ${borderColor}`, borderRadius: 10, marginBottom: 10 }}>
              <div style={{ marginBottom: 8 }}>
                <strong style={{ fontSize: 14 }}>{u.fullName}</strong>
                <span style={{ fontSize: 12, opacity: 0.6, marginLeft: 8 }}>{u.phone} · {u.outstation || '—'}</span>
                {u._id === callerId && <span style={{ fontSize: 11, color: '#f59e0b', marginLeft: 8, fontWeight: 600 }}>(self — locked)</span>}
              </div>
              
              <p style={{ fontSize: 11, fontWeight: 700, margin: '10px 0 5px', opacity: 0.7 }}>PARISH LEADERSHIP</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                {PARISH_ROLES.map(role => {
                  const checked = (u.roles || []).includes(role);
                  const isSelf = u._id === callerId;
                  return (
                    <label key={role} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 20, border: `1px solid ${checked ? '#8b5cf6' : borderColor}`, background: checked ? '#ede9fe' : 'transparent', cursor: isSelf ? 'not-allowed' : 'pointer', opacity: isSelf ? 0.5 : 1, fontSize: 12, fontWeight: 600, color: checked && !darkMode ? '#5b21b6' : textColor }}>
                      <input type="checkbox" checked={checked} disabled={isSelf || saving === u._id} onChange={e => toggleRole(u._id, role, e.target.checked)} style={{ margin: 0 }} />
                      {role.replace(/_/g, ' ')}
                    </label>
                  );
                })}
              </div>

              <p style={{ fontSize: 11, fontWeight: 700, margin: '10px 0 5px', opacity: 0.7 }}>OUTSTATION LEADERSHIP ({u.outstation || 'No outstation'})</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {OUTSTATION_ROLES.map(role => {
                  const checked = (u.roles || []).includes(role);
                  const isSelf = u._id === callerId;
                  return (
                    <label key={role} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 20, border: `1px solid ${checked ? '#3b82f6' : borderColor}`, background: checked ? '#dbeafe' : 'transparent', cursor: isSelf ? 'not-allowed' : 'pointer', opacity: isSelf ? 0.5 : 1, fontSize: 12, fontWeight: 600, color: checked && !darkMode ? '#1e40af' : textColor }}>
                      <input type="checkbox" checked={checked} disabled={isSelf || saving === u._id} onChange={e => toggleRole(u._id, role, e.target.checked)} style={{ margin: 0 }} />
                      {role.replace(/_/g, ' ')}
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
