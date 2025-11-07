
'use client'; import { loadProject, mutateCreative } from '@/lib/store'; import { GateClient } from '@/components/role';
export default function Page(){ const p=loadProject(); const c=p.creatives.find(x=>x.status==='inReview') || p.creatives[0]; if(!c) return <GateClient><div>Nessuna creatività disponibile.</div></GateClient>; const last=c.versions[c.versions.length-1];
  return (<GateClient><div className="grid md:grid-cols-2 gap-3"><div className="card"><div className="font-bold">Preview cliente</div>
    <img src={last.src || '/sample.jpg'} className="w-full rounded-xl border border-white/20 mt-2"/>
    <div className="flex gap-2 mt-2"><button className="btn btn-primary" onClick={()=>{ mutateCreative(c.id, x=>{ x.status='approved'; }); location.reload(); }}>Approva</button>
      <button className="btn" onClick={()=>{ mutateCreative(c.id, x=>{ x.status='rejected'; }); location.reload(); }}>Rifiuta</button></div></div>
    <div className="card"><div className="font-bold">Feedback</div>{c.comments.length===0 && <div className="text-xs opacity-70">Nessun feedback ancora.</div>}
      <div className="space-y-2 mt-2">{c.comments.map((cm,i)=>(<div key={i} className="card"><div className="text-xs opacity-70">{cm.author} · {cm.ts}</div><div>{cm.text}</div></div>))}</div>
      <textarea placeholder="Scrivi un commento…" className="mt-2 min-h-[100px]" id="cmt"></textarea>
      <button className="btn mt-2" onClick={()=>{ const ta=document.getElementById('cmt') as HTMLTextAreaElement|null; if(!ta||!ta.value.trim()) return; mutateCreative(c.id, x=>{ x.comments.unshift({author:'Cliente', text:ta.value.trim(), ts:new Date().toLocaleString()}); }); location.reload(); }}>Invia feedback</button>
    </div></div></GateClient>);
}
