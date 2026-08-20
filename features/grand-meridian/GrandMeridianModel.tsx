"use client";

import { Canvas, type ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import styles from "./GrandMeridianModel.module.css";

type Era = "1987" | "2026";
type Quality = "high" | "low";

type Hotspot = {
  id: string;
  roomId: string;
  episode: number;
  position: [number, number, number];
  label: string;
  title: string;
  finding: string;
  href: string;
  recordLabel: string;
};

const rooms = [
  { id: "auditorium", name: "Auditorium", episode: 1, note: "The audience chamber and primary approach to the stage." },
  { id: "stage", name: "Stage", episode: 1, note: "Matthew Vale's body is discovered here in Episode 1." },
  { id: "backstage", name: "Backstage", episode: 1, note: "Service access behind the interrupted performance.", image: "/locations/grand-meridian-backstage-v1.jpeg" },
  { id: "dressing-rooms", name: "Dressing Rooms", episode: 2, note: "Rooms used by the company before the Night of Ashes." },
  { id: "costume-vault", name: "Costume Vault", episode: 2, note: "A sealed collection of costumes, roles and production records.", image: "/locations/costume-vault-v1.jpeg" },
  { id: "service-tunnels", name: "Service Tunnels", episode: 3, note: "The official plans understate their depth and reach." },
  { id: "mirror-hall", name: "Mirror Hall", episode: 3, note: "A chamber beneath the stage absent from the public plan.", image: "/locations/mirror-hall-v2.jpeg" },
  { id: "room-17", name: "Room 17", episode: 5, note: "Its measured position extends beyond the official foundation.", image: "/locations/room-17-v1.jpeg" },
];

const hotspots: Hotspot[] = [
  {
    id: "vale-watch",
    roomId: "backstage",
    episode: 1,
    position: [0, 2.8, 5.2],
    label: "Stopped watch",
    title: "Matthew Vale's Pocket Watch",
    finding: "The mechanism stopped at 23:17. The backstage power log records no surge at that time.",
    href: "/artifacts/pocket-watch",
    recordLabel: "Open artifact record",
  },
  {
    id: "vault-mask",
    roomId: "costume-vault",
    episode: 2,
    position: [-6.2, -.55, 4.25],
    label: "Charred mask",
    title: "The Unlisted Mask",
    finding: "The mask carries fire damage, but the vault inventory marks its drawer as empty before the Night of Ashes.",
    href: "/artifacts/charred-mask",
    recordLabel: "Open artifact record",
  },
  {
    id: "mirror-photo",
    roomId: "mirror-hall",
    episode: 3,
    position: [4.3, -.35, 3.7],
    label: "Altered photograph",
    title: "The Reflection That Should Not Exist",
    finding: "The archived print shows a figure only in the mirror. Other copies preserve the room but not the reflection.",
    href: "/artifacts/missing-photograph",
    recordLabel: "Open photograph record",
  },
  {
    id: "room-17-measurement",
    roomId: "room-17",
    episode: 5,
    position: [10.25, -.15, 2.4],
    label: "Foundation discrepancy",
    title: "Revision 12B",
    finding: "The interior measurement crosses the registered foundation boundary by 2.6 meters. Revision 13 removes the room.",
    href: "/documents/property-survey-room-17",
    recordLabel: "Open municipal survey",
  },
];

const discoveryStorageKey = "harlequin:grand-meridian:discoveries";

const cameraViews: Record<string, { position: [number, number, number]; target: [number, number, number] }> = {
  auditorium: { position: [10, 7, 12], target: [0, 1, 0] },
  stage: { position: [10, 7, 13], target: [0, 1.4, 3.4] },
  backstage: { position: [10, 8, 15], target: [0, 2.4, 5] },
  "dressing-rooms": { position: [15, 6, 13], target: [6.9, 1.2, 3.6] },
  "costume-vault": { position: [3, 4, 13], target: [-6.2, -1, 4.3] },
  "service-tunnels": { position: [9, 3, 10], target: [0, -1.2, 1] },
  "mirror-hall": { position: [13, 4, 9], target: [4.3, -.6, 3.7] },
  "room-17": { position: [2, 5, 14], target: [11.1, -.4, 2.4] },
};

const overview = { position: [16, 13, 19] as const, target: [0, -.2, 0] as const };

function CameraDirector({ selected, reset }: { selected: string | null; reset: number }) {
  const { camera, controls } = useThree();
  const destinationPosition = useRef(new THREE.Vector3(...overview.position));
  const destinationTarget = useRef(new THREE.Vector3(...overview.target));
  const moving = useRef(true);

  useEffect(() => {
    const view = selected ? cameraViews[selected] ?? overview : overview;
    destinationPosition.current.set(view.position[0], view.position[1], view.position[2]);
    destinationTarget.current.set(view.target[0], view.target[1], view.target[2]);
    moving.current = true;
  }, [selected, reset]);

  useFrame((_, delta) => {
    if (!moving.current) return;
    const orbit = controls as unknown as { target: THREE.Vector3; update: () => void } | null;
    if (!orbit) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const amount = reducedMotion ? 1 : 1 - Math.exp(-delta * 3.6);
    camera.position.lerp(destinationPosition.current, amount);
    orbit.target.lerp(destinationTarget.current, amount);
    orbit.update();
    if (camera.position.distanceTo(destinationPosition.current) < .025 && orbit.target.distanceTo(destinationTarget.current) < .025) {
      camera.position.copy(destinationPosition.current);
      orbit.target.copy(destinationTarget.current);
      orbit.update();
      moving.current = false;
    }
  });

  return null;
}

function Building({ selected, throughEpisode, era, quality, onSelect }: {
  selected: string | null;
  throughEpisode: number;
  era: Era;
  quality: Quality;
  onSelect: (room: string) => void;
}) {
  const { scene } = useGLTF("/models/grand-meridian-structural-v4.glb");
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((object) => {
      if (object instanceof THREE.Mesh) object.material = object.material.clone();
    });
    return clone;
  }, [scene]);

  useEffect(() => {
    model.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      const roomId = object.userData.roomId as string | undefined;
      const room = rooms.find(({ id }) => id === roomId);
      const variant = object.userData.variant as Era | undefined;
      const detailLevel = object.userData.detailLevel as Quality | undefined;
      const unlocked = !room || room.episode <= throughEpisode;
      const eraVisible = !variant || variant === era;
      const detailVisible = quality === "high" || detailLevel !== "high";
      object.visible = unlocked && eraVisible && detailVisible;
      const material = object.material as THREE.MeshStandardMaterial;
      material.emissive = new THREE.Color(roomId === selected ? "#b98b2d" : "#000000");
      material.emissiveIntensity = roomId === selected ? .48 : 0;
      if (roomId === "exterior") {
        material.transparent = true;
        material.opacity = era === "1987" ? .42 : .2;
        material.depthWrite = false;
        material.needsUpdate = true;
      }
    });
  }, [model, selected, throughEpisode, era, quality]);

  const selectMesh = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    const roomId = event.object.userData.roomId as string | undefined;
    if (roomId && roomId !== "exterior") onSelect(roomId);
  };

  return <primitive object={model} onClick={selectMesh} />;
}

function InvestigationHotspots({ throughEpisode, discovered, onDiscover }: {
  throughEpisode: number;
  discovered: Set<string>;
  onDiscover: (hotspot: Hotspot) => void;
}) {
  return hotspots.filter((hotspot) => hotspot.episode <= throughEpisode).map((hotspot) => (
    <Html key={hotspot.id} position={hotspot.position} center distanceFactor={14} zIndexRange={[30, 10]}>
      <button
        type="button"
        className={`${styles.hotspot} ${discovered.has(hotspot.id) ? styles.hotspotFound : ""}`}
        aria-label={`${discovered.has(hotspot.id) ? "Review" : "Investigate"}: ${hotspot.label}`}
        title={hotspot.label}
        onPointerDown={(event) => event.stopPropagation()}
        onClick={(event) => { event.stopPropagation(); onDiscover(hotspot); }}
      >
        <span aria-hidden="true" />
      </button>
    </Html>
  ));
}

export default function GrandMeridianModel({ initialEpisode = 5 }: { initialEpisode?: number }) {
  const [selected, setSelected] = useState<string | null>("stage");
  const [throughEpisode, setThroughEpisode] = useState(initialEpisode);
  const [era, setEra] = useState<Era>("2026");
  const [quality, setQuality] = useState<Quality>("high");
  const [reset, setReset] = useState(0);
  const [discovered, setDiscovered] = useState<Set<string>>(new Set());
  const [activeFinding, setActiveFinding] = useState<Hotspot | null>(null);
  const selectedRoom = rooms.find(({ id }) => id === selected);

  useEffect(() => {
    const device = navigator as Navigator & { deviceMemory?: number };
    if ((device.hardwareConcurrency ?? 8) <= 4 || (device.deviceMemory ?? 8) <= 4) {
      setQuality("low");
    }
  }, []);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(discoveryStorageKey) ?? "[]") as string[];
      setDiscovered(new Set(stored.filter((id) => hotspots.some((hotspot) => hotspot.id === id))));
    } catch {
      localStorage.removeItem(discoveryStorageKey);
    }
  }, []);

  const selectRoom = (roomId: string) => {
    setActiveFinding(null);
    setSelected(roomId);
  };

  const discover = (hotspot: Hotspot) => {
    setSelected(hotspot.roomId);
    setActiveFinding(hotspot);
    setDiscovered((current) => {
      const next = new Set(current).add(hotspot.id);
      localStorage.setItem(discoveryStorageKey, JSON.stringify([...next]));
      return next;
    });
  };

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div><span>Mercy Harbor spatial archive · GM–01</span><h1>Grand Meridian</h1></div>
        <div className={styles.headerContext}>
          <p>Architectural reconstruction. Select a volume to inspect the theater and the spaces omitted from its public plans.</p>
          <nav aria-label="Spatial archive context">
            <Link href={`/mercy-harbor?layer=story&episode=${throughEpisode}&location=grand-meridian`}>← Mercy Harbor map</Link>
            <Link href={`/story?episode=${throughEpisode}`}>Episode {throughEpisode} story file →</Link>
          </nav>
        </div>
      </header>

      <section className={styles.workspace}>
        <div className={styles.viewport} aria-label="Interactive 3D cutaway of the Grand Meridian Theater">
          <Canvas camera={{ position: [16, 13, 19], fov: 36 }} dpr={quality === "high" ? [1, 1.5] : [0.75, 1]} gl={{ antialias: quality === "high", powerPreference: "high-performance" }}>
            <color attach="background" args={["#06090c"]} />
            <fog attach="fog" args={["#06090c", 25, 48]} />
            <ambientLight intensity={era === "1987" ? 1.2 : .72} color={era === "1987" ? "#d7bd83" : "#8da0a2"} />
            <directionalLight position={[8, 14, 10]} intensity={2.2} color={era === "1987" ? "#e6bd68" : "#d5d8cf"} />
            <pointLight position={[0, 6, -2]} intensity={era === "1987" ? 35 : 8} color="#b88b36" distance={28} />
            <Suspense fallback={null}>
              <Building selected={selected} throughEpisode={throughEpisode} era={era} quality={quality} onSelect={selectRoom} />
              <InvestigationHotspots throughEpisode={throughEpisode} discovered={discovered} onDiscover={discover} />
            </Suspense>
            <gridHelper args={[38, 38, "#4b5048", "#202827"]} position={[0, -2.1, 0]} />
            <CameraDirector selected={selected} reset={reset} />
            <OrbitControls makeDefault target={[0, -.2, 0]} minDistance={12} maxDistance={42} minPolarAngle={.35} maxPolarAngle={1.48} enablePan={false} />
          </Canvas>

          <div className={styles.viewportControls}>
            <div role="group" aria-label="Theater year">
              {(["1987", "2026"] as const).map((year) => <button key={year} aria-pressed={era === year} onClick={() => setEra(year)}>{year}</button>)}
            </div>
            <button onClick={() => { setSelected(null); setReset((value) => value + 1); }}>Reset camera</button>
            <button aria-pressed={quality === "high"} onClick={() => setQuality((value) => value === "high" ? "low" : "high")}>Detail: {quality}</button>
          </div>
          <div className={styles.legend}><span className={styles.publicRoom}>Public</span><span className={styles.restricted}>Restricted</span><span className={styles.below}>Below stage</span></div>
        </div>

        <aside className={styles.sidebar}>
          <label htmlFor="episode-depth">Story knowledge</label>
          <select id="episode-depth" value={throughEpisode} onChange={(event) => { setThroughEpisode(Number(event.target.value)); setSelected(null); }}>
            {Array.from({ length: 8 }, (_, index) => <option key={index + 1} value={index + 1}>Through Episode {index + 1}</option>)}
          </select>

          <div className={styles.investigationStatus} aria-live="polite">
            <span>Investigation progress</span>
            <strong>{discovered.size} / {hotspots.length} findings</strong>
          </div>

          <nav aria-label="Grand Meridian rooms">
            {rooms.map((room) => {
              const locked = room.episode > throughEpisode;
              return <button key={room.id} disabled={locked} aria-pressed={selected === room.id} onClick={() => selectRoom(room.id)}><span>{room.name}</span><small>{locked ? `Revealed in EP ${room.episode}` : `EP ${room.episode}`}</small></button>;
            })}
          </nav>

          {activeFinding && (
            <section className={styles.finding} aria-live="polite">
              <div><span>Finding · EP {activeFinding.episode}</span><button type="button" onClick={() => setActiveFinding(null)} aria-label="Close finding">×</button></div>
              <h2>{activeFinding.title}</h2>
              <p>{activeFinding.finding}</p>
              <Link href={activeFinding.href}>{activeFinding.recordLabel} →</Link>
            </section>
          )}

          <section className={styles.roomInfo} aria-live="polite" hidden={Boolean(activeFinding)}>
            <span>{selectedRoom ? `Spatial record · EP ${selectedRoom.episode}` : "Spatial record"}</span>
            {selectedRoom?.image && <img src={selectedRoom.image} alt={`${selectedRoom.name} archival reconstruction`} />}
            <h2>{selectedRoom?.name ?? "Select a room"}</h2>
            <p>{selectedRoom?.note ?? "Choose an unlocked volume in the model or room index."}</p>
            {selectedRoom?.id === "room-17" && <strong>Measured anomaly: 2.6 m beyond foundation boundary.</strong>}
          </section>
        </aside>
      </section>
    </main>
  );
}

useGLTF.preload("/models/grand-meridian-structural-v4.glb");
