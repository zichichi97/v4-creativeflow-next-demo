
'use client';
export type Version = { n:number; src?:string; status?:'draft'|'inReview'|'approved'|'pushed'|'rejected' }
export type Creative = { id:string; name:string; platform:string; format:string; tags:string[]; versions:Version[]; status:Version['status']; comments:{author:string; text:string; ts:string}[] }
export type Project = { id:string; name:string; creatives:Creative[]; uploads:string[]; brief?:{ title:string; goal:string; channels:string; notes:string } };
const KEY='cf-project';
const sample=(img?:string):Project=>({ id:'demo-1', name:'Spring Promo', uploads: img?[img]:[], brief:{ title:'Spring Promo', goal:'Lead gen', channels:'Meta & Google', notes:'USP: 24h, -20%, tone energico' }, creatives:[
  { id:'c1', name:'Hero 9:16 UGC', platform:'TikTok', format:'9:16', tags:['ugc','hero'], versions:[{n:1, src:img, status:'inReview'}], status:'inReview', comments:[] },
  { id:'c2', name:'Carousel 1:1', platform:'Meta', format:'1:1', tags:[], versions:[{n:1, status:'draft'}], status:'draft', comments:[] },
  { id:'c3', name:'YouTube 16:9', platform:'YouTube', format:'16:9', tags:['video-ad'], versions:[{n:1, src:img, status:'approved'},{n:2, status:'approved'}], status:'approved', comments:[{author:'Cliente', text:'CTA più visibile', ts:new Date().toLocaleString()}] },
]});
export function loadProject():Project{ if(typeof window==='undefined') return sample(); const raw=localStorage.getItem(KEY); if(!raw){ const p=sample('/sample.jpg'); localStorage.setItem(KEY, JSON.stringify(p)); return p; } return JSON.parse(raw); }
export function saveProject(p:Project){ if(typeof window==='undefined') return; localStorage.setItem(KEY, JSON.stringify(p)); }
export function addUpload(dataUrl:string){ const p=loadProject(); p.uploads.unshift(dataUrl); saveProject(p); return p; }
export function genVariant(format:string, platform:string){ const p=loadProject(); const base=p.uploads[0] || '/sample.jpg'; const id='c'+Math.random().toString(36).slice(2); p.creatives.unshift({ id, name:'Asset '+(p.creatives.length+1), platform, format, tags:[], versions:[{n:1, src:base, status:'draft'}], status:'draft', comments:[] }); saveProject(p); return p; }
export function mutateCreative(id:string, fn:(c:Creative)=>void){ const p=loadProject(); p.creatives=p.creatives.map(c=>{ if(c.id===id){ const copy={...c, versions:[...c.versions], comments:[...c.comments], tags:[...c.tags]}; fn(copy); return copy; } return c; }); saveProject(p); return p; }
export function stats(){ const p=loadProject(); const total=p.creatives.length; const inReview=p.creatives.filter(c=>c.status==='inReview').length; const approved=p.creatives.filter(c=>c.status==='approved').length; const pushed=p.creatives.filter(c=>c.status==='pushed').length; const draft=p.creatives.filter(c=>c.status==='draft').length; const avgV=(p.creatives.reduce((a,c)=>a+(c.versions?.length||1),0)/total).toFixed(1); return { total,inReview,approved,pushed,draft,avgV }; }
