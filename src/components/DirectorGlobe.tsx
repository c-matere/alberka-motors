import { useEffect, useRef } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { geoContains, geoInterpolate } from 'd3-geo';
import { feature } from 'topojson-client';
import landTopology from 'world-atlas/land-110m.json';
import { getCargoShipBinary } from '../services/heavyAssetCache';

type LandFeature = ReturnType<typeof feature>;
const LAND = feature(landTopology as Parameters<typeof feature>[0], 'land') as LandFeature;

const MOMBASA: [number, number] = [39.66, -4.04];
const SOURCE_MARKETS = [
  { origin: [139.64, 35.45] as [number, number], phase: 0.06 },
  { origin: [-1.4, 50.9] as [number, number], phase: 0.34 },
  { origin: [9.99, 53.55] as [number, number], phase: 0.61 },
  { origin: [100.88, 13.1] as [number, number], phase: 0.83 },
];

function surfacePoint(lonLat: [number, number], radius: number) {
  const [lon, lat] = lonLat;
  const lambda = THREE.MathUtils.degToRad(lon);
  const phi = THREE.MathUtils.degToRad(lat);
  return new THREE.Vector3(
    radius * Math.cos(phi) * Math.sin(lambda),
    radius * Math.sin(phi),
    radius * Math.cos(phi) * Math.cos(lambda),
  );
}

function makeRoute(origin: [number, number]) {
  const points: THREE.Vector3[] = [];
  const interpolate = geoInterpolate(origin, MOMBASA);
  for (let i = 0; i <= 64; i++) {
    const t = i / 64;
    const point = surfacePoint(interpolate(t) as [number, number], 1.225 + Math.sin(Math.PI * t) * 0.065);
    points.push(point);
  }
  return new THREE.CatmullRomCurve3(points, false, 'centripetal');
}

function makeShipPlaceholder() {
  const ship = new THREE.Group();
  const hull = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.035, 0.085),
    new THREE.MeshStandardMaterial({ color: 0x18212e, roughness: 0.62 }),
  );
  hull.position.y = -0.01;
  ship.add(hull);

  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.045, 0.07),
    new THREE.MeshStandardMaterial({ color: 0xf7f7f7, roughness: 0.8 }),
  );
  deck.position.set(-0.015, 0.03, 0);
  ship.add(deck);

  const containerGeometry = new THREE.BoxGeometry(0.052, 0.04, 0.064);
  const containerMaterials = [
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.72 }),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72 }),
    new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.72 }),
  ];
  [-0.07, -0.012, 0.046].forEach((x, i) => {
    const container = new THREE.Mesh(containerGeometry, containerMaterials[i]);
    container.position.set(x, 0.072, 0);
    ship.add(container);
  });
  return ship;
}

/** Schematic globe connecting the four sourcing markets to Mombasa. */
export function DirectorGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<THREE.Group | null>(null);
  const dragRef = useRef({ active: false, x: 0, y: 0, rotX: 0, rotY: 0 });
  const interactionRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0xffffff, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
    camera.position.set(0, 0, 4.05);

    const ambient = new THREE.AmbientLight(0xffffff, 1.25);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.25);
    keyLight.position.set(-2, 2.5, 4);
    const rimLight = new THREE.DirectionalLight(0x8792aa, 1.4);
    rimLight.position.set(2, -1, -3);
    scene.add(ambient, keyLight, rimLight);

    const globe = new THREE.Group();
    sceneRef.current = globe;
    scene.add(globe);

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.2, 48, 36),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, metalness: 0.02 }),
    );
    globe.add(sphere);

    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.224, 48, 36),
      new THREE.MeshBasicMaterial({ color: 0x9ca3af, side: THREE.BackSide, transparent: true, opacity: 0.08 }),
    );
    globe.add(atmosphere);

    // Fine dark graticule lines hold the sphere's shape without competing with the red routes.
    const gridMaterial = new THREE.LineBasicMaterial({ color: 0x9ca3af, transparent: true, opacity: 0.46 });
    for (let lat = -60; lat <= 60; lat += 30) {
      const points: THREE.Vector3[] = [];
      for (let lon = -180; lon <= 180; lon += 4) points.push(surfacePoint([lon, lat], 1.204));
      globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), gridMaterial));
    }
    for (let lon = -150; lon <= 180; lon += 30) {
      const points: THREE.Vector3[] = [];
      for (let lat = -88; lat <= 88; lat += 4) points.push(surfacePoint([lon, lat], 1.204));
      globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), gridMaterial));
    }

    // Build a Natural Earth land lattice once; the dot cloud rotates with the globe.
    const landPositions: number[] = [];
    for (let lat = -84; lat <= 84; lat += 3) {
      for (let lon = -180; lon < 180; lon += 3) {
        if (!geoContains(LAND, [lon, lat])) continue;
        const point = surfacePoint([lon, lat], 1.208);
        landPositions.push(point.x, point.y, point.z);
      }
    }
    const landGeometry = new THREE.BufferGeometry();
    landGeometry.setAttribute('position', new THREE.Float32BufferAttribute(landPositions, 3));
    const landDots = new THREE.Points(
      landGeometry,
      new THREE.PointsMaterial({ color: 0x08090c, size: 0.015, transparent: true, opacity: 0.98, sizeAttenuation: true }),
    );
    globe.add(landDots);

    const lanes = SOURCE_MARKETS.map((market) => {
      const curve = makeRoute(market.origin);
      const geometry = new THREE.TubeGeometry(curve, 100, 0.0048, 5, false);
      const glow = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 100, 0.013, 5, false),
        new THREE.MeshBasicMaterial({ color: 0xdc2626, transparent: true, opacity: 0.2 }),
      );
      const line = new THREE.Mesh(
        geometry,
        new THREE.MeshBasicMaterial({ color: 0xff343f, transparent: true, opacity: 0.95 }),
      );
      globe.add(glow, line);
      for (const endpoint of [market.origin, MOMBASA]) {
        const marker = new THREE.Mesh(
          new THREE.SphereGeometry(0.018, 12, 10),
          new THREE.MeshBasicMaterial({ color: 0xff343f }),
        );
        marker.position.copy(surfacePoint(endpoint, 1.233));
        globe.add(marker);
      }
      return { curve, phase: market.phase };
    });

    const shipGroup = new THREE.Group();
    globe.add(shipGroup);
    const ships = lanes.map((lane) => {
      const fallback = makeShipPlaceholder();
      shipGroup.add(fallback);
      return { object: fallback, fallback, curve: lane.curve, phase: lane.phase };
    });
    let disposed = false;
    void getCargoShipBinary()
      .then((binary) => new GLTFLoader().parseAsync(binary, '/models/'))
      .then((gltf) => {
        if (disposed) return;
        gltf.scene.updateMatrixWorld(true);
        const bounds = new THREE.Box3().setFromObject(gltf.scene);
        const center = bounds.getCenter(new THREE.Vector3());
        const scale = 0.0028;
        for (const shipTrack of ships) {
          const modelShip = new THREE.Group();
          const model = gltf.scene.clone(true);
          model.scale.setScalar(scale);
          model.position.copy(center).multiplyScalar(-scale);
          modelShip.add(model);
          shipGroup.add(modelShip);
          shipTrack.fallback.visible = false;
          shipTrack.object = modelShip;
        }
      })
      .catch((error) => console.warn('Cargo ship model could not be loaded.', error));

    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    });
    resize.observe(canvas);

    let frame = 0;
    let previous = 0;
    let elapsed = 0;
    let renderAccumulator = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animate = (time: number) => {
      const delta = Math.min((time - (previous || time)) / 1000, 0.05);
      previous = time;
      renderAccumulator += delta;
      if (renderAccumulator < 1 / 30) {
        frame = requestAnimationFrame(animate);
        return;
      }
      const step = renderAccumulator;
      renderAccumulator = 0;
      if (!reducedMotion) elapsed += step;
      if (!reducedMotion && !dragRef.current.active && time - interactionRef.current > 2200) {
        globe.rotation.y += step * 0.075;
      }
      for (const ship of ships) {
        const t = (elapsed / 22 + ship.phase) % 1;
        const point = ship.curve.getPointAt(t);
        const radial = point.clone().normalize();
        const forward = ship.curve.getTangentAt(t).addScaledVector(radial, -ship.curve.getTangentAt(t).dot(radial)).normalize();
        const side = forward.clone().cross(radial).normalize();
        ship.object.position.copy(point);
        ship.object.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(forward, radial, side));
      }
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            for (const value of Object.values(material)) {
              if (value instanceof THREE.Texture) value.dispose();
            }
            material.dispose();
          });
        }
      });
      renderer.dispose();
      sceneRef.current = null;
    };
  }, []);

  function onPointerDown(event: PointerEvent<HTMLCanvasElement>) {
    const globe = sceneRef.current;
    if (!globe) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { active: true, x: event.clientX, y: event.clientY, rotX: globe.rotation.x, rotY: globe.rotation.y };
    interactionRef.current = performance.now();
  }

  function onPointerMove(event: PointerEvent<HTMLCanvasElement>) {
    if (!dragRef.current.active || !sceneRef.current) return;
    sceneRef.current.rotation.y = dragRef.current.rotY + (event.clientX - dragRef.current.x) * 0.006;
    sceneRef.current.rotation.x = THREE.MathUtils.clamp(dragRef.current.rotX + (event.clientY - dragRef.current.y) * 0.004, -0.72, 0.72);
    interactionRef.current = performance.now();
  }

  function onPointerUp(event: PointerEvent<HTMLCanvasElement>) {
    dragRef.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    interactionRef.current = performance.now();
  }

  function onKeyDown(event: KeyboardEvent<HTMLCanvasElement>) {
    const globe = sceneRef.current;
    if (!globe) return;
    const step = event.shiftKey ? 0.3 : 0.12;
    if (event.key === 'ArrowLeft') globe.rotation.y -= step;
    else if (event.key === 'ArrowRight') globe.rotation.y += step;
    else if (event.key === 'ArrowUp') globe.rotation.x = THREE.MathUtils.clamp(globe.rotation.x - step, -0.72, 0.72);
    else if (event.key === 'ArrowDown') globe.rotation.x = THREE.MathUtils.clamp(globe.rotation.x + step, -0.72, 0.72);
    else return;
    event.preventDefault();
    interactionRef.current = performance.now();
  }

  return (
    <canvas
      ref={canvasRef}
      role="group"
      aria-label="Interactive globe showing the sourcing network to Mombasa, Kenya. Drag to rotate, or use the arrow keys."
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      className="block h-full w-full cursor-grab touch-none outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
    />
  );
}
