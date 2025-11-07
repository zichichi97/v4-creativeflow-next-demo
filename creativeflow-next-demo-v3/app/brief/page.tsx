
'use client'; import { loadProject, addUpload } from '@/lib/store'; import { GateAgency } from '@/components/role';
export default function Page(){ const p=loadProject(); return (<GateAgency>
  <div className="grid md:grid-cols-2 gap-3">
    <div className="card"><div className="font-bold">Brief</div>
      <label className="text-xs opacity-80">Nome campagna</label><input defaultValue={p.brief?.title} className="mt-1"/>
      <div className="grid grid-cols-2 gap-2 mt-2"><div><label className="text-xs opacity-80">Obiettivo</label><input defaultValue={p.brief?.goal} className="mt-1"/></div>
      <div><label className="text-xs opacity-80">Canali</label><input defaultValue={p.brief?.channels} className="mt-1"/></div></div>
      <label className="text-xs opacity-80 mt-2 block">Note / USP / Offerta</label><textarea defaultValue={p.brief?.notes} className="mt-1 min-h-[120px]"/>
      <button className="btn mt-3">Salva brief</button></div>
    <div className="card"><div className="font-bold">Allegati brand</div><div className="text-xs opacity-80 mb-2">Trascina o carica file</div>
      <input type="file" accept="image/*" onChange={(e)=>{ const f=e.target.files?.[0]; if(!f)return; const r=new FileReader(); r.onload=()=>{ addUpload(String(r.result)); location.reload(); }; r.readAsDataURL(f); }}/>
      <div className="grid grid-cols-3 gap-2 mt-3 max-h-40 overflow-auto">{p.uploads.map((u,i)=>(<img key={i} src={u} className="w-full h-24 object-cover rounded-xl border border-white/20"/>))}</div>
    </div>
  </div></GateAgency>);
}
