'use client';
import { createContext,useContext,useEffect,useMemo,useState } from 'react';
import { readStore,writeStore,award,type Store } from '@/lib/storage';
type Ctx={store:Store;update:(fn:(s:Store)=>Store)=>void};
const Context=createContext<Ctx>({store:{favorites:[],compare:[],attempts:[],achievements:[]},update:()=>{}});
export function Providers({children}:{children:React.ReactNode}){const [store,setStore]=useState<Store>({favorites:[],compare:[],attempts:[],achievements:[]});const [ready,setReady]=useState(false);useEffect(()=>{setStore(readStore());setReady(true)},[]);const update=(fn:(s:Store)=>Store)=>setStore(s=>{const next=award(fn(s));writeStore(next);return next});const value=useMemo(()=>({store,update}),[store]);return <Context.Provider value={value}><div data-ready={ready}>{children}</div></Context.Provider>}
export const useCareerStore=()=>useContext(Context);
