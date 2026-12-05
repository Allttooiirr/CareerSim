'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, MeshWobbleMaterial, Environment, ContactShadows, Sparkles } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
function Artifact({kind}:{kind:string}){ const group=useRef<THREE.Group>(null); useFrame((s,dt)=>{if(group.current){group.current.rotation.y+=dt*.12;group.current.rotation.x=Math.sin(s.clock.elapsedTime*.25)*.08;}}); const palette:Record<string,string>={technology:'#8de0c2',business:'#e6c47d',engineering:'#9cc5c9',health:'#e8a6bd',creative:'#ffb68c',society:'#a8c8b2'}; const domain=kind.split('-')[0]; const color=palette[kind]||palette[domain]||'#8de0c2'; const shapeIndex=[...kind].reduce((n,ch)=>n+ch.charCodeAt(0),0)%6; return <group ref={group}>
<Float speed={1.2} rotationIntensity={.22} floatIntensity={.45}><mesh position={[0,0,0]}>
{shapeIndex===0?<icosahedronGeometry args={[1.05,5]}/>:shapeIndex===1?<torusKnotGeometry args={[.72,.28,160,24,2,5]}/>:shapeIndex===2?<octahedronGeometry args={[1.05,3]}/>:shapeIndex===3?<dodecahedronGeometry args={[1.05,2]}/>:shapeIndex===4?<cylinderGeometry args={[.72,.95,1.55,8,3]}/>:<torusGeometry args={[.72,.34,24,80]}/>}
<MeshDistortMaterial color={color} roughness={.22} metalness={.42} distort={.22} speed={1.4}/></mesh></Float>
<mesh rotation={[Math.PI/2.7,.3,0]}><torusGeometry args={[1.55,.018,12,120]}/><meshStandardMaterial color="#e9eee8" metalness={.8} roughness={.25}/></mesh>
<mesh rotation={[.4,0,.7]}><torusGeometry args={[1.82,.012,8,120]}/><meshStandardMaterial color={color} metalness={.8} roughness={.2}/></mesh>
<mesh position={[1.55,.45,.25]}><octahedronGeometry args={[.2,1]}/><meshStandardMaterial color="#f1e8d7" metalness={.8} roughness={.18}/></mesh>
<mesh position={[-1.3,-.65,.5]}><dodecahedronGeometry args={[.16,0]}/><meshStandardMaterial color={color} metalness={.5} roughness={.2}/></mesh>
</group> }
export default function SceneCanvas({kind}:{kind:string}){return <Canvas fallback={<div className="scene-fallback"><div className="scene-core">CS</div><span>3D is unavailable on this device</span></div>} camera={{position:[0,0,5.2],fov:38}} dpr={[1,1.6]} gl={{antialias:true,alpha:true}} onCreated={({gl})=>{gl.setClearColor('#000000',0)}}><ambientLight intensity={1.1}/><directionalLight position={[4,5,5]} intensity={2.3}/><pointLight position={[-4,-2,2]} color="#8de0c2" intensity={18}/><Artifact kind={kind}/><Sparkles count={45} scale={5} size={2} speed={.25} color="#dcebe3"/><ContactShadows position={[0,-1.7,0]} opacity={.2} scale={5} blur={2.5}/><Environment preset="city"/></Canvas>}
