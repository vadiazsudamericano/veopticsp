import { useEffect, useRef, useState } from "react";
import "./Hero.css";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import anime from "animejs";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<THREE.Group | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null); // Ref para el renderer
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. ESCENA Y CÁMARA
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 0, 8); 

    // 2. RENDERER OPTIMIZADO
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: "high-performance" // Sugiere al navegador usar la GPU dedicada
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 3. LUCES
    scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(5, 5, 5);
    scene.add(light);

    // 4. CARGA DEL NUEVO ARCHIVO .GLB
    const loader = new GLTFLoader();
    // Cambiamos la ruta al nuevo archivo scene-v1.glb
    loader.load("/models/scene-v1.glb", (gltf) => {
      const model = gltf.scene;
      
      // Ajuste de escala (los GLB a veces vienen con escalas distintas a los OBJ)
      model.scale.set(30, 30, 30); 
      
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center); 
      
      model.position.x = 2.5; 
      
      scene.add(model);
      modelRef.current = model;
      setIsLoaded(true);
    }, 
    undefined, 
    (error) => console.error("Error cargando el modelo GLB:", error));

    // 5. ANIMACIÓN Y RESIZE
    let animationId: number;
    const animate = () => {
      if (modelRef.current) {
        modelRef.current.rotation.y += 0.005;
      }
      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // 6. LIMPIEZA TOTAL (Para evitar que se ponga lento al navegar)
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
      scene.clear();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // 7. ANIMACIONES DE REVELACIÓN (Anime.js)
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
      <div ref={containerRef} className="hero-3d-background"></div>
      
      <div className="hero-container">
        <div className="hero-content">
          <span className="badge-modern hero-reveal">COLECCIÓN 2026</span>
          <h1 className="hero-title hero-reveal">
            VEOPTICS<br/>
            <span className="text-gradient">A NEW VISION</span>
          </h1>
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