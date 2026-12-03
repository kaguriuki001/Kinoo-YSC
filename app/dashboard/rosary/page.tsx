"use client";
import { useState, useEffect } from "react";
import { PRAYERS } from "@/lib/litany-data";
import { MYSTERY_SETS } from "@/lib/rosary-content";

export default function RosaryPage() {
const [lang, setLang] = useState<"en"|"sw">("en");
const [setId, setSetId] = useState("joyful");
const [titles, setTitles] = useState<any[]>([]);
useEffect(() => { fetch("/api/litany").then(r=>r.json()).then(d=>setTitles(Array.isArray(d)?d.filter((x:any)=>x.enabled):[])).catch(()=>{}); }, []);
const current = MYSTERY_SETS.find(s=>s.id===setId) || MYSTERY_SETS[0];
const t = (en: string, sw: string) => lang==="en" ? en : sw;
return (
<div style={{maxWidth:760,margin:"0 auto",padding:20}}>
<h1>{t("Rosary","Rozari")}</h1>
<div style={{display:"flex",gap:6,marginBottom:12}}>
<button onClick={()=>setLang("en")}>English</button>
<button onClick={()=>setLang("sw")}>Kiswahili</button>
</div>
<div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:16}}>
{MYSTERY_SETS.map(s=><button key={s.id} onClick={()=>setSetId(s.id)}>{lang==="en"?s.nameEn:s.nameSw}</button>)}
</div>
<div style={{padding:16,border:"1px solid #ccc",borderRadius:8,marginBottom:16}}>
<h2>{t("Opening","Kuanzia")}</h2>
<p>{PRAYERS.sign[lang]}</p>
<p>{PRAYERS.creed[lang]}</p>
<p>{PRAYERS.ourFather[lang]}</p>
<p>{PRAYERS.gloryBe[lang]}</p>
</div>
<h2>{t(current.nameEn,current.nameSw)}</h2>
{current.mysteries.map((m,i)=>(
<div key={m.id} style={{padding:16,border:"1px solid #ccc",borderRadius:8,marginBottom:16}}>
<h3>{i+1}. {lang==="en"?m.titleEn:m.titleSw}</h3>
<p><em>{lang==="en"?m.medEn:m.medSw}</em></p>
<p><b>{t("Our Father","Baba Yetu")}:</b> {PRAYERS.ourFather[lang]}</p>
<p><b>{t("10x Hail Mary","Salamu Maria 10")}:</b> {PRAYERS.hailMary[lang]}</p>
<p><b>{t("Glory Be","Utukufu")}:</b> {PRAYERS.gloryBe[lang]}</p>
<p><b>{t("Fatima","Fatima")}:</b> {PRAYERS.fatima[lang]}</p>
</div>
))}
<div style={{padding:16,border:"1px solid #ccc",borderRadius:8,marginBottom:16}}>
<h2>{t("Hail Holy Queen","Salamu Malkia")}</h2>
<p>{PRAYERS.hailHolyQueen[lang]}</p>
<p>{PRAYERS.finalPrayer[lang]}</p>
</div>
<div style={{padding:16,border:"1px solid #ccc",borderRadius:8}}>
<h2>{t("Litany","Litania")}</h2>
{titles.map((ti:any,i:number)=><p key={ti.id}>{i+1}. {lang==="en"?ti.en:ti.sw}</p>)}
</div>
</div>
);
}