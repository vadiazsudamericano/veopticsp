import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader.js";

const AboutVisual = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. Escena y Cámara (Z alto para empezar lejos)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 1000);
    camera.position.z = 20; // Empezamos lejos para ver qué pasa

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // 2. Luces potentes de estudio
    const ambientLight = new THREE.AmbientLight(0xffffff, 2);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
    directionalLight.position.set(2, 2, 5);
    scene.add(directionalLight);

    // 3. Carga de Materiales (.mtl) y Objeto (.obj)
    const mtlLoader = new MTLLoader();
    mtlLoader.load("/models/Glasses.mtl", (materials) => {
      materials.preload();
      
      const objLoader = new OBJLoader();
      objLoader.setMaterials(materials);
      objLoader.load("/models/Glasses.obj", (object) => {
        
        // --- EL ARREGLO INFALIBLE: ENMARCADO AUTOMÁTICO ---
        
        // A) Calculamos la "caja" del objeto completo
        const box = new THREE.Box3().setFromObject(object);
        const center = new THREE.Vector3();
        box.getCenter(center);
        
        // B) Centramos el modelo en el origen (0,0,0)
        object.position.x -= center.x;
        object.position.y -= center.y;
        object.position.z -= center.z;
        
        // C) Calculamos el tamaño máximo para que quepa
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z);
        
        // D) Ajustamos la cámara basándonos en el tamaño real
        // Esta fórmula mágica aleja la cámara lo justo para ver el objeto entero
        const fov = camera.fov * (Math.PI / 180);
        const cameraZ = (maxDim / 2) / Math.tan(fov / 2);
        
        // Multiplicamos por 1.5 para dar un poco de aire (que no toque los bordes)
        camera.position.z = cameraZ * 1.5; 
        camera.updateProjectionMatrix();

        scene.add(object);

        // 4. Animación de Rotación Suave
        const animate = () => {
          requestAnimationFrame(animate);
          // Rotación muy lenta para que se aprecie la forma completa
          object.rotation.y += 0.003; 
          renderer.render(scene, camera);
        };
        animate();
      });
    });

    const handleResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
};

export default AboutVisual;