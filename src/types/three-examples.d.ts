// Custom type declarations for three.js example modules
// Place this file under src/types and ensure TypeScript includes it (via tsconfig `include` or automatic globbing).

declare module 'three/examples/jsm/loaders/GLTFLoader' {
  import { Loader, LoadingManager, Camera, Object3D } from 'three';
  import { GLTF } from 'three-stdlib';
  export class GLTFLoader extends Loader {
    constructor(manager?: LoadingManager);
    load(
      url: string,
      onLoad: (gltf: GLTF) => void,
      onProgress?: (event: ProgressEvent<EventTarget>) => void,
      onError?: (event: ErrorEvent) => void
    ): void;
    parse(
      data: ArrayBuffer | string,
      path: string,
      onLoad: (gltf: GLTF) => void,
      onError?: (event: ErrorEvent) => void
    ): void;
  }
}

declare module 'three/examples/jsm/controls/OrbitControls' {
  import { Camera, MOUSE, TOUCH } from 'three';
  import { EventDispatcher } from 'three';

  export class OrbitControls extends EventDispatcher {
    constructor(object: Camera, domElement?: HTMLElement);

    // properties (partial list)
    enabled: boolean;
    target: import('three').Vector3;
    enableZoom: boolean;
    enableDamping: boolean;
    autoRotate: boolean;
    mouseButtons: { LEFT: MOUSE; MIDDLE: MOUSE; RIGHT: MOUSE };
    touches: { ONE: TOUCH; TWO: TOUCH };

    update(): void;
    dispose(): void;
    // add other members as needed
  }
}
