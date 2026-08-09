'use client';

import { useEffect, useRef } from 'react';

/**
 * Faceted ambient form — full-viewport landing background.
 * Morphs with page scroll. No pointer tracking, no GLB.
 */
export function ScrollMorphField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      depth: true,
      powerPreference: 'low-power',
    });
    if (!gl) {
      canvas.style.display = 'none';
      return;
    }

    const VERT = `
      attribute vec3 aPos;
      attribute vec3 aNor;
      uniform mat4 uMVP;
      uniform mat3 uNMat;
      varying vec3 vN;
      varying vec3 vW;
      void main() {
        vN = normalize(uNMat * aNor);
        vW = aPos;
        gl_Position = uMVP * vec4(aPos, 1.0);
      }
    `;

    const FRAG = `
      precision mediump float;
      varying vec3 vN;
      varying vec3 vW;
      uniform float uProgress;
      uniform float uTime;

      void main() {
        vec3 n = normalize(vN);
        vec3 lightA = normalize(vec3(0.45, 0.95, 0.5));
        vec3 lightB = normalize(vec3(-0.65, 0.15, 0.7));
        float diff = max(dot(n, lightA), 0.0);
        float fill = max(dot(n, lightB), 0.0) * 0.5;
        float rim = pow(1.0 - max(dot(n, vec3(0.0, 0.05, 1.0)), 0.0), 1.6);

        vec3 teal = vec3(0.28, 0.92, 0.86);
        vec3 mint = vec3(0.58, 0.97, 0.8);
        vec3 coral = vec3(1.0, 0.55, 0.45);
        vec3 cream = vec3(0.98, 1.0, 0.99);

        vec3 base = mix(teal, mint, smoothstep(0.0, 0.55, uProgress));
        base = mix(base, coral, smoothstep(0.5, 1.0, uProgress));
        base = mix(base, cream, rim * 0.45);

        float spark = pow(diff, 9.0) * 0.5;
        vec3 col = base * (0.42 + diff * 0.72 + fill) + spark * cream;
        col += coral * rim * 0.14;

        float edge = smoothstep(1.5, 0.3, length(vW.xy) * 0.88);
        float pulse = 0.92 + 0.08 * sin(uTime * 1.1 + vW.y * 2.2);
        float alpha = (0.5 + rim * 0.3 + diff * 0.2) * edge * pulse;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
      }
    `;

    function compile(type: number, src: string) {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      return s;
    }

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const aPos = gl.getAttribLocation(prog, 'aPos');
    const aNor = gl.getAttribLocation(prog, 'aNor');
    const uMVP = gl.getUniformLocation(prog, 'uMVP');
    const uNMat = gl.getUniformLocation(prog, 'uNMat');
    const uProgress = gl.getUniformLocation(prog, 'uProgress');
    const uTime = gl.getUniformLocation(prog, 'uTime');

    const { positions: basePos, indices } = buildIcosphere(2);
    const vertCount = indices.length;
    const posData = new Float32Array(vertCount * 3);
    const norData = new Float32Array(vertCount * 3);
    const posBuf = gl.createBuffer()!;
    const norBuf = gl.createBuffer()!;

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    let progress = 0;
    let targetProgress = 0;
    let raf = 0;
    const start = performance.now();
    let running = true;
    let lastMorph = -1;

    function scrollProgress() {
      const el = document.documentElement;
      const max = Math.max(1, el.scrollHeight - window.innerHeight);
      return Math.min(1, Math.max(0, window.scrollY / max));
    }

    function onScroll() {
      targetProgress = scrollProgress();
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;
      gl!.viewport(0, 0, canvas!.width, canvas!.height);
    }

    function morphVertex(x: number, y: number, z: number, p: number): [number, number, number] {
      const nSphere = 2;
      const nOcta = 1.05;
      const nCube = 6.5;

      let n: number;
      let scaleX = 1;
      let scaleY = 1;
      let scaleZ = 1;
      let twist = 0;

      if (p < 0.35) {
        const t = p / 0.35;
        n = lerp(nSphere, nOcta, smooth(t));
        scaleY = lerp(1, 1.18, t);
      } else if (p < 0.7) {
        const t = (p - 0.35) / 0.35;
        n = lerp(nOcta, nCube, smooth(t));
        scaleX = lerp(1, 1.15, t);
        scaleZ = lerp(1, 0.85, t);
      } else {
        const t = (p - 0.7) / 0.3;
        n = lerp(nCube, 2.4, smooth(t));
        scaleY = lerp(1, 1.65, smooth(t));
        scaleX = lerp(1.1, 0.72, smooth(t));
        scaleZ = lerp(0.9, 0.72, smooth(t));
        twist = t * 0.9;
      }

      let dx = x;
      let dy = y;
      let dz = z;
      const len = Math.hypot(dx, dy, dz) || 1;
      dx /= len;
      dy /= len;
      dz /= len;

      const ax = Math.abs(dx);
      const ay = Math.abs(dy);
      const az = Math.abs(dz);
      const r =
        1 /
        Math.pow(Math.pow(ax, n) + Math.pow(ay, n) + Math.pow(az, n) || 1e-6, 1 / n);

      let px = dx * r * scaleX;
      let py = dy * r * scaleY;
      let pz = dz * r * scaleZ;

      if (twist !== 0) {
        const ang = twist * py;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const nx = px * c - pz * s;
        const nz = px * s + pz * c;
        px = nx;
        pz = nz;
      }

      const wave = 1 + 0.04 * Math.sin(px * 4 + p * 6) * Math.cos(py * 3 - p * 4);
      return [px * wave, py * wave, pz * wave];
    }

    function rebuild(p: number) {
      for (let i = 0; i < vertCount; i++) {
        const bi = indices[i]! * 3;
        const [mx, my, mz] = morphVertex(basePos[bi]!, basePos[bi + 1]!, basePos[bi + 2]!, p);
        const oi = i * 3;
        posData[oi] = mx;
        posData[oi + 1] = my;
        posData[oi + 2] = mz;
      }

      for (let tri = 0; tri < vertCount; tri += 3) {
        const i0 = tri * 3;
        const ax = posData[i0]!;
        const ay = posData[i0 + 1]!;
        const az = posData[i0 + 2]!;
        const bx = posData[i0 + 3]!;
        const by = posData[i0 + 4]!;
        const bz = posData[i0 + 5]!;
        const cx = posData[i0 + 6]!;
        const cy = posData[i0 + 7]!;
        const cz = posData[i0 + 8]!;
        const ux = bx - ax;
        const uy = by - ay;
        const uz = bz - az;
        const vx = cx - ax;
        const vy = cy - ay;
        const vz = cz - az;
        let nx = uy * vz - uz * vy;
        let ny = uz * vx - ux * vz;
        let nz = ux * vy - uy * vx;
        const nl = Math.hypot(nx, ny, nz) || 1;
        nx /= nl;
        ny /= nl;
        nz /= nl;
        for (let k = 0; k < 3; k++) {
          const o = (tri + k) * 3;
          norData[o] = nx;
          norData[o + 1] = ny;
          norData[o + 2] = nz;
        }
      }

      gl!.bindBuffer(gl!.ARRAY_BUFFER, posBuf);
      gl!.bufferData(gl!.ARRAY_BUFFER, posData, gl!.DYNAMIC_DRAW);
      gl!.bindBuffer(gl!.ARRAY_BUFFER, norBuf);
      gl!.bufferData(gl!.ARRAY_BUFFER, norData, gl!.DYNAMIC_DRAW);
    }

    function multiply(a: Float32Array, b: Float32Array) {
      const o = new Float32Array(16);
      for (let c = 0; c < 4; c++) {
        for (let r = 0; r < 4; r++) {
          o[c * 4 + r] =
            a[0 * 4 + r]! * b[c * 4 + 0]! +
            a[1 * 4 + r]! * b[c * 4 + 1]! +
            a[2 * 4 + r]! * b[c * 4 + 2]! +
            a[3 * 4 + r]! * b[c * 4 + 3]!;
        }
      }
      return o;
    }

    function perspective(fov: number, aspect: number, near: number, far: number) {
      const f = 1 / Math.tan(fov / 2);
      const nf = 1 / (near - far);
      const m = new Float32Array(16);
      m[0] = f / aspect;
      m[5] = f;
      m[10] = (far + near) * nf;
      m[11] = -1;
      m[14] = 2 * far * near * nf;
      return m;
    }

    function lookAt(aspect: number) {
      // Compact form, parked mid-right (not edge-crowding)
      const wide = aspect > 1.05;
      const eye = [wide ? 0.0 : 0.08, 0.1, wide ? 3.2 : 3.55];
      const center = [wide ? 1.1 : 0.48, 0.0, 0];
      const up = [0, 1, 0];
      const zx = eye[0]! - center[0]!;
      const zy = eye[1]! - center[1]!;
      const zz = eye[2]! - center[2]!;
      const zl = Math.hypot(zx, zy, zz) || 1;
      const z0 = zx / zl;
      const z1 = zy / zl;
      const z2 = zz / zl;
      let xx = up[1]! * z2 - up[2]! * z1;
      let xy = up[2]! * z0 - up[0]! * z2;
      let xz = up[0]! * z1 - up[1]! * z0;
      const xl = Math.hypot(xx, xy, xz) || 1;
      xx /= xl;
      xy /= xl;
      xz /= xl;
      const y0 = z1 * xz - z2 * xy;
      const y1 = z2 * xx - z0 * xz;
      const y2 = z0 * xy - z1 * xx;
      const m = new Float32Array(16);
      m[0] = xx;
      m[1] = y0;
      m[2] = z0;
      m[4] = xy;
      m[5] = y1;
      m[6] = z1;
      m[8] = xz;
      m[9] = y2;
      m[10] = z2;
      m[12] = -(xx * eye[0]! + xy * eye[1]! + xz * eye[2]!);
      m[13] = -(y0 * eye[0]! + y1 * eye[1]! + y2 * eye[2]!);
      m[14] = -(z0 * eye[0]! + z1 * eye[1]! + z2 * eye[2]!);
      m[15] = 1;
      return m;
    }

    function modelRotate(ax: number, ay: number, az: number, aspect: number) {
      const wide = aspect > 1.05;
      // Slightly roomier than the last pass — still controlled
      const s = wide ? 1.12 : 0.95;
      const tx = wide ? 1.15 : 0.42;
      const ty = wide ? 0.04 : 0;
      const cx = Math.cos(ax);
      const sx = Math.sin(ax);
      const cy = Math.cos(ay);
      const sy = Math.sin(ay);
      const cz = Math.cos(az);
      const sz = Math.sin(az);
      const m = new Float32Array(16);
      m[0] = cy * cz * s;
      m[1] = cy * sz * s;
      m[2] = -sy * s;
      m[4] = (sx * sy * cz - cx * sz) * s;
      m[5] = (sx * sy * sz + cx * cz) * s;
      m[6] = sx * cy * s;
      m[8] = (cx * sy * cz + sx * sz) * s;
      m[9] = (cx * sy * sz - sx * cz) * s;
      m[10] = cx * cy * s;
      m[12] = tx;
      m[13] = ty;
      m[15] = 1;
      return m;
    }

    function normalFromModel(m: Float32Array) {
      return new Float32Array([m[0]!, m[1]!, m[2]!, m[4]!, m[5]!, m[6]!, m[8]!, m[9]!, m[10]!]);
    }

    function frame(now: number) {
      if (!running) return;
      raf = requestAnimationFrame(frame);

      progress += (targetProgress - progress) * (reduceMotion ? 1 : 0.08);
      const t = (now - start) * 0.001;

      if (Math.abs(progress - lastMorph) > 0.002 || lastMorph < 0) {
        rebuild(progress);
        lastMorph = progress;
      }

      const aspect = canvas!.width / Math.max(1, canvas!.height);
      const rotY = t * (reduceMotion ? 0 : 0.12) + progress * Math.PI * 1.1;
      const rotX = 0.28 + Math.sin(progress * Math.PI) * 0.35;
      const rotZ = progress * 0.45;

      const model = modelRotate(rotX, rotY, rotZ, aspect);
      const view = lookAt(aspect);
      const proj = perspective((44 * Math.PI) / 180, aspect, 0.1, 20);
      const mvp = multiply(proj, multiply(view, model));
      const nmat = normalFromModel(model);

      gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
      gl!.useProgram(prog);
      gl!.bindBuffer(gl!.ARRAY_BUFFER, posBuf);
      gl!.enableVertexAttribArray(aPos);
      gl!.vertexAttribPointer(aPos, 3, gl!.FLOAT, false, 0, 0);
      gl!.bindBuffer(gl!.ARRAY_BUFFER, norBuf);
      gl!.enableVertexAttribArray(aNor);
      gl!.vertexAttribPointer(aNor, 3, gl!.FLOAT, false, 0, 0);
      gl!.uniformMatrix4fv(uMVP, false, mvp);
      gl!.uniformMatrix3fv(uNMat, false, nmat);
      gl!.uniform1f(uProgress, progress);
      gl!.uniform1f(uTime, t);
      gl!.drawArrays(gl!.TRIANGLES, 0, vertCount);
    }

    onScroll();
    resize();
    rebuild(targetProgress);
    progress = targetProgress;

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);
    raf = requestAnimationFrame(frame);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return <canvas ref={canvasRef} className="scroll-morph-field" aria-hidden />;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smooth(t: number) {
  return t * t * (3 - 2 * t);
}

function buildIcosphere(subdivisions: number) {
  const t = (1 + Math.sqrt(5)) / 2;
  let verts: number[][] = [
    [-1, t, 0],
    [1, t, 0],
    [-1, -t, 0],
    [1, -t, 0],
    [0, -1, t],
    [0, 1, t],
    [0, -1, -t],
    [0, 1, -t],
    [t, 0, -1],
    [t, 0, 1],
    [-t, 0, -1],
    [-t, 0, 1],
  ].map((v) => {
    const l = Math.hypot(v[0]!, v[1]!, v[2]!) || 1;
    return [v[0]! / l, v[1]! / l, v[2]! / l];
  });

  let faces: number[][] = [
    [0, 11, 5],
    [0, 5, 1],
    [0, 1, 7],
    [0, 7, 10],
    [0, 10, 11],
    [1, 5, 9],
    [5, 11, 4],
    [11, 10, 2],
    [10, 7, 6],
    [7, 1, 8],
    [3, 9, 4],
    [3, 4, 2],
    [3, 2, 6],
    [3, 6, 8],
    [3, 8, 9],
    [4, 9, 5],
    [2, 4, 11],
    [6, 2, 10],
    [8, 6, 7],
    [9, 8, 1],
  ];

  const midCache = new Map<string, number>();
  function midpoint(a: number, b: number) {
    const key = a < b ? `${a}_${b}` : `${b}_${a}`;
    const hit = midCache.get(key);
    if (hit !== undefined) return hit;
    const va = verts[a]!;
    const vb = verts[b]!;
    let x = (va[0]! + vb[0]!) / 2;
    let y = (va[1]! + vb[1]!) / 2;
    let z = (va[2]! + vb[2]!) / 2;
    const l = Math.hypot(x, y, z) || 1;
    x /= l;
    y /= l;
    z /= l;
    const idx = verts.length;
    verts.push([x, y, z]);
    midCache.set(key, idx);
    return idx;
  }

  for (let s = 0; s < subdivisions; s++) {
    const next: number[][] = [];
    for (const f of faces) {
      const a = midpoint(f[0]!, f[1]!);
      const b = midpoint(f[1]!, f[2]!);
      const c = midpoint(f[2]!, f[0]!);
      next.push([f[0]!, a, c], [f[1]!, b, a], [f[2]!, c, b], [a, b, c]);
    }
    faces = next;
  }

  const positions = new Float32Array(verts.length * 3);
  for (let i = 0; i < verts.length; i++) {
    positions[i * 3] = verts[i]![0]!;
    positions[i * 3 + 1] = verts[i]![1]!;
    positions[i * 3 + 2] = verts[i]![2]!;
  }

  const indices: number[] = [];
  for (const f of faces) indices.push(f[0]!, f[1]!, f[2]!);
  return { positions, indices };
}
