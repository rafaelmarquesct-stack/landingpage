import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface BrainZone {
  label: string;
  phrase: string;
  color: string;
  position: THREE.Vector3;
}

const BRAIN_ZONES: BrainZone[] = [
  { label: 'Procrastinação', phrase: 'Você não procrastina. Seu cérebro aprendeu a fugir da dor.', color: '#FF6B6B', position: new THREE.Vector3(1.2, 0.8, 0.5) },
  { label: 'Trauma', phrase: 'Seu trauma ainda está tomando decisões por você — sem você perceber.', color: '#FF8E3C', position: new THREE.Vector3(-1.3, 0.5, 0.3) },
  { label: 'Ansiedade', phrase: 'Seu corpo lembra de tudo que sua mente tenta esquecer.', color: '#FFD93D', position: new THREE.Vector3(0.3, 1.4, 0.6) },
  { label: 'Autoestima', phrase: 'O problema não é falta de força. É programação emocional.', color: '#A855F7', position: new THREE.Vector3(-0.8, -0.9, 0.7) },
  { label: 'Sabotagem', phrase: 'Você sabota porque parte de você acredita que não merece.', color: '#00D4FF', position: new THREE.Vector3(1.0, -0.7, 0.4) },
  { label: 'Medo', phrase: 'O medo não é inimigo. É um mapa do que precisa ser transformado.', color: '#F59E0B', position: new THREE.Vector3(-0.2, -1.3, 0.5) },
  { label: 'Vícios', phrase: 'Vícios emocionais são soluções criativas para dores não resolvidas.', color: '#EC4899', position: new THREE.Vector3(1.4, 0.1, 0.3) },
  { label: 'Crenças', phrase: 'Suas crenças limitantes foram instaladas antes dos 7 anos de idade.', color: '#10B981', position: new THREE.Vector3(-1.1, 0.9, 0.6) },
];

interface TooltipState {
  visible: boolean;
  zone: BrainZone | null;
  x: number;
  y: number;
}

export default function NeuralBrain() {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frameRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const clockRef = useRef(new THREE.Clock());
  const particlesRef = useRef<THREE.Points | null>(null);
  const nodesRef = useRef<THREE.Mesh[]>([]);
  const linesRef = useRef<THREE.LineSegments | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState>({ visible: false, zone: null, x: 0, y: 0 });
  const [activeZone, setActiveZone] = useState<string | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;
    const W = container.clientWidth;
    const H = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
    camera.position.set(0, 0, 5);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);
    const pointLight1 = new THREE.PointLight(0x00D4FF, 2, 20);
    pointLight1.position.set(3, 3, 3);
    scene.add(pointLight1);
    const pointLight2 = new THREE.PointLight(0xA855F7, 1.5, 20);
    pointLight2.position.set(-3, -3, 3);
    scene.add(pointLight2);

    // ── Brain-shaped neural network ──
    const nodePositions: THREE.Vector3[] = [];
    // Core nodes arranged in brain-like ellipsoid shape
    for (let i = 0; i < 180; i++) {
      const phi = Math.acos(1 - 2 * (i + 0.5) / 180);
      const theta = Math.sqrt(180 * Math.PI) * phi;
      const r = 1.6 + (Math.random() - 0.5) * 0.5;
      const scaleX = 1.3, scaleY = 1.0, scaleZ = 0.9;
      nodePositions.push(new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * r * scaleX,
        Math.cos(phi) * r * scaleY,
        Math.sin(phi) * Math.sin(theta) * r * scaleZ,
      ));
    }
    // Inner nodes
    for (let i = 0; i < 80; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const r = Math.random() * 1.1;
      nodePositions.push(new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * r * 1.2,
        Math.cos(phi) * r * 0.9,
        Math.sin(phi) * Math.sin(theta) * r * 0.8,
      ));
    }

    // Node meshes
    const nodes: THREE.Mesh[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.025, 8, 8);
    nodePositions.forEach((pos) => {
      const hue = Math.random();
      const color = hue < 0.5 ? new THREE.Color(0x00D4FF) : new THREE.Color(0xA855F7);
      const mat = new THREE.MeshPhongMaterial({ color, emissive: color, emissiveIntensity: 0.6, transparent: true, opacity: 0.7 + Math.random() * 0.3 });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.copy(pos);
      scene.add(mesh);
      nodes.push(mesh);
    });
    nodesRef.current = nodes;

    // Connection lines
    const linePositions: number[] = [];
    const lineColors: number[] = [];
    const maxDist = 0.8;
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < maxDist && Math.random() > 0.7) {
          linePositions.push(...nodePositions[i].toArray(), ...nodePositions[j].toArray());
          const alpha = 0.1 + Math.random() * 0.2;
          lineColors.push(0, 0.83, 1, alpha, 0, 0.83, 1, alpha);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    lineGeo.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 4));
    const lineMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.35 });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);
    linesRef.current = lines;

    // Brain zone indicator nodes
    const zoneNodes: THREE.Mesh[] = [];
    BRAIN_ZONES.forEach((zone) => {
      const geo = new THREE.SphereGeometry(0.12, 16, 16);
      const mat = new THREE.MeshPhongMaterial({
        color: new THREE.Color(zone.color),
        emissive: new THREE.Color(zone.color),
        emissiveIntensity: 0.8,
        transparent: true,
        opacity: 0.9,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(zone.position);
      mesh.userData = { zone };
      scene.add(mesh);
      zoneNodes.push(mesh);
    });

    // Outer glow sphere
    const glowGeo = new THREE.SphereGeometry(1.9, 32, 32);
    const glowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x00D4FF),
      transparent: true,
      opacity: 0.03,
      side: THREE.BackSide,
    });
    const glowSphere = new THREE.Mesh(glowGeo, glowMat);
    scene.add(glowSphere);

    // Floating particles
    const particleCount = 300;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 8;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 4 - 2;
      const isBlue = Math.random() > 0.5;
      pColors[i * 3] = isBlue ? 0 : 0.66;
      pColors[i * 3 + 1] = isBlue ? 0.83 : 0.33;
      pColors[i * 3 + 2] = isBlue ? 1 : 0.97;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.Float32BufferAttribute(pPositions, 3));
    particleGeo.setAttribute('color', new THREE.Float32BufferAttribute(pColors, 3));
    const particleMat = new THREE.PointsMaterial({ size: 0.03, vertexColors: true, transparent: true, opacity: 0.6 });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    particlesRef.current = particles;

    // Raycaster for zone interaction
    const raycaster = new THREE.Raycaster();
    const mouse2D = new THREE.Vector2();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: ((e.clientX - rect.left) / W) * 2 - 1,
        y: -((e.clientY - rect.top) / H) * 2 + 1,
      };
      mouse2D.set(mouseRef.current.x, mouseRef.current.y);
      raycaster.setFromCamera(mouse2D, camera);
      const hits = raycaster.intersectObjects(zoneNodes);
      if (hits.length > 0) {
        const zone = hits[0].object.userData.zone as BrainZone;
        setTooltip({ visible: true, zone, x: e.clientX - rect.left, y: e.clientY - rect.top });
        setActiveZone(zone.label);
        container.style.cursor = 'pointer';
      } else {
        setTooltip(t => ({ ...t, visible: false }));
        setActiveZone(null);
        container.style.cursor = 'default';
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: ((e.touches[0].clientX - rect.left) / W) * 2 - 1,
        y: -((e.touches[0].clientY - rect.top) / H) * 2 + 1,
      };
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('touchmove', handleTouchMove, { passive: true });

    // Resize
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      const t = clockRef.current.getElapsedTime();

      // Smooth rotation toward mouse
      const targetRotX = mouseRef.current.y * 0.3;
      const targetRotY = mouseRef.current.x * 0.4;
      lines.rotation.x += (targetRotX - lines.rotation.x) * 0.05;
      lines.rotation.y += (targetRotY + t * 0.06 - lines.rotation.y) * 0.05;
      nodes.forEach(n => {
        n.rotation.x = lines.rotation.x;
        n.rotation.y = lines.rotation.y;
      });
      zoneNodes.forEach(n => {
        n.rotation.x = lines.rotation.x;
        n.rotation.y = lines.rotation.y;
      });
      glowSphere.rotation.y = lines.rotation.y;

      // Particle drift
      particles.rotation.y = t * 0.02;
      particles.rotation.x = Math.sin(t * 0.01) * 0.1;

      // Pulsing zone nodes
      zoneNodes.forEach((n, i) => {
        const mat = n.material as THREE.MeshPhongMaterial;
        mat.emissiveIntensity = 0.5 + 0.5 * Math.sin(t * 2 + i * 0.8);
        const s = 1 + 0.12 * Math.sin(t * 1.5 + i);
        n.scale.setScalar(activeZone === (n.userData.zone as BrainZone).label ? 1.4 : s);
      });

      // Pulse main nodes
      nodes.forEach((n, i) => {
        const mat = n.material as THREE.MeshPhongMaterial;
        mat.opacity = 0.4 + 0.4 * Math.sin(t * 1.2 + i * 0.3);
      });

      // Glow pulse
      (glowSphere.material as THREE.MeshBasicMaterial).opacity = 0.02 + 0.02 * Math.sin(t * 0.8);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameRef.current);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <div ref={mountRef} className="w-full h-full" />

      {/* Zone labels */}
      <div className="absolute inset-0 pointer-events-none">
        {BRAIN_ZONES.slice(0, 4).map((zone, i) => (
          <div
            key={zone.label}
            className="absolute font-mono-custom text-xs px-2 py-1 rounded-full opacity-70 border"
            style={{
              color: zone.color,
              borderColor: zone.color + '40',
              background: zone.color + '10',
              top: `${[15, 25, 65, 75][i]}%`,
              [i % 2 === 0 ? 'left' : 'right']: `${[8, 5, 6, 7][i]}%`,
              animation: `neural-pulse ${2 + i * 0.3}s ease-in-out infinite`,
            }}
          >
            {zone.label}
          </div>
        ))}
      </div>

      {/* Tooltip */}
      {tooltip.visible && tooltip.zone && (
        <div
          className="brain-tooltip absolute pointer-events-none z-50 transition-all duration-300"
          style={{
            left: Math.min(tooltip.x + 20, (mountRef.current?.clientWidth || 400) - 300),
            top: Math.max(tooltip.y - 60, 10),
          }}
        >
          <div className="font-mono-custom text-xs mb-2" style={{ color: tooltip.zone.color }}>
            ◉ {tooltip.zone.label.toUpperCase()}
          </div>
          <p className="text-white/90 text-sm leading-relaxed font-light italic">
            "{tooltip.zone.phrase}"
          </p>
        </div>
      )}

      {/* Instruction hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <p className="font-mono-custom text-xs text-white/30">
          ◈ mova o cursor sobre o cérebro
        </p>
      </div>
    </div>
  );
}
