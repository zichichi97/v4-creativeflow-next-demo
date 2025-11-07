
'use client'; import { loadProject, genVariant, mutateCreative } from '@/lib/store'; import { GateAgency } from '@/components/role';
export default function Page(){ const p=loadProject(); const Btn=(props:any)=>(<button className="btn" {...props}/>);
  return (<GateAgency>
    <div className="card mb-3"><div className="font-bold">AI Lab + Template</div><div className="text-xs opacity-80">Genera varianti partendo da un singolo asset</div>
      <div className="flex flex-wrap gap-2 mt-2">
        <Btn onClick={()=>{ genVariant('1:1','Meta'); location.reload(); }}>+ Meta 1:1</Btn>
        <Btn onClick={()=>{ genVariant('4:5','Meta'); location.reload(); }}>+ Meta 4:5</Btn>
        <Btn onClick={()=>{ genVariant('9:16','TikTok'); location.reload(); }}>+ TikTok 9:16</Btn>
        <Btn onClick={()=>{ genVariant('16:9','YouTube'); location.reload(); }}>+ YouTube 16:9</Btn>
      </div></div>
    <div className="grid md:grid-cols-2 gap-3">{p.creatives.map(c=>{ const last=c.versions[c.versions.length-1];
      return (<div key={c.id} className="card"><img src={last.src || '/sample.jpg'} className="w-full rounded-xl border border-white/20"/>
        <div className="flex items-center justify-between mt-2"><div><div className="font-bold">{c.name}</div><div className="text-xs opacity-70">{c.platform} · {c.format}</div></div><span className="badge">{c.status}</span></div>
        <div className="flex flex-wrap gap-2 mt-2"><button className="btn" onClick={()=>{ mutateCreative(c.id, x=>{ x.status='inReview'; }); location.reload(); }}>Invia a review</button>
        <button className="btn" onClick={()=>{ mutateCreative(c.id, x=>{ x.versions.push({n:x.versions.length+1, src:last.src, status:x.status}); }); location.reload(); }}>Nuova versione</button>
        <button className="btn btn-primary" onClick={()=>{ mutateCreative(c.id, x=>{ x.status='pushed'; }); location.reload(); }}>Push to Ads</button></div></div>); })}
    </div></GateAgency>);
}
