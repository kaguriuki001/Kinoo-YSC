"use client";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const PARISH_ROLES = ['father', 'parish_moderator', 'parish_secretary', 'parish_treasurer'];
const OUTSTATION_ROLES = ['member', 'moderator', 'secretary', 'treasurer', 'organizing_secretary', 'vice_moderator', 'vice_secretary', 'liturgist', 'patron_matron'];

export default function ModeratorPage() {
  const [activeTab, setActiveTab] = useState("approvals");
  const [users, setUsers] = useState<any[]>([]);
  const [pending, setPending] = useState<any[]>([]);
  const [darkMode, setDarkMode] = useState(false);
  const [callerId, setCallerId] = useState("");
  const [saving, setSaving] = useState("");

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
      const res = await fetch("/api/users"); const data = await res.json();
      if (Array.isArray(data)) { setUsers(data.filter((u: any) => u.status === 'active')); setPending(data.filter((u: any) => u.status === 'pending')); }
    } catch (e) {}
  };

  const approve = async (id: string) => {
    await fetch("/api/users/approve", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userId: id, action: "approve", callerId }) });
    toast.success("Approved"); fetchUsers();
  };

  const toggleRole = async (userId: string, role: string, add: boolean) => {
    const user = users.find(u => u._id === userId); if (!user) return;
    let next = [...(user.roles || [])];
    if (add && !next.includes(role)) next.push(role);
    if (!add) next = next.filter((r: string) => r !== role);
    if (next.length === 0) next = ['member'];
    setSaving(userId);
    const r = await fetch("/api/users/roles", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userId, roles: next, callerId }) });
    setSaving("");
    if (r.ok) { setUsers(users.map(u => u._id === userId ? { ...u, roles: next } : u)); toast.success("Updated"); }
  };

  return (
    <div style={{ color: textColor }}>
      <h1 style={{ fontSize: '26px', marginBottom: '20px', fontWeight: 'bold' }}>Moderator Console</h1>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {['approvals', 'members', 'roles'].map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ padding: '10px 20px', border: 'none', borderRadius: '10px', cursor: 'pointer', background: activeTab === t ? '#3b82f6' : (darkMode ? '#334155' : '#e5e7eb'), color: activeTab === t ? 'white' : textColor, fontWeight: 600, textTransform: 'capitalize' }}>{t}</button>
        ))}
      </div>

      {activeTab === 'approvals' && (
        <div style={cardStyle}>
          <h2 style={{ marginBottom: '15px', fontSize: 18, fontWeight: 700 }}>Pending Approvals ({pending.length})</h2>
          {pending.map((u: any) => (
            <div key={u._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: `1px solid ${borderColor}` }}>
              <div><p style={{ fontWeight: 600, margin: 0 }}>{u.fullName}</p><p style={{ opacity: 0.7, fontSize: 13, margin: 0 }}>{u.phone} · {u.outstation}</p></div>
              <button onClick={() => approve(u._id)} style={{ background: '#10b981', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>Approve</button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'roles' && (
        <div style={cardStyle}>
          <h2 style={{ marginBottom: '15px', fontSize: 18, fontWeight: 700 }}>Assign Roles</h2>
          {users.map((u: any) => (
            <div key={u._id} style={{ padding: '14px', border: `1px solid ${borderColor}`, borderRadius: 10, marginBottom: 10 }}>
              <div style={{ marginBottom: 8 }}>
                <strong>{u.fullName}</strong> <span style={{ opacity: 0.6, fontSize: 12 }}>{u.outstation}</span>
              </div>
              <p style={{ fontSize: 11, fontWeight: 700, margin: '10px 0 5px', opacity: 0.7 }}>PARISH LEADERSHIP</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                {PARISH_ROLES.map(role => {
                  const checked = (u.roles || []).includes(role); const isSelf = u._id === callerId;
                  return (
                    <label key={role} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 20, border: `1px solid ${checked ? '#8b5cf6' : borderColor}`, background: checked ? '#ede9fe' : 'transparent', cursor: isSelf ? 'not-allowed' : 'pointer', fontSize: 12, fontWeight: 600, color: checked && !darkMode ? '#5b21b6' : textColor }}>
                      <input type="checkbox" checked={checked} disabled={isSelf || saving === u._id} onChange={e => toggleRole(u._id, role, e.target.checked)} />
                      {role.replace(/_/g, ' ')}
                    </label>
                  );
                })}
              </div>
              <p style={{ fontSize: 11, fontWeight: 700, margin: '10px 0 5px', opacity: 0.7 }}>OUTSTATION LEADERSHIP</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {OUTSTATION_ROLES.map(role => {
                  const checked = (u.roles || []).includes(role); const isSelf = u._id === callerId;
                  return (
                    <label key={role} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 20, border: `1px solid ${checked ? '#3b82f6' : borderColor}`, background: checked ? '#dbeafe' : 'transparent', cursor: isSelf ? 'not-allowed' : 'pointer', fontSize: 12, fontWeight: 600, color: checked && !darkMode ? '#1e40af' : textColor }}>
                      <input type="checkbox" checked={checked} disabled={isSelf || saving === u._id} onChange={e => toggleRole(u._id, role, e.target.checked)} />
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
