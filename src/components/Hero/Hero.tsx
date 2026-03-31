import { useEffect, useRef, useState } from "react";
import "./Hero.css";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import anime from "animejs";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<THREE.Group | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    // Cámara con campo de visión amplio para evitar recortes técnicos
    const camera = new THREE.PerspectiveCamera(35, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 0, 8); 

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(5, 5, 5);
    scene.add(light);

    const loader = new GLTFLoader();
    loader.load("/models/scene.gltf", (gltf) => {
      const model = gltf.scene;
      model.scale.set(30, 30, 30); // Escala grande y protagónica
      
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center); 
      
      // Las movemos a la derecha, pero al no tener "caja", no se cortarán
      model.position.x = 2.5; 
      
      scene.add(model);
      modelRef.current = model;
      setIsLoaded(true);
    });

    const animate = () => {
      if (modelRef.current) modelRef.current.rotation.y += 0.005;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, []);

  useEffect(() => {
    if (isLoaded) {
      anime({
        targets: '.hero-reveal',
        opacity: [0, 1],
        translateY: [30, 0],
        delay: anime.stagger(200),
        duration: 1200,
        easing: 'easeOutExpo'
      });
    }
  }, [isLoaded]);

  return (
    <section className="hero-section">
      {/* El fondo 3D ahora ocupa toda la sección, eliminando el recorte visual */}
      <div ref={containerRef} className="hero-3d-background"></div>
      
      <div className="hero-container">
        <div className="hero-content">
          <span className="badge hero-reveal">COLECCIÓN 2026</span>
          <h1 className="hero-title hero-reveal">VEOPTICS<br/><span className="text-gradient">A NEW VISION</span></h1>
          <p className="hero-text hero-reveal">
            Ubicados en el Edificio Quantum, Cuenca. <br/>
            Experimenta la claridad visual con tecnología de vanguardia.
          </p>
          <div className="hero-footer-info hero-reveal">
            <p className="scroll-hint">DESLIZA PARA EXPLORAR ↓</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;