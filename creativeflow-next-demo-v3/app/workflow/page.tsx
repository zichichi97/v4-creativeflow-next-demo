
'use client'; import { loadProject } from '@/lib/store'; import { GateAgency } from '@/components/role';
export default function Page(){ const p=loadProject(); const steps=['Brief','Produzione','Review','Approvazione','Push']; const prog=(s:string)=> s==='draft'?1: s==='inReview'?3: s==='approved'?4: s==='pushed'?5: 1;
  return (<GateAgency><div className="space-y-3">{p.creatives.map(c=>(<div key={c.id} className="card"><div className="flex items-center justify-between"><div className="font-bold">{c.name}</div><div className="text-xs opacity-70">{c.status}</div></div>
  <div className="flex gap-2 mt-2">{steps.map((s,i)=>(<div key={s} className="h-2 rounded-full flex-1" style={{background: i<prog(c.status)? 'linear-gradient(90deg, #7c83ff, #a855f7)': 'rgba(255,255,255,.15)'}}/>))}</div></div>))}</div></GateAgency>);
}
