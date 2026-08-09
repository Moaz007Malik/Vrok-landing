'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const MODEL_URL = '/3d/casual_outfit.glb';

/**
 * Face close-up of casual_outfit.glb — framed upper-right, no mouse follow.
 */
export function ScrollMorphField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    // Narrow FOV + close camera = face fill
    const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 20);

    const hemi = new THREE.HemisphereLight(0xd8fff6, 0x0a1520, 1.2);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffffff, 1.65);
    key.position.set(1.2, 2.5, 2.2);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x7ef0c3, 0.4);
    fill.position.set(-1.5, 1.2, 0.8);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0x2dd4e0, 0.85);
    rim.position.set(-0.6, 1.4, -1.8);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    let mixer: THREE.AnimationMixer | null = null;
    /** Bone/mesh used to track the face each frame */
    let faceNode: THREE.Object3D | null = null;
    /** Local-space face point if no bone (fallback) */
    const faceLocal = new THREE.Vector3(0, 1.55, 0.08);
    const faceWorld = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();

    let scrollT = 0;
    let scroll = 0;
    let raf = 0;
    let running = true;
    let lastT = performance.now();
    const t0 = performance.now();
    let ready = false;

    const loader = new GLTFLoader();
    loader.load(
      MODEL_URL,
      (gltf) => {
        const model = gltf.scene;

        model.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.castShadow = false;
            obj.receiveShadow = false;
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (const m of mats) {
              if (!m) continue;
              if ('map' in m && m.map) m.map.colorSpace = THREE.SRGBColorSpace;
              if ('emissiveMap' in m && m.emissiveMap) {
                m.emissiveMap.colorSpace = THREE.SRGBColorSpace;
              }
              m.needsUpdate = true;
            }
          }
        });

        // Normalize scale
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        model.scale.setScalar(1.7 / maxDim);

        const box2 = new THREE.Box3().setFromObject(model);
        const center2 = box2.getCenter(new THREE.Vector3());
        model.position.x = -center2.x;
        model.position.z = -center2.z;
        model.position.y = -box2.min.y;

        root.add(model);
        root.updateMatrixWorld(true);

        // Prefer a Head bone / mesh for tracking
        faceNode = findHeadNode(model);

        if (faceNode) {
          faceNode.getWorldPosition(faceWorld);
          // Nudge slightly forward so face plane is centered
          faceLocal.copy(faceWorld);
          root.worldToLocal(faceLocal);
          faceLocal.z += 0.02;
          faceLocal.y += 0.03;
        } else {
          // Top ~15% of body as face estimate (in root-local after feet fit)
          const b = new THREE.Box3().setFromObject(model);
          faceLocal.set(
            (b.min.x + b.max.x) * 0.5,
            b.min.y + (b.max.y - b.min.y) * 0.9,
            b.max.z * 0.65,
          );
        }

        // Place character so face sits in the right third of the composition
        root.position.set(0.55, 0, 0);
        root.rotation.y = -0.15;

        if (gltf.animations?.length) {
          mixer = new THREE.AnimationMixer(model);
          for (const clip of gltf.animations) {
            mixer.clipAction(clip).play();
          }
        }

        ready = true;
      },
      undefined,
      (err) => {
        console.error('[vrok] failed to load character model', err);
      },
    );

    function onScroll() {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      scrollT = Math.min(1, Math.max(0, window.scrollY / max));
    }

    function resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h, false);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    }

    function frame() {
      if (!running) return;
      raf = requestAnimationFrame(frame);

      const now = performance.now();
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      const t = (now - t0) * 0.001;
      scroll += (scrollT - scroll) * (reduce ? 1 : 0.06);

      if (mixer) mixer.update(dt);

      if (ready) {
        // Soft ambient motion only
        root.position.x = 0.55;
        root.position.y = reduce ? 0 : Math.sin(t * 1.2) * 0.012;
        root.rotation.y = -0.12 + scroll * 0.12 + (reduce ? 0 : Math.sin(t * 0.45) * 0.03);

        // Resolve face world position
        if (faceNode) {
          faceNode.getWorldPosition(faceWorld);
          faceWorld.y += 0.03;
          faceWorld.z += 0.02;
        } else {
          faceWorld.copy(faceLocal);
          root.localToWorld(faceWorld);
        }

        // Close camera: left of face so the face lands on the right of the screen
        // Distance ~0.42–0.55 unit ≈ tight portrait after model normalize
        const dist = 0.48;
        const side = 0.14; // camera left of face → face sits on right
        camera.position.set(
          faceWorld.x - side,
          faceWorld.y + 0.02,
          faceWorld.z + dist,
        );

        // Look slightly left of the nose so eyes sit center-right of frame
        lookTarget.set(faceWorld.x + 0.04, faceWorld.y + 0.01, faceWorld.z);
        camera.lookAt(lookTarget);
      }

      renderer.render(scene, camera);
    }

    onScroll();
    resize();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    raf = requestAnimationFrame(frame);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      mixer?.stopAllAction();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          const m = obj.material;
          if (Array.isArray(m)) m.forEach((x) => x.dispose());
          else m?.dispose();
        }
      });
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="anime-char-stage anime-char-face" aria-hidden />;
}

function findHeadNode(root: THREE.Object3D): THREE.Object3D | null {
  const preferred: THREE.Object3D[] = [];
  const fallback: THREE.Object3D[] = [];

  root.traverse((obj) => {
    const n = obj.name.toLowerCase();
    if (!n) return;
    // Exact / strong head markers
    if (
      n === 'head' ||
      n.endsWith(':head') ||
      n.endsWith('_head') ||
      n.includes('mixamorighead') ||
      n.includes('head_geo') ||
      n === 'face'
    ) {
      preferred.push(obj);
      return;
    }
    // Weaker match — avoid headband / headphone
    if (
      n.includes('head') &&
      !n.includes('band') &&
      !n.includes('phone') &&
      !n.includes('wear') &&
      !n.includes('end')
    ) {
      fallback.push(obj);
    }
  });

  return preferred[0] ?? fallback[0] ?? null;
}
