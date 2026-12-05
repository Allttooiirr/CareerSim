'use client';
import dynamic from 'next/dynamic';
const SceneCanvas=dynamic(()=>import('./scene-canvas'),{ssr:false,loading:()=> <div className="scene-fallback"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="scene-core">CS</div><span>Preparing your world</span></div>});
export default function Scene({kind='home',compact=false}:{kind?:string;compact?:boolean}){ return <div className={compact?'scene-wrap compact':'scene-wrap'}><SceneCanvas kind={kind}/></div>; }
