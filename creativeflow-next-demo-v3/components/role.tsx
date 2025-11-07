
'use client';
import { useEffect, useState } from 'react';
import { clsx } from 'clsx';
export type Role = 'Media' | 'Designer' | 'Cliente';
export function useRole(){ const [role,setRole]=useState<Role>('Media'); useEffect(()=>{ const r=localStorage.getItem('cf-role') as Role|null; if(r) setRole(r); },[]); useEffect(()=>{ localStorage.setItem('cf-role', role); },[role]); return {role,setRole}; }
export function RoleSwitcher(){ const {role,setRole}=useRole(); const Btn=(r:Role)=>(<button onClick={()=>setRole(r)} className={clsx('btn', role===r && 'btn-primary')}>{r}</button>); return (<div className='flex items-center gap-2'><span className='text-sm opacity-80'>Ruolo</span>{Btn('Media')}{Btn('Designer')}{Btn('Cliente')}</div>); }
export function GateAgency({children}:{children:React.ReactNode}){ const {role}=useRole(); if(role==='Cliente') return <div className='text-sm opacity-80'>Area riservata a Media/Designer. Usa l'area <b>Client Review</b>.</div>; return <>{children}</>; }
export function GateClient({children}:{children:React.ReactNode}){ const {role}=useRole(); if(role!=='Cliente') return <div className='text-sm opacity-80'>Questa è l'area cliente. Imposta il ruolo su <b>Cliente</b>.</div>; return <>{children}</>; }
