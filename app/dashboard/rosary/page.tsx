"use client";
import { useState, useEffect } from "react";
import { PRAYERS, LITANY_CLOSING } from "@/lib/litany-data";
import { MYSTERY_SETS } from "@/lib/rosary-content";

const COLORS: any = {
joyful: { bg: "#fef3c7", accent: "#f59e0b" },
sorrowful: { bg: "#ede9fe", accent: "#8b5cf6" },
glorious: { bg: "#fef9c3", accent: "#eab308" },
luminous: { bg: "#dbeafe", accent: "#3b82f6" },
};

export default function RosaryPage() {
const [lang, setLang] = useState<"en"|"sw">("en");
const [setId, setSetId] = useState("joyful");
const [step, setStep] = useState(0);
const [seeAll, setSeeAll] = useState(false);
const [titles, setTitles] = useState<any[]>([]);
const [darkMode, setDarkMode] = useState(false);

useEffect(() => {
setDarkMode(localStorage.getItem("kinoo_theme") === "dark");
fetch("/api/litany").then(r=>r.json()).then(d=>setTitles(Array.isArray(d)?d.filter((x:any)=>x.enabled):[])).catch(()=>{});
}, []);

const current = MYSTERY_SETS.find(s=>s.id===setId) || MYSTERY_SETS[0];
const colors = COLORS[setId] || COLORS.joyful;
const t = (en: string, sw: string) => lang==="en" ? en : sw;
const tc = darkMode ? "#e2e8f0" : "#1e293b";
const cardBg = darkMode ? "#1e293b" : "#ffffff";
const totalSteps = 1 + current.mysteries.length + 2;
const clamp = (n: number) => Math.max(0, Math.min(totalSteps-1, n));

const renderStep = (i: number) => {
if (i === 0) return (
<div>
<h2 style={{color: colors.accent}}>{t("Opening Prayers", "Sala za Kuanzia")}</h2>
<p>{PRAYERS.sign[lang]}</p><p>{PRAYERS.creed[lang]}</p><p>{PRAYERS.ourFather[lang]}</p><p>{PRAYERS.gloryBe[lang]}</p>
</div>
);
if (i >= 1 && i <= current.mysteries.length) {
const m = current.mysteries[i-1];
return (
<div>
<p style={{fontSize:12,color:colors.accent,fontWeight:700,margin:0}}>{t("MYSTERY","FUMBO")} {i}</p>
<h2 style={{color: colors.accent}}>{lang==="en"?m.titleEn:m.titleSw}</h2>
<p style={{fontStyle:"italic"}}>{lang==="en"?m.medEn:m.medSw}</p>
<p><b>{t("Our Father","Baba Yetu")}:</b> {PRAYERS.ourFather[lang]}</p>
<p><b>{t("10x Hail Mary","Salamu Maria 10")}:</b> {PRAYERS.hailMary[lang]}</p>
<p><b>{t("Glory Be","Utukufu")}:</b> {PRAYERS.gloryBe[lang]}</p>
<p><b>{t("Fatima","Fatima")}:</b> {PRAYERS.fatima[lang]}</p>
</div>
);
}
if (i === current.mysteries.length + 1) return (
<div>
<h2 style={{color: colors.accent}}>{t("Hail Holy Queen","Salamu Malkia")}</h2>
<p>{PRAYERS.hailHolyQueen[lang]}</p><p>{PRAYERS.finalPrayer[lang]}</p>
</div>
);
return (
<div>
<h2 style={{color: colors.accent}}>{t("Litany of Mary","Litania ya Bikira Maria")}</h2>
{titles.map((ti,i)=><p key={ti.id} style={{margin:"4px 0"}}>{i+1}. {lang==="en"?ti.en:ti.sw}</p>)}
</div>
);
};

const allSteps = Array.from({length: totalSteps}, (_, i) => i);

return (
<div style={{background: darkMode ? "#0f172a" : "#f1f5f9", minHeight: "100vh", padding: 20}}>
<div style={{maxWidth:800,margin:"0 auto"}}>
<h1 style={{fontSize:28,fontWeight:"bold",color:tc,textAlign:"center",marginBottom:16}}>{t("Holy Rosary","Rozari Takatifu")}</h1>
<div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:16}}>
<button onClick={()=>setLang("en")} style={{padding:"8px 16px",borderRadius:20,border:"none",cursor:"pointer",fontWeight:600,background:lang==="en"?"#3b82f6":"#e2e8f0",color:lang==="en"?"white":tc}}>English</button>
<button onClick={()=>setLang("sw")} style={{padding:"8px 16px",borderRadius:20,border:"none",cursor:"pointer",fontWeight:600,background:lang==="sw"?"#3b82f6":"#e2e8f0",color:lang==="sw"?"white":tc}}>Kiswahili</button>
</div>
<div style={{display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center",marginBottom:16}}>
{MYSTERY_SETS.map(s=>{
const c = COLORS[s.id];
const active = setId===s.id;
return <button key={s.id} onClick={()=>{setSetId(s.id);setStep(0);}} style={{padding:"10px 16px",borderRadius:12,border:"2px solid "+c.accent,cursor:"pointer",fontWeight:700,background:active?c.accent:c.bg,color:active?"white":tc}}>{lang==="en"?s.nameEn.replace("The ","").replace(" Mysteries",""):s.nameSw.replace("Mafumbo ya ","")}</button>;
})}
</div>
<div style={{background:colors.bg,borderRadius:16,padding:16,marginBottom:16}}>
<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
<span style={{fontSize:12,fontWeight:700,color:colors.accent}}>{t("STEP","HATUA")} {step+1}/{totalSteps}</span>
<button onClick={()=>setSeeAll(!seeAll)} style={{padding:"6px 12px",borderRadius:8,border:"1px solid "+colors.accent,background:"white",color:colors.accent,fontSize:11,fontWeight:700,cursor:"pointer"}}>{seeAll?t("ONE PAGE","UKURASA MMOJA"):t("SEE ALL","ONA ZOTE")}</button>
</div>
<div style={{height:6,background:"#fff",borderRadius:3,overflow:"hidden"}}>
<div style={{height:"100%",width:((step+1)/totalSteps*100)+"%",background:colors.accent,transition:"width 0.3s"}} />
</div>
</div>
{seeAll ? (
allSteps.map(i=><div key={i} style={{background:cardBg,borderRadius:16,padding:20,marginBottom:12,color:tc,borderLeft:"4px solid "+colors.accent}}>{renderStep(i)}</div>)
) : (
<div style={{background:cardBg,borderRadius:16,padding:20,marginBottom:16,color:tc,borderLeft:"4px solid "+colors.accent,minHeight:200}}>{renderStep(step)}</div>
)}
{!seeAll && (
<div style={{display:"flex",gap:12}}>
<button onClick={()=>setStep(clamp(step-1))} disabled={step===0} style={{flex:1,padding:"14px",borderRadius:12,border:"none",background:step===0?"#cbd5e1":colors.accent,color:"white",fontWeight:700,cursor:step===0?"not-allowed":"pointer",fontSize:14}}>← {t("Prev","Nyuma")}</button>
<button onClick={()=>setStep(clamp(step+1))} disabled={step===totalSteps-1} style={{flex:1,padding:"14px",borderRadius:12,border:"none",background:step===totalSteps-1?"#cbd5e1":colors.accent,color:"white",fontWeight:700,cursor:step===totalSteps-1?"not-allowed":"pointer",fontSize:14}}>{t("Next","Mbele")} →</button>
</div>
)}
</div>
<div style={{background:cardBg,borderRadius:16,padding:20,marginBottom:16,color:tc,borderLeft:"4px solid "+colors.accent}}>
<h3 style={{color: colors.accent}}>{t("Lamb of God","Mwanakondoo wa Mungu")}</h3>
{LITANY_CLOSING.lambOfGod[lang].map((line, i) => (
  <p key={i} style={{margin: i % 2 === 0 ? "8px 0 0" : "0 0 8px", fontStyle: i % 2 === 0 ? "normal" : "italic", fontWeight: i % 2 === 0 ? 600 : 400}}>{line}</p>
))}
<h3 style={{color: colors.accent, marginTop: 16}}>{t("Versicle","Kiitikio")}</h3>
{LITANY_CLOSING.versicle[lang].map((line, i) => (
  <p key={i} style={{margin: "4px 0", fontStyle: i === 0 ? "normal" : "italic"}}>{line}</p>
))}
<h3 style={{color: colors.accent, marginTop: 16}}>{t("Let us pray","Tuombe")}</h3>
<p>{LITANY_CLOSING.collect[lang]}</p>
</div>
</div>
);
}