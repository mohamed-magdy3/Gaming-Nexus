import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isCharging, setIsCharging] = useState(false);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // Safety checks for WebGL availability
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglSupported(false);
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#04010a', 0.08);

    // Dynamic Sizing
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    
    // Camera Setup - Cinematic perspective
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 5);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Lights
    const ambientLight = new THREE.AmbientLight('#0d051c', 0.8);
    scene.add(ambientLight);

    // Glowing Neon Cyan Key Light
    const cyanSpotLight = new THREE.SpotLight('#00ffff', 12, 15, Math.PI / 4, 0.5, 1);
    cyanSpotLight.position.set(-3, 4, 3);
    cyanSpotLight.castShadow = true;
    scene.add(cyanSpotLight);

    // Glowing Neon Magenta Fill Light
    const magentaSpotLight = new THREE.SpotLight('#ff0099', 10, 15, Math.PI / 3, 0.5, 1);
    magentaSpotLight.position.set(3, 2, 2);
    magentaSpotLight.castShadow = true;
    scene.add(magentaSpotLight);

    // Cool rim light from behind
    const rimLight = new THREE.DirectionalLight('#ffffff', 2.5);
    rimLight.position.set(0, 1, -4);
    scene.add(rimLight);

    // Create the procedural "Nexus Sentinel" Character Model Group
    const characterGroup = new THREE.Group();
    scene.add(characterGroup);

    // --- Sentitnel Torso (Octahedral Crystalline Core) ---
    const coreGeometry = new THREE.OctahedronGeometry(0.7, 1);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: '#0c051a',
      emissive: '#090214',
      roughness: 0.1,
      metalness: 0.95,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    coreMesh.castShadow = true;
    coreMesh.receiveShadow = true;
    characterGroup.add(coreMesh);

    // --- Inner Neon Energy Core ---
    const energyGeometry = new THREE.SphereGeometry(0.35, 16, 16);
    const energyMaterial = new THREE.MeshBasicMaterial({
      color: '#00ffee',
      transparent: true,
      opacity: 0.85,
    });
    const energyMesh = new THREE.Mesh(energyGeometry, energyMaterial);
    coreMesh.add(energyMesh);

    // --- Futuristic Hovering Armor Shoulder Plates ---
    const armorPlates: THREE.Mesh[] = [];
    const armorGeometry = new THREE.BoxGeometry(0.15, 0.45, 0.2);
    const armorMaterial = new THREE.MeshStandardMaterial({
      color: '#120c24',
      emissive: '#1a0633',
      roughness: 0.2,
      metalness: 0.9,
    });

    for (let i = 0; i < 4; i++) {
      const plate = new THREE.Mesh(armorGeometry, armorMaterial);
      plate.castShadow = true;
      const angle = (i / 4) * Math.PI * 2;
      plate.position.set(Math.cos(angle) * 1.1, 0.1, Math.sin(angle) * 1.1);
      plate.rotation.y = -angle;
      plate.rotation.z = 0.25;
      characterGroup.add(plate);
      armorPlates.push(plate);
    }

    // --- Floating Circular HUD Rings ---
    const ringGeometry = new THREE.RingGeometry(1.2, 1.25, 64);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: '#ff0088',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.4,
    });
    const ringMeshY = new THREE.Mesh(ringGeometry, ringMaterial);
    ringMeshY.rotation.x = Math.PI / 2;
    characterGroup.add(ringMeshY);

    const ringGeometryOuter = new THREE.RingGeometry(1.4, 1.43, 64);
    const ringMaterialOuter = new THREE.MeshBasicMaterial({
      color: '#00ffff',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.25,
    });
    const ringMeshX = new THREE.Mesh(ringGeometryOuter, ringMaterialOuter);
    ringMeshX.rotation.x = Math.PI / 2.2;
    ringMeshX.rotation.y = Math.PI / 6;
    characterGroup.add(ringMeshX);

    // --- Upper Levitating Crystalline Head ---
    const headGeometry = new THREE.ConeGeometry(0.2, 0.45, 4);
    const headMaterial = new THREE.MeshStandardMaterial({
      color: '#0dffff',
      emissive: '#008899',
      metalness: 0.9,
      roughness: 0.05,
      flatShading: true,
    });
    const headMesh = new THREE.Mesh(headGeometry, headMaterial);
    headMesh.position.y = 1.15;
    headMesh.rotation.x = Math.PI; // Point down
    characterGroup.add(headMesh);

    // --- Floating Micro-Crystals (Sub-particles surrounding head) ---
    const subCrystalsGroup = new THREE.Group();
    subCrystalsGroup.position.y = 1.15;
    characterGroup.add(subCrystalsGroup);
    
    const crystalGeo = new THREE.TetrahedronGeometry(0.06);
    const crystalMat = new THREE.MeshStandardMaterial({ color: '#ff00aa', emissive: '#550033', metalness: 0.8 });
    for(let j=0; j<6; j++){
      const c = new THREE.Mesh(crystalGeo, crystalMat);
      const theta = (j / 6) * Math.PI * 2;
      c.position.set(Math.cos(theta) * 0.45, (Math.random() - 0.5) * 0.2, Math.sin(theta) * 0.45);
      subCrystalsGroup.add(c);
    }

    // --- Cybernetic Wings (Energy streamers / floating points) ---
    const wingPointsCount = 60;
    const wingGeometryL = new THREE.BufferGeometry();
    const wingGeometryR = new THREE.BufferGeometry();
    const wingPositionsL = new Float32Array(wingPointsCount * 3);
    const wingPositionsR = new Float32Array(wingPointsCount * 3);

    for (let i = 0; i < wingPointsCount; i++) {
      // Left Wing spiral distribution
      const t = i / wingPointsCount;
      const angle = t * Math.PI * 1.5;
      const radius = 0.5 + t * 1.5;
      wingPositionsL[i * 3] = -Math.cos(angle) * radius - 0.5; // X
      wingPositionsL[i * 3 + 1] = Math.sin(angle) * radius * 0.6 + 0.2; // Y
      wingPositionsL[i * 3 + 2] = -t * 0.5; // Z

      // Right Wing (mirrored)
      wingPositionsR[i * 3] = Math.cos(angle) * radius + 0.5;
      wingPositionsR[i * 3 + 1] = Math.sin(angle) * radius * 0.6 + 0.2;
      wingPositionsR[i * 3 + 2] = -t * 0.5;
    }

    wingGeometryL.setAttribute('position', new THREE.BufferAttribute(wingPositionsL, 3));
    wingGeometryR.setAttribute('position', new THREE.BufferAttribute(wingPositionsR, 3));

    const wingMaterial = new THREE.PointsMaterial({
      color: '#00f7ff',
      size: 0.045,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const wingMaterialR = new THREE.PointsMaterial({
      color: '#ff00aa',
      size: 0.045,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const wingsL = new THREE.Points(wingGeometryL, wingMaterial);
    const wingsR = new THREE.Points(wingGeometryR, wingMaterialR);
    characterGroup.add(wingsL);
    characterGroup.add(wingsR);

    // --- Stars Background Particle Vortex Matrix ---
    const particleCount = 700;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const speedModifiers = new Float32Array(particleCount);

    for (let i = 0; i < particleCount * 3; i += 3) {
      // Cylindrical coordinates around central pillar
      const radius = 1.0 + Math.random() * 6.0;
      const angle = Math.random() * Math.PI * 2;
      const zHeight = (Math.random() - 0.5) * 6;

      positions[i] = Math.cos(angle) * radius;
      positions[i + 1] = zHeight;
      positions[i + 2] = Math.sin(angle) * radius;

      speedModifiers[i / 3] = 0.3 + Math.random() * 1.2;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMaterial = new THREE.PointsMaterial({
      color: '#ffffff',
      size: 0.015,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    });

    const starParticles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(starParticles);

    // --- Interactive Grid Terrain Floor ---
    const gridGeometry = new THREE.PlaneGeometry(16, 16, 32, 32);
    const gridMaterial = new THREE.MeshBasicMaterial({
      color: '#0d1d36',
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const gridMesh = new THREE.Mesh(gridGeometry, gridMaterial);
    gridMesh.rotation.x = -Math.PI / 2;
    gridMesh.position.y = -1.6;
    scene.add(gridMesh);

    // Track state for mouse interactivity
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (event: MouseEvent) => {
      // Normed client coordinates from -1 to 1
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouse.targetX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.targetY = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Handle Resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse coordinates interpolation (lerping)
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // 1. Hover fluctuation (Breathing cycle)
      const hoverY = Math.sin(elapsedTime * 1.4) * 0.12;
      characterGroup.position.y = hoverY;

      // 2. Sentinel core rotation + mouse tilting response
      characterGroup.rotation.y = elapsedTime * 0.15 + mouse.x * 0.4;
      characterGroup.rotation.x = mouse.y * 0.3;
      characterGroup.rotation.z = Math.sin(elapsedTime * 0.5) * 0.05 + mouse.x * 0.1;

      // 3. Pulsing mechanical core scale
      const pulseSpeed = isCharging ? 6.0 : 1.4;
      const basePulse = Math.sin(elapsedTime * pulseSpeed);
      const energyPulse = 1.0 + basePulse * (isCharging ? 0.25 : 0.08);
      energyMesh.scale.set(energyPulse, energyPulse, energyPulse);

      // 4. Floating armor sheets orbit
      armorPlates.forEach((plate, i) => {
        const idxOffset = (i / armorPlates.length) * Math.PI * 2;
        const orbitAngle = elapsedTime * 0.4 + idxOffset;
        plate.position.x = Math.cos(orbitAngle) * (1.1 + basePulse * 0.02);
        plate.position.z = Math.sin(orbitAngle) * (1.1 + basePulse * 0.02);
        plate.position.y = Math.cos(elapsedTime * 1.2 + idxOffset) * 0.12;
        plate.rotation.y = -orbitAngle + Math.PI / 2;
        plate.rotation.z = 0.2 + Math.sin(elapsedTime * 1.5 + idxOffset) * 0.08;
      });

      // 5. Spin HUD Holograms
      ringMeshY.rotation.z = -elapsedTime * 0.5;
      ringMeshX.rotation.z = elapsedTime * 0.3;

      // 6. Slowly rotate sub-crystals around visor head
      subCrystalsGroup.rotation.y = -elapsedTime * 1.1;

      // 7. Micro-crystal scale fluctuation
      subCrystalsGroup.children.forEach((crystal, index) => {
        const offset = index * 1.5;
        crystal.position.y = Math.sin(elapsedTime * 2.0 + offset) * 0.08;
      });

      // 8. Cyber-Wings waving vibration
      const waveAttributesL = wingsL.geometry.attributes.position as THREE.BufferAttribute;
      const waveAttributesR = wingsR.geometry.attributes.position as THREE.BufferAttribute;

      for (let i = 0; i < wingPointsCount; i++) {
        const t = i / wingPointsCount;
        const angle = t * Math.PI * 1.5 + elapsedTime * 1.5;
        const radius = 0.5 + t * 1.5;

        // Animate left wing points
        waveAttributesL.setY(i, Math.sin(angle) * radius * 0.6 + Math.sin(elapsedTime * 2.5) * 0.05);
        // Animate right wing points
        waveAttributesR.setY(i, Math.sin(angle) * radius * 0.6 + Math.sin(elapsedTime * 2.5) * 0.05);
      }
      waveAttributesL.needsUpdate = true;
      waveAttributesR.needsUpdate = true;

      // 9. Stars drifting spiral motion
      const starPositions = starParticles.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        const px = starPositions.getX(i);
        const pz = starPositions.getZ(i);
        const py = starPositions.getY(i);

        // Slow swirl rotation
        const currentRadius = Math.sqrt(px * px + pz * pz);
        let angle = Math.atan2(pz, px);
        const speed = (0.002 * speedModifiers[i]) + (isCharging ? 0.015 : 0);
        angle += speed;

        starPositions.setX(i, Math.cos(angle) * currentRadius);
        starPositions.setZ(i, Math.sin(angle) * currentRadius);

        // Drift slowly upwards
        let finalY = py + 0.004 * speedModifiers[i];
        if (finalY > 3) {
          finalY = -3;
        }
        starPositions.setY(i, finalY);
      }
      starPositions.needsUpdate = true;

      // 10. Wave perturbation on grid terrains
      const gridPositions = gridMesh.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < gridPositions.count; i++) {
        const gx = gridPositions.getX(i);
        const gy = gridPositions.getY(i);
        
        // Calculate distance from center grid to mouse position in 3D
        const mouseGridX = mouse.x * 4;
        const mouseGridY = mouse.y * 4;
        const distToMouse = Math.sqrt((gx - mouseGridX) ** 2 + (gy - mouseGridY) ** 2);
        
        const zValue = Math.sin((distToMouse * 0.8) - (elapsedTime * 2.5)) * 0.15;
        gridPositions.setZ(i, zValue);
      }
      gridPositions.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // Clean up on component unmount
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      
      // Dispose Three.js objects to prevent memory leaks
      coreGeometry.dispose();
      coreMaterial.dispose();
      energyGeometry.dispose();
      energyMaterial.dispose();
      armorGeometry.dispose();
      armorMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      ringGeometryOuter.dispose();
      ringMaterialOuter.dispose();
      headGeometry.dispose();
      headMaterial.dispose();
      crystalGeo.dispose();
      crystalMat.dispose();
      wingGeometryL.dispose();
      wingGeometryR.dispose();
      wingMaterial.dispose();
      wingMaterialR.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      gridGeometry.dispose();
      gridMaterial.dispose();
      renderer.dispose();
    };
  }, [isCharging]);

  // Click handler to trigger core overload flares
  const handleCentralCoreClick = () => {
    setIsCharging(true);
    setTimeout(() => {
      setIsCharging(false);
    }, 1500);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[500px] flex items-center justify-center cursor-pointer overflow-hidden group/canvas"
      onClick={handleCentralCoreClick}
    >
      {webglSupported ? (
        <>
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block z-10" />
          
          {/* Subtle instructions HUD element */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none text-center">
            <span className="font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase transition-colors duration-300 group-hover/canvas:text-cyan-400">
              [ {isCharging ? 'Overloading Singularity' : 'Hover to Orbit / Click Sentinel to Overload'} ]
            </span>
          </div>

          {/* Interactive crosshair / reticle frame background decoration */}
          <div className="absolute inset-x-8 inset-y-8 pointer-events-none border border-white/5 opacity-40 z-0">
            {/* Visual reticle bounds */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-500/40" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyan-500/40" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-magenta-500/40" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-magenta-500/40" />
            
            {/* Grid system ticks style */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-4 h-[1px] bg-white/20" />
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-4 h-[1px] bg-white/20" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-white/20" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-white/20" />
          </div>
        </>
      ) : (
        // Mobile fallback / WebGL unsupported backup screen
        <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-b from-purple-950/20 to-black/80 border border-white/5 rounded-3xl z-10">
          <div className="relative w-48 h-48 mb-6 flex items-center justify-center">
            {/* Glowing neon sphere representation */}
            <div className="absolute w-32 h-32 rounded-full bg-cyan-500/10 blur-xl animate-pulse" />
            <div className="absolute w-24 h-24 rounded-full border border-cyan-500/30 animate-[spin_10s_linear_infinite]" />
            <div className="absolute w-28 h-28 rounded-full border border-dashed border-magenta-500/40 animate-[spin_15s_linear_infinite]" />
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-400 to-magenta-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <span className="text-white text-xs font-mono font-bold">NEX-C</span>
            </div>
          </div>
          <p className="font-mono text-xs text-white/60 tracking-wider text-center max-w-sm">
            Core WebGL interface initialized using vector virtualization mode for mobile displays. Complete system offline.
          </p>
        </div>
      )}
    </div>
  );
}
