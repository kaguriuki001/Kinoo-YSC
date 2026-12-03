"use client";
import { useState, useEffect } from "react";
import { PRAYERS } from "@/lib/litany-data";
import { MYSTERY_SETS } from "@/lib/rosary-content";

type Lang = "en" | "sw";

export default function RosaryPage() {
const [lang, setLang] = useState<Lang>("en");
const [setId, setSetId] = useState<string>("joyful");
const [darkMode, setDarkMode] = useState(false);
const [titles, setTitles] = useState<any[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
setDarkMode(localStorage.getItem("kinoo_theme") === "dark");
fetch("/api/litany?t=" + Date.now()).then(r => r.json())
.then(d => setTitles(Array.isArray(d) ? d.filter((x: any) => x.enabled) : []))
.catch(() => {}).finally(() => setLoading(false));
}, []);

const tc = darkMode ? "#e2e8f0" : "#1e293b";
const card: any = { background: darkMode ? "#1e293b" : "white", padding: "20px", borderRadius: "12px", border: "1px solid " + (darkMode ? "#334155" : "#e5e7eb"), color: tc, marginBottom: "16px" };
const h: any = { fontSize: "15px", fontWeight: 700, marginBottom: "8px", color: "#3b82f6" };
const body: any = { fontSize: "14px", lineHeight: "1.7", margin: 0, whiteSpace: "pre-wrap" };
const sub: any = { fontSize: "12px", fontWeight: 700, color: "#10b981", marginBottom: "4px", marginTop: "12px" };
const btn: any = { padding: "8px 14px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: 600, fontSize: "13px" };

const current = MYSTERY_SETS.find(s => s.id === setId) || MYSTERY_SETS[0];
const t = (en: string, sw: string) => lang === "en" ? en : sw;

return (
<div style={{ color: tc, maxWidth: "760px", margin: "0 auto" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "10px" }}>
<h1 style={{ fontSize: "22px", fontWeight: "bold", margin: 0 }}>{t("Rosary", "Rozari")}</h1>
<div style={{ display: "flex", gap: "6px" }}>
<button onClick={() => setLang("en")} style={{ ...btn, background: lang === "en" ? "#3b82f6" : (darkMode ? "#334155" : "#e2e8f0"), color: lang === "en" ? "white" : tc }}>English</button>
<button onClick={() => setLang("sw")} style={{ ...btn, background: lang === "sw" ? "#3b82f6" : (darkMode ? "#334155" : "#e2e8f0"), color: lang === "sw" ? "white" : tc }}>Kiswahili</button>
</div>
</div>
EOFmkdir -p app/dashboard/rosary
cat > app/dashboard/rosary/page.tsx <<'EOF'
"use client";
import { useState, useEffect } from "react";
import { PRAYERS } from "@/lib/litany-data";
import { MYSTERY_SETS } from "@/lib/rosary-content";

type Lang = "en" | "sw";

export default function RosaryPage() {
const [lang, setLang] = useState<Lang>("en");
const [setId, setSetId] = useState<string>("joyful");
const [darkMode, setDarkMode] = useState(false);
const [titles, setTitles] = useState<any[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
setDarkMode(localStorage.getItem("kinoo_theme") === "dark");
fetch("/api/litany?t=" + Date.now()).then(r => r.json())
.then(d => setTitles(Array.isArray(d) ? d.filter((x: any) => x.enabled) : []))
.catch(() => {}).finally(() => setLoading(false));
}, []);

const tc = darkMode ? "#e2e8f0" : "#1e293b";
const card: any = { background: darkMode ? "#1e293b" : "white", padding: "20px", borderRadius: "12px", border: "1px solid " + (darkMode ? "#334155" : "#e5e7eb"), color: tc, marginBottom: "16px" };
const h: any = { fontSize: "15px", fontWeight: 700, marginBottom: "8px", color: "#3b82f6" };
const body: any = { fontSize: "14px", lineHeight: "1.7", margin: 0, whiteSpace: "pre-wrap" };
const sub: any = { fontSize: "12px", fontWeight: 700, color: "#10b981", marginBottom: "4px", marginTop: "12px" };
const btn: any = { padding: "8px 14px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: 600, fontSize: "13px" };

const current = MYSTERY_SETS.find(s => s.id === setId) || MYSTERY_SETS[0];
const t = (en: string, sw: string) => lang === "en" ? en : sw;

return (
<div style={{ color: tc, maxWidth: "760px", margin: "0 auto" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "10px" }}>
<h1 style={{ fontSize: "22px", fontWeight: "bold", margin: 0 }}>{t("Rosary", "Rozari")}</h1>
<div style={{ display: "flex", gap: "6px" }}>
<button onClick={() => setLang("en")} style={{ ...btn, background: lang === "en" ? "#3b82f6" : (darkMode ? "#334155" : "#e2e8f0"), color: lang === "en" ? "white" : tc }}>English</button>
<button onClick={() => setLang("sw")} style={{ ...btn, background: lang === "sw" ? "#3b82f6" : (darkMode ? "#334155" : "#e2e8f0"), color: lang === "sw" ? "white" : tc }}>Kiswahili</button>
</div>
</div>
EOFmkdir -p app/dashboard/rosary
cat > app/dashboard/rosary/page.tsx <<'EOF'
"use client";
import { useState, useEffect } from "react";
import { PRAYERS } from "@/lib/litany-data";
import { MYSTERY_SETS } from "@/lib/rosary-content";

type Lang = "en" | "sw";

export default function RosaryPage() {
const [lang, setLang] = useState<Lang>("en");
const [setId, setSetId] = useState<string>("joyful");
const [darkMode, setDarkMode] = useState(false);
const [titles, setTitles] = useState<any[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
setDarkMode(localStorage.getItem("kinoo_theme") === "dark");
fetch("/api/litany?t=" + Date.now()).then(r => r.json())
.then(d => setTitles(Array.isArray(d) ? d.filter((x: any) => x.enabled) : []))
.catch(() => {}).finally(() => setLoading(false));
}, []);

const tc = darkMode ? "#e2e8f0" : "#1e293b";
const card: any = { background: darkMode ? "#1e293b" : "white", padding: "20px", borderRadius: "12px", border: "1px solid " + (darkMode ? "#334155" : "#e5e7eb"), color: tc, marginBottom: "16px" };
const h: any = { fontSize: "15px", fontWeight: 700, marginBottom: "8px", color: "#3b82f6" };
const body: any = { fontSize: "14px", lineHeight: "1.7", margin: 0, whiteSpace: "pre-wrap" };
const sub: any = { fontSize: "12px", fontWeight: 700, color: "#10b981", marginBottom: "4px", marginTop: "12px" };
const btn: any = { padding: "8px 14px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: 600, fontSize: "13px" };

const current = MYSTERY_SETS.find(s => s.id === setId) || MYSTERY_SETS[0];
const t = (en: string, sw: string) => lang === "en" ? en : sw;

return (
<div style={{ color: tc, maxWidth: "760px", margin: "0 auto" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "10px" }}>
<h1 style={{ fontSize: "22px", fontWeight: "bold", margin: 0 }}>{t("Rosary", "Rozari")}</h1>
<div style={{ display: "flex", gap: "6px" }}>
<button onClick={() => setLang("en")} style={{ ...btn, background: lang === "en" ? "#3b82f6" : (darkMode ? "#334155" : "#e2e8f0"), color: lang === "en" ? "white" : tc }}>English</button>
<button onClick={() => setLang("sw")} style={{ ...btn, background: lang === "sw" ? "#3b82f6" : (darkMode ? "#334155" : "#e2e8f0"), color: lang === "sw" ? "white" : tc }}>Kiswahili</button>
</div>
</div>
EOFmkdir -p app/dashboard/rosary
cat > app/dashboard/rosary/page.tsx <<'EOF'
"use client";
import { useState, useEffect } from "react";
import { PRAYERS } from "@/lib/litany-data";
import { MYSTERY_SETS } from "@/lib/rosary-content";

type Lang = "en" | "sw";

export default function RosaryPage() {
const [lang, setLang] = useState<Lang>("en");
const [setId, setSetId] = useState<string>("joyful");
const [darkMode, setDarkMode] = useState(false);
const [titles, setTitles] = useState<any[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
setDarkMode(localStorage.getItem("kinoo_theme") === "dark");
fetch("/api/litany?t=" + Date.now()).then(r => r.json())
.then(d => setTitles(Array.isArray(d) ? d.filter((x: any) => x.enabled) : []))
.catch(() => {}).finally(() => setLoading(false));
}, []);

const tc = darkMode ? "#e2e8f0" : "#1e293b";
const card: any = { background: darkMode ? "#1e293b" : "white", padding: "20px", borderRadius: "12px", border: "1px solid " + (darkMode ? "#334155" : "#e5e7eb"), color: tc, marginBottom: "16px" };
const h: any = { fontSize: "15px", fontWeight: 700, marginBottom: "8px", color: "#3b82f6" };
const body: any = { fontSize: "14px", lineHeight: "1.7", margin: 0, whiteSpace: "pre-wrap" };
const sub: any = { fontSize: "12px", fontWeight: 700, color: "#10b981", marginBottom: "4px", marginTop: "12px" };
const btn: any = { padding: "8px 14px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: 600, fontSize: "13px" };

const current = MYSTERY_SETS.find(s => s.id === setId) || MYSTERY_SETS[0];
const t = (en: string, sw: string) => lang === "en" ? en : sw;

return (
<div style={{ color: tc, maxWidth: "760px", margin: "0 auto" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "10px" }}>
<h1 style={{ fontSize: "22px", fontWeight: "bold", margin: 0 }}>{t("Rosary", "Rozari")}</h1>
<div style={{ display: "flex", gap: "6px" }}>
<button onClick={() => setLang("en")} style={{ ...btn, background: lang === "en" ? "#3b82f6" : (darkMode ? "#334155" : "#e2e8f0"), color: lang === "en" ? "white" : tc }}>English</button>
<button onClick={() => setLang("sw")} style={{ ...btn, background: lang === "sw" ? "#3b82f6" : (darkMode ? "#334155" : "#e2e8f0"), color: lang === "sw" ? "white" : tc }}>Kiswahili</button>
</div>
</div>
