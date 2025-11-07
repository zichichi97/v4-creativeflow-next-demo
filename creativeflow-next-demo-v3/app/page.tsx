
'use client'; import { stats } from '@/lib/store';
export default function Page(){ const s=stats(); const Item=({label,value}:{label:string;value:string|number})=>(<div className="card text-center"><div className="text-xs opacity-80">{label}</div><div className="text-3xl font-extrabold mt-1">{value}</div></div>);
  return (<div className="grid md:grid-cols-3 gap-3"><Item label="Totali" value={s.total}/><Item label="In Review" value={s.inReview}/><Item label="Approvate" value={s.approved}/><Item label="Pushed" value={s.pushed}/><Item label="Draft" value={s.draft}/><Item label="Versioni medie" value={s.avgV}/></div>);
}
