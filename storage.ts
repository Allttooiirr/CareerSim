export type Attempt = { slug:string; score:number; completedAt:string; answers:string[] };
export type Store = { favorites:string[]; compare:string[]; attempts:Attempt[]; achievements:string[]; assessment?:{primary:string;secondary:string[]}; };
const KEY='careersim.v1';
const empty:Store={favorites:[],compare:[],attempts:[],achievements:[]};
export function readStore():Store { if(typeof window==='undefined') return empty; try { return {...empty,...JSON.parse(localStorage.getItem(KEY)||'{}')}; } catch { return empty; } }
export function writeStore(value:Store){ if(typeof window!=='undefined') localStorage.setItem(KEY,JSON.stringify(value)); }
export function award(store:Store){ const done=store.attempts.length; const awards=[done>=1?'First Step':null,store.favorites.length>=3?'Explorer':null,store.attempts.some(a=>a.score>=8)?'Analyst':null,store.attempts.some(a=>['graphic-designer','motion-designer','ux-ui-designer'].includes(a.slug))?'Creative Mind':null,done>=5?'Career Explorer':null,new Set(store.attempts.map(a=>a.slug)).size>=6?'All-Rounder':null].filter(Boolean) as string[]; return {...store,achievements:[...new Set([...store.achievements,...awards])]}; }
