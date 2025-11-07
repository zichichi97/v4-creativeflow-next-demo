
'use client';
import Link from 'next/link'; import { usePathname } from 'next/navigation'; import { useRole } from './role'; import { clsx } from 'clsx';
export function Nav(){ const path=usePathname(); const {role}=useRole();
  const agency=[{href:'/',label:'Dashboard'},{href:'/brief',label:'Brief Builder'},{href:'/studio',label:'Creative Studio'},{href:'/workflow',label:'Workflow'}];
  const client=[{href:'/client',label:'Client Review'}];
  const links = role==='Cliente' ? client : [...agency, ...client];
  return (<aside className='card h-fit sticky top-4'><div className='font-bold mb-2'>Navigazione</div><div className='grid gap-2'>
    {links.map(l=> <Link key={l.href} href={l.href} className={clsx('tab', path===l.href && 'tab-active')}>{l.label}</Link>)}
  </div><div className='text-xs opacity-70 mt-3'>Ruolo: <b>{role}</b></div><div className='text-xs opacity-60'>Permessi granulari attivi.</div></aside>); }
