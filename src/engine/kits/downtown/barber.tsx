// Barber props (same flat-toon style as the street kit): spiral barber pole, wooden staff, brass basin.
// Reusable for any barber / old-medicine story. Pure props: the story's stage.ts decides where and when.
import React from 'react';
import * as THREE from 'three';
import {LOOK_RAMP as ramp, lookToon} from '../../look/look';

type V3 = [number, number, number];
export type BarberThings = {
  pole?: {p: V3; k?: number; spin?: number; h?: number};   // k 0..1 pop-in, spin = texture scroll (turns), h = height
  staff?: {p: V3; tilt?: number; k?: number};              // wooden staff standing at p, tilt (rad) leaning toward +x
  basin?: {p: V3; fill?: number; k?: number};              // brass basin on the floor, fill 0..1 (red)
};
const INK = '#241726';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const poleTex = () => { const c = cv(128, 256), g = c.getContext('2d')!;
  g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, 128, 256);
  g.fillStyle = '#c8432a';   // diagonal red bands, period 128 px both ways so the texture wraps seamlessly
  for (let i = -2; i < 5; i++) { const y = i * 128; g.beginPath(); g.moveTo(0, y); g.lineTo(128, y - 64); g.lineTo(128, y - 32); g.lineTo(0, y + 32); g.closePath(); g.fill(); g.beginPath(); g.moveTo(0, y + 64); g.lineTo(128, y); g.lineTo(128, y + 32); g.lineTo(0, y + 96); g.closePath(); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 3); t.anisotropy = 4; return t; };
const MAT = (() => { if (typeof document === 'undefined') return null as any; const tex = poleTex(); return {
  tex, glass: new THREE.MeshToonMaterial({gradientMap: ramp, map: tex}),
  brass: lookToon({color: '#d9a640', emissive: '#3a2a08'}, 1.2), brassIn: lookToon({color: '#b8862e', emissive: '#2a1c06', side: THREE.DoubleSide}, 0.6), wood: lookToon({color: '#9a6a3a'}), dark: lookToon({color: '#3a2a22'}),
  blood: new THREE.MeshBasicMaterial({color: '#b3261e'}), blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.3, depthWrite: false}),
}; })();
const cyl = new THREE.CylinderGeometry(1, 1, 1, 24), sph = new THREE.SphereGeometry(1, 18, 12), circ = new THREE.CircleGeometry(1, 24);
const rim = new THREE.TorusGeometry(0.245, 0.014, 8, 28);
const bowl = new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);   // lower half sphere = open bowl

export const BarberView: React.FC<{t: BarberThings}> = ({t}) => (<>
  {t.pole && t.pole.k !== 0 && (() => { const k = t.pole.k ?? 1, H = t.pole.h ?? 1.9; MAT.tex.offset.y = -(t.pole.spin ?? 0);
    return <group position={t.pole.p} scale={k}>
      <mesh geometry={circ} material={MAT.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} scale={0.3} />
      <mesh geometry={cyl} material={MAT.brass} position={[0, 0.1, 0]} scale={[0.16, 0.2, 0.16]} castShadow />
      <mesh geometry={cyl} material={MAT.glass} position={[0, 0.2 + (H - 0.4) / 2, 0]} scale={[0.1, H - 0.4, 0.1]} castShadow />
      <mesh geometry={cyl} material={MAT.brass} position={[0, H - 0.2 + 0.05, 0]} scale={[0.15, 0.1, 0.15]} castShadow />
      <mesh geometry={sph} material={MAT.brass} position={[0, H, 0]} scale={[0.14, 0.14, 0.14]} castShadow />
    </group>; })()}
  {t.staff && <group position={t.staff.p} rotation={[0, 0, -(t.staff.tilt ?? 0)]} scale={t.staff.k ?? 1}>
    <mesh geometry={cyl} material={MAT.wood} position={[0, 0.55, 0]} scale={[0.032, 1.1, 0.032]} castShadow />
    <mesh geometry={sph} material={MAT.wood} position={[0, 1.1, 0]} scale={0.05} castShadow />
  </group>}
  {t.basin && t.basin.k !== 0 && <group position={t.basin.p} scale={t.basin.k ?? 1}>
    <mesh geometry={circ} material={MAT.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} scale={0.28} />
    <mesh geometry={bowl} material={MAT.brassIn} position={[0, 0.2, 0]} scale={[0.24, 0.18, 0.24]} castShadow />
    <mesh geometry={rim} material={MAT.brass} position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow />
    {(t.basin.fill ?? 0) > 0.01 && <mesh geometry={circ} material={MAT.blood} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.2 - 0.17 * (1 - (t.basin.fill ?? 0)) + 0.002, 0]} scale={0.24 * Math.sqrt(1 - Math.pow(1 - 0.9 * (t.basin.fill ?? 0) - 0.1, 2) + 1e-3)} />}
  </group>}
</>);
export const barberSolids = (t: BarberThings): [number, number, number, number, number, number, string][] => t.pole ? [[t.pole.p[0] - 0.1, t.pole.p[0] + 0.1, 0, 1.9, t.pole.p[2] - 0.1, t.pole.p[2] + 0.1, 'barber pole']] : [];
