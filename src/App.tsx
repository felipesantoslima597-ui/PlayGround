import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Sky } from '@react-three/drei'
import * as THREE from 'three'
import { useEffect, useMemo, useRef, useState } from 'react'
import { create } from 'zustand'

type GameState = {
  started: boolean
  position: [number, number, number]
  health: number
  stamina: number
  cash: number
  setStarted: (value: boolean) => void
  setPosition: (value: [number, number, number]) => void
  setVitals: (health: number, stamina: number) => void
}

const useGame = create<GameState>((set) => ({
  started: false,
  position: [0, 1, 7],
  health: 100,
  stamina: 100,
  cash: 1250,
  setStarted: (started) => set({ started }),
  setPosition: (position) => set({ position }),
  setVitals: (health, stamina) => set({ health, stamina }),
}))

function Building({ position, size, color, accent }: { position: [number, number, number], size: [number, number, number], color: string, accent?: string }) {
  const [w, h, d] = size
  const windows = []
  for (let y = 2.2; y < h - 1; y += 2.2) {
    for (let x = -w / 2 + 1.1; x < w / 2 - .5; x += 2) {
      windows.push(<mesh key={`${x}-${y}`} position={[x, y - h / 2 + h / 2, d / 2 + .011]}>
        <planeGeometry args={[.9, 1.1]} /><meshStandardMaterial color={accent || '#8da0a1'} emissive="#d7b96a" emissiveIntensity={.08} roughness={.35} />
      </mesh>)
    }
  }
  return <group position={position}>
    <mesh castShadow receiveShadow><boxGeometry args={size} /><meshStandardMaterial color={color} roughness={.85} /></mesh>
    {windows}
  </group>
}

function Palm({ position }: { position: [number, number, number] }) {
  return <group position={position}>
    <mesh position={[0, 2.2, 0]} castShadow><cylinderGeometry args={[.12, .18, 4.4, 8]} /><meshStandardMaterial color="#6b4930" roughness={1} /></mesh>
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <mesh key={i} position={[Math.cos(i) * .55, 4.45, Math.sin(i) * .55]} rotation={[.8, i, .3]} castShadow>
      <coneGeometry args={[.28, 2.2, 5]} /><meshStandardMaterial color="#4d7047" roughness={.9} />
    </mesh>)}
  </group>
}

function StreetLamp({ position }: { position: [number, number, number] }) {
  return <group position={position}>
    <mesh position={[0, 2.8, 0]} castShadow><cylinderGeometry args={[.07, .11, 5.6, 8]} /><meshStandardMaterial color="#272b29" /></mesh>
    <mesh position={[.45, 5.5, 0]} castShadow><boxGeometry args={[1, .12, .12]} /><meshStandardMaterial color="#272b29" /></mesh>
    <mesh position={[.9, 5.38, 0]}><sphereGeometry args={[.18, 12, 8]} /><meshStandardMaterial color="#ffd89a" emissive="#ffd89a" emissiveIntensity={2} /></mesh>
  </group>
}

function Car({ position, color = '#5e1f20', direction = 0 }: { position: [number, number, number], color?: string, direction?: number }) {
  return <group position={position} rotation={[0, direction, 0]}>
    <mesh position={[0, .55, 0]} castShadow><boxGeometry args={[1.8, .55, 3.8]} /><meshStandardMaterial color={color} metalness={.45} roughness={.35} /></mesh>
    <mesh position={[0, 1.05, -.15]} castShadow><boxGeometry args={[1.55, .65, 2]} /><meshStandardMaterial color="#1b2526" metalness={.3} roughness={.25} /></mesh>
    {[-.85, .85].map(x => [-1.15, 1.15].map(z => <mesh key={`${x}-${z}`} position={[x, .28, z]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[.38, .38, .18, 16]} /><meshStandardMaterial color="#171817" roughness={.8} /></mesh>))}
  </group>
}

function Person({ position, shirt = '#7a4332', rotation = 0 }: { position: [number, number, number], shirt?: string, rotation?: number }) {
  return <group position={position} rotation={[0, rotation, 0]}>
    <mesh position={[0, 1.45, 0]} castShadow><sphereGeometry args={[.24, 12, 10]} /><meshStandardMaterial color="#8f654d" roughness={.8} /></mesh>
    <mesh position={[0, .88, 0]} castShadow><capsuleGeometry args={[.27, .65, 4, 8]} /><meshStandardMaterial color={shirt} roughness={.9} /></mesh>
    <mesh position={[-.16, .25, 0]}><capsuleGeometry args={[.09, .55, 3, 6]} /><meshStandardMaterial color="#302d29" /></mesh>
    <mesh position={[.16, .25, 0]}><capsuleGeometry args={[.09, .55, 3, 6]} /><meshStandardMaterial color="#302d29" /></mesh>
  </group>
}

function Lucas() {
  const group = useRef<THREE.Group>(null)
  const keys = useMemo(() => new Set<string>(), [])
  const velocity = useRef(new THREE.Vector3())
  const yaw = useRef(Math.PI)
  const { camera } = useThree()
  const started = useGame((s) => s.started)

  useEffect(() => {
    const down = (e: KeyboardEvent) => keys.add(e.code)
    const up = (e: KeyboardEvent) => keys.delete(e.code)
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up) }
  }, [keys])

  useFrame((_, delta) => {
    if (!group.current || !started) return
    const speed = keys.has('ShiftLeft') ? 8.2 : 5
    let mx = 0, mz = 0
    if (keys.has('KeyW') || keys.has('ArrowUp')) mz -= 1
    if (keys.has('KeyS') || keys.has('ArrowDown')) mz += 1
    if (keys.has('KeyA') || keys.has('ArrowLeft')) mx -= 1
    if (keys.has('KeyD') || keys.has('ArrowRight')) mx += 1
    if (keys.has('KeyQ')) yaw.current += delta * 1.8
    if (keys.has('KeyE')) yaw.current -= delta * 1.8

    const moving = mx !== 0 || mz !== 0
    const forward = new THREE.Vector3(-Math.sin(yaw.current), 0, -Math.cos(yaw.current))
    const right = new THREE.Vector3(Math.cos(yaw.current), 0, -Math.sin(yaw.current))
    const dir = forward.multiplyScalar(-mz).add(right.multiplyScalar(mx)).normalize()

    if (moving) {
      velocity.current.lerp(dir.multiplyScalar(speed), 1 - Math.exp(-12 * delta))
      group.current.position.addScaledVector(velocity.current, delta)
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, Math.atan2(dir.x, dir.z), 1 - Math.exp(-10 * delta))
    } else {
      velocity.current.lerp(new THREE.Vector3(), 1 - Math.exp(-10 * delta))
    }

    const p = group.current.position
    p.x = THREE.MathUtils.clamp(p.x, -28, 28)
    p.z = THREE.MathUtils.clamp(p.z, -35, 35)
    useGame.getState().setPosition([p.x, p.y, p.z])
    useGame.getState().setVitals(100, keys.has('ShiftLeft') && moving ? Math.max(0, useGame.getState().stamina - delta * 12) : Math.min(100, useGame.getState().stamina + delta * 8))

    const target = new THREE.Vector3(p.x, p.y + 1.8, p.z)
    const cameraOffset = new THREE.Vector3(Math.sin(yaw.current) * 8.8, 6.8, Math.cos(yaw.current) * 8.8)
    const desired = target.clone().add(cameraOffset)
    camera.position.lerp(desired, 1 - Math.exp(-5 * delta))
    camera.lookAt(target)
  })

  return <group ref={group} position={[0, 0, 7]}>
    <mesh position={[0, 1.55, 0]} castShadow><capsuleGeometry args={[.28, .58, 5, 10]} /><meshStandardMaterial color="#1d3b43" roughness={.7} /></mesh>
    <mesh position={[0, 2.15, 0]} castShadow><sphereGeometry args={[.29, 16, 12]} /><meshStandardMaterial color="#9b755a" roughness={.75} /></mesh>
    <mesh position={[0, 1.95, -.07]} castShadow><boxGeometry args={[.62, .16, .3]} /><meshStandardMaterial color="#1b1a18" /></mesh>
    <mesh position={[0, .72, 0]} castShadow><boxGeometry args={[.75, .12, .38]} /><meshStandardMaterial color="#25292c" /></mesh>
    <mesh position={[-.2, .38, 0]} castShadow><capsuleGeometry args={[.11, .62, 4, 7]} /><meshStandardMaterial color="#24272a" /></mesh>
    <mesh position={[.2, .38, 0]} castShadow><capsuleGeometry args={[.11, .62, 4, 7]} /><meshStandardMaterial color="#24272a" /></mesh>
  </group>
}

function MovingTraffic() {
  const group = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (!group.current) return
    group.current.children.forEach((car, i) => {
      car.position.z += delta * (i % 2 ? 2.2 : -2.8)
      if (car.position.z > 34) car.position.z = -34
      if (car.position.z < -34) car.position.z = 34
    })
  })
  return <group ref={group}>
    <Car position={[-6, 0, 8]} color="#b79b63" />
    <Car position={[6, 0, -12]} color="#263a44" direction={Math.PI} />
    <Car position={[-16, 0, -20]} color="#6d2d28" />
  </group>
}

function City() {
  return <>
    <color attach="background" args={['#9eb9c0']} />
    <fog attach="fog" args={['#9eb9c0', 38, 82]} />
    <ambientLight intensity={1.1} />
    <hemisphereLight args={['#dbeaf0', '#4b3a2c', 1.1]} />
    <directionalLight position={[20, 32, 10]} intensity={2.2} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-40} shadow-camera-right={40} shadow-camera-top={40} shadow-camera-bottom={-40} />
    <Sky sunPosition={[40, 18, 20]} turbidity={6} rayleigh={1.5} mieCoefficient={.008} mieDirectionalG={.7} />

    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[90, 90]} /><meshStandardMaterial color="#a99c7c" roughness={1} /></mesh>
    {[-24, -12, 12, 24].map(x => <mesh key={`roadx-${x}`} position={[x, .012, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[6.8, 90]} /><meshStandardMaterial color="#343938" roughness={.95} /></mesh>)}
    {[-24, -12, 12, 24].map(z => <mesh key={`roadz-${z}`} position={[0, .014, z]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[90, 6.8]} /><meshStandardMaterial color="#343938" roughness={.95} /></mesh>)}

    {[-36, -18, 18, 36].map(z => [-36, -18, 18, 36].map(x => <mesh key={`side-${x}-${z}`} position={[x, .025, z]}><boxGeometry args={[8, .05, 8]} /><meshStandardMaterial color="#c2b89b" /></mesh>))}

    <Building position={[0, 4.5, -18]} size={[10, 9, 10]} color="#9a7b61" accent="#91a69a" />
    <Building position={[-18, 5.5, 0]} size={[11, 11, 10]} color="#777b70" accent="#a0aaa0" />
    <Building position={[18, 3.8, 0]} size={[10, 7.6, 10]} color="#a08c76" accent="#b3b3a1" />
    <Building position={[0, 7, 18]} size={[12, 14, 11]} color="#77736a" accent="#9ba4a2" />
    <Building position={[-18, 3.2, -18]} size={[9, 6.4, 9]} color="#8e8a78" />
    <Building position={[18, 4.2, -18]} size={[10, 8.4, 9]} color="#9b6d55" />
    <Building position={[-18, 4.8, 18]} size={[9, 9.6, 9]} color="#6c7a73" />
    <Building position={[18, 6, 18]} size={[10, 12, 10]} color="#847669" />

    {[-30, -6, 6, 30].map(x => [-30, -6, 6, 30].map(z => <Palm key={`p-${x}-${z}`} position={[x, 0, z]} />))}
    {[[-8, -8], [8, -8], [-8, 8], [8, 8], [-20, -8], [20, 8]].map(([x,z], i) => <StreetLamp key={i} position={[x, 0, z]} />)}

    <Person position={[-8, 0, 3]} shirt="#72594d" rotation={.5} />
    <Person position={[9, 0, 9]} shirt="#b7a35f" rotation={-1} />
    <Person position={[14, 0, -7]} shirt="#526f72" rotation={2} />
    <Person position={[-14, 0, 15]} shirt="#8e6a55" rotation={1.4} />
    <MovingTraffic />
    <Lucas />
    <ContactShadows position={[0, .02, 0]} opacity={.45} scale={70} blur={2.2} far={12} />
  </>
}

function StartScreen() {
  const setStarted = useGame((s) => s.setStarted)
  return <div className="start-screen">
    <div className="ash" />
    <div className="start-card">
      <div className="kicker">PORTO DOURADO · 06:42</div>
      <h1>CIDADE<br/><span>DE CINZAS</span></h1>
      <p>O que começa como dívida vira guerra de território.</p>
      <button onClick={() => setStarted(true)}>INICIAR CAMPANHA</button>
      <button className="secondary" onClick={() => setStarted(true)}>CONTINUAR</button>
    </div>
  </div>
}

function HUD() {
  const { position, health, stamina, cash } = useGame()
  const mapX = 50 + position[0] * 1.35
  const mapY = 50 + position[2] * 1.35
  return <div className="hud">
    <div className="top-left">
      <div className="district">BAIRRO DAS AGUAS</div>
      <div className="mission"><span>OBJETIVO</span><b>Encontre Marina no porto</b><small>420 m</small></div>
    </div>
    <div className="vitals">
      <div className="portrait"><div className="face">LF</div></div>
      <div className="bars">
        <div className="health"><i style={{ width: `${health}%` }} /></div>
        <div className="stamina"><i style={{ width: `${stamina}%` }} /></div>
      </div>
    </div>
    <div className="cash">R$ {cash.toLocaleString('pt-BR')}</div>
    <div className="minimap">
      <div className="map-grid"><i style={{ left: `${Math.max(6, Math.min(94, mapX))}%`, top: `${Math.max(6, Math.min(94, mapY))}%` }} /></div>
      <div className="compass">N</div>
    </div>
    <div className="weapon"><span>17</span><small>/ 72</small><b>PISTOLA .40</b></div>
  </div>
}

function MobileControls() {
  const press = (code: string, down: boolean) => window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }))
  return <div className="mobile-controls">
    <div className="stick">
      <button onPointerDown={() => press('KeyW', true)} onPointerUp={() => press('KeyW', false)}>▲</button>
      <button onPointerDown={() => press('KeyA', true)} onPointerUp={() => press('KeyA', false)}>◀</button>
      <button onPointerDown={() => press('KeyS', true)} onPointerUp={() => press('KeyS', false)}>▼</button>
      <button onPointerDown={() => press('KeyD', true)} onPointerUp={() => press('KeyD', false)}>▶</button>
    </div>
  </div>
}

export default function App() {
  const started = useGame((s) => s.started)
  return <main>
    {!started && <StartScreen />}
    <Canvas shadows camera={{ position: [8, 6, 14], fov: 48 }} gl={{ antialias: true }} dpr={[1, 1.5]}>
      <City />
    </Canvas>
    {started && <HUD />}
    {started && <MobileControls />}
  </main>
}
