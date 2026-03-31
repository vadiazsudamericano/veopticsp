import { useEffect, useRef, useState } from "react";
import "./About.css";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const modelRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 2.5));
    const light = new THREE.DirectionalLight(0xffffff, 1.5);
    light.position.set(5, 5, 5);
    scene.add(light);

    // CONFIGURACIÓN DE DRACO
    const dracoLoader = new DRACOLoader();
    // Decodificador estándar de Google (no necesitas instalar nada extra)
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    // USAMOS EL NUEVO NOMBRE DEL ARCHIVO
    loader.load(
      "/models/Glasses-compressed.glb", 
      (gltf) => {
        const model = gltf.scene;

        // Limpieza de materiales para asegurar visibilidad
        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.material = new THREE.MeshStandardMaterial({
              color: 0x111111,
              metalness: 0.8,
              roughness: 0.2,
              side: THREE.DoubleSide
            });
          }
        });

        // Auto-escala y centrado
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 3.5 / maxDim;
        
        model.scale.set(scale, scale, scale);
        model.position.sub(center.multiplyScalar(scale));

        scene.add(model);
        modelRef.current = model;
      },
      
     
    );

    const animate = () => {
      if (modelRef.current) modelRef.current.rotation.y += 0.008;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <section className="about-section">
      <div className="about-grid">
        <div className="about-visual">
          <div ref={containerRef} style={{ width: '100%', height: '500px' }}></div>
          <p style={{ textAlign: 'center', fontSize: '12px', color: '#666' }}>{status}</p>
        </div>
        <div className="about-content">
          <h2 className="about-title">TECNOLOGÍA <br/><span className="text-gradient">COMPRESA.</span></h2>
          <p>Máximo detalle, mínimo peso. La esencia de VEOPTICS.</p>
        </div>
      </div>
    </section>
  );
};

export default About;