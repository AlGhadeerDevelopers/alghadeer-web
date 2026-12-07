"use client";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const PALETTE_VEC: Record<string, [number, number, number]> = {
  emerald: [0.06, 0.78, 0.56],
  sapphire: [0.23, 0.51, 0.96],
  amethyst: [0.66, 0.33, 0.97],
  amber: [0.96, 0.62, 0.04],
  rose: [0.96, 0.25, 0.37],
};

export function CinematicEarth3D({ paletteKey }: { paletteKey: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shaderUniformRef = useRef<{ uColor: { value: THREE.Vector3 } } | null>(null);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);

  useEffect(() => {
    const rgb = PALETTE_VEC[paletteKey] || PALETTE_VEC.emerald;
    if (shaderUniformRef.current) {
      shaderUniformRef.current.uColor.value.set(rgb[0], rgb[1], rgb[2]);
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.setRGB(rgb[0], rgb[1], rgb[2]);
    }
  }, [paletteKey]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const W = container.clientWidth || 540;
    const H = container.clientHeight || 480;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 1000);
    camera.position.z = 3.05;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Generate 2048x1024 High-Res World Texture + Specular Map + Cloud Layer
    const TW = 2048, TH = 1024;
    const colorC = document.createElement("canvas"); colorC.width = TW; colorC.height = TH;
    const cctx = colorC.getContext("2d")!;
    const specC = document.createElement("canvas"); specC.width = TW; specC.height = TH;
    const sctx = specC.getContext("2d")!;
    const cloudC = document.createElement("canvas"); cloudC.width = 1024; cloudC.height = 512;
    const clctx = cloudC.getContext("2d")!;

    const oGrad = cctx.createLinearGradient(0, 0, 0, TH);
    oGrad.addColorStop(0, "#0b2a4a");
    oGrad.addColorStop(0.22, "#0a3860");
    oGrad.addColorStop(0.5, "#062544");
    oGrad.addColorStop(0.78, "#0a3860");
    oGrad.addColorStop(1, "#0b2a4a");
    cctx.fillStyle = oGrad; cctx.fillRect(0, 0, TW, TH);
    sctx.fillStyle = "#5a5a5a"; sctx.fillRect(0, 0, TW, TH);

    cctx.strokeStyle = "rgba(56, 189, 248, 0.08)"; cctx.lineWidth = 1;
    for (let lon = -180; lon <= 180; lon += 15) {
      const x = ((lon + 180) / 360) * TW;
      cctx.beginPath(); cctx.moveTo(x, 0); cctx.lineTo(x, TH); cctx.stroke();
    }
    for (let lat = -75; lat <= 75; lat += 15) {
      const y = ((90 - lat) / 180) * TH;
      cctx.beginPath(); cctx.moveTo(0, y); cctx.lineTo(TW, y); cctx.stroke();
    }

    const CONTINENTS: number[][][] = [
      [[-168,66],[-140,70],[-95,70],[-60,52],[-65,44],[-80,25],[-97,26],[-105,20],[-85,10],[-78,8],[-88,16],[-110,24],[-124,42],[-130,54],[-162,58]],
      [[-52,60],[-42,60],[-20,72],[-25,82],[-55,81],[-60,72]],
      [[-78,9],[-62,10],[-50,0],[-35,-6],[-40,-22],[-58,-38],[-68,-54],[-74,-48],[-72,-18],[-81,-4]],
      [[-9,37],[0,39],[5,43],[12,44],[24,38],[30,42],[40,46],[58,68],[28,70],[10,63],[5,52],[-5,48],[-9,43]],
      [[-6,50],[2,51],[0,58],[-6,58]],
      [[-17,15],[-6,35],[10,37],[32,31],[43,12],[51,11],[40,-10],[33,-26],[20,-35],[12,-18],[9,4],[-8,5]],
      [[44,-25],[49,-14],[50,-16],[46,-25]],
      [[34,36],[42,38],[56,26],[59,22],[52,15],[44,13],[36,28],[48,30],[62,25],[68,24],[73,19],[77,8],[82,16],[90,22],[98,16],[104,2],[109,12],[108,22],[121,25],[122,38],[130,42],[142,54],[162,62],[178,66],[140,72],[95,74],[60,68],[42,50]],
      [[130,31],[136,34],[141,38],[145,44],[140,42],[132,34]],
      [[96,5],[105,-6],[115,-8],[120,-2],[105,0]],
      [[114,-22],[130,-12],[142,-11],[153,-26],[148,-38],[136,-35],[115,-34]],
      [[-180,-72],[-120,-74],[-60,-65],[0,-70],[60,-68],[120,-67],[180,-72],[180,-90],[-180,-90]]
    ];

    const trace = (ctx: CanvasRenderingContext2D, poly: number[][]) => {
      ctx.beginPath();
      poly.forEach(([lon, lat], i) => {
        const x = ((lon + 180) / 360) * TW;
        const y = ((90 - lat) / 180) * TH;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
    };

    CONTINENTS.forEach((poly, idx) => {
      trace(cctx, poly);
      const g = cctx.createLinearGradient(0, 0, 0, TH);
      if (idx === 1 || idx === CONTINENTS.length - 1) {
        g.addColorStop(0, "#cbd5e1"); g.addColorStop(1, "#94a3b8");
      } else {
        g.addColorStop(0, "#14532d"); g.addColorStop(0.5, "#15803d"); g.addColorStop(1, "#1e3a2f");
      }
      cctx.fillStyle = g; cctx.fill();
      cctx.strokeStyle = "#34d399"; cctx.lineWidth = 2.2; cctx.stroke();

      trace(sctx, poly);
      sctx.fillStyle = "#121212"; sctx.fill();
    });

    const CITIES = [
      [70.9, 30.9, 9], [74.3, 31.5, 7], [67.0, 24.8, 7], [55.3, 25.2, 7], [46.7, 24.7, 6],
      [-0.1, 51.5, 7], [2.3, 48.8, 6], [-74.0, 40.7, 8], [-122.4, 37.7, 6], [103.8, 1.3, 7],
      [139.7, 35.7, 7], [151.2, -33.8, 6], [28.9, 41.0, 6]
    ];
    CITIES.forEach(([lon, lat, r]) => {
      const x = ((lon + 180) / 360) * TW, y = ((90 - lat) / 180) * TH;
      const g = cctx.createRadialGradient(x, y, 0, x, y, r * 2.7);
      g.addColorStop(0, "#fef08a"); g.addColorStop(0.4, "rgba(250, 204, 21, 0.7)"); g.addColorStop(1, "transparent");
      cctx.fillStyle = g; cctx.beginPath(); cctx.arc(x, y, r * 2.7, 0, Math.PI * 2); cctx.fill();
    });

    for (let i = 0; i < 150; i++) {
      const x = Math.random() * 1024, y = 40 + Math.random() * 430;
      const rw = 24 + Math.random() * 72, rh = 8 + Math.random() * 20;
      const cg = clctx.createRadialGradient(x, y, 2, x, y, rw);
      cg.addColorStop(0, "rgba(255,255,255,0.34)"); cg.addColorStop(1, "rgba(255,255,255,0)");
      clctx.fillStyle = cg; clctx.beginPath(); clctx.ellipse(x, y, rw, rh, 0, 0, Math.PI * 2); clctx.fill();
    }

    const earthTex = new THREE.CanvasTexture(colorC);
    const specTex = new THREE.CanvasTexture(specC);
    const cloudTex = new THREE.CanvasTexture(cloudC);
    earthTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const earthGroup = new THREE.Group();
    earthGroup.rotation.y = -2.82;
    earthGroup.rotation.x = 0.34;
    scene.add(earthGroup);

    const earthMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.03, 72, 72),
      new THREE.MeshPhongMaterial({ map: earthTex, specularMap: specTex, specular: new THREE.Color(0x38bdf8), shininess: 30 })
    );
    earthGroup.add(earthMesh);

    const cloudMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.048, 64, 64),
      new THREE.MeshPhongMaterial({ map: cloudTex, transparent: true, opacity: 0.56, depthWrite: false })
    );
    earthGroup.add(cloudMesh);

    const rgb = PALETTE_VEC[paletteKey] || PALETTE_VEC.emerald;
    const uniforms = { uColor: { value: new THREE.Vector3(rgb[0], rgb[1], rgb[2]) } };
    shaderUniformRef.current = uniforms;

    const atmoMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.15, 64, 64),
      new THREE.ShaderMaterial({
        uniforms,
        vertexShader: `varying vec3 vNormal; void main() { vNormal = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform vec3 uColor; varying vec3 vNormal; void main() { float intensity = pow(0.68 - dot(vNormal, vec3(0, 0, 1.0)), 3.1); gl_FragColor = vec4(uColor, 1.0) * intensity * 1.3; }`,
        blending: THREE.AdditiveBlending, side: THREE.BackSide, transparent: true
      })
    );
    scene.add(atmoMesh);

    const latLonToVec3 = (lat: number, lon: number, radius: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    const HQ = latLonToVec3(30.9, 70.9, 1.038);
    const hqDot = new THREE.Mesh(new THREE.SphereGeometry(0.026, 16, 16), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    hqDot.position.copy(HQ);
    earthGroup.add(hqDot);

    const pulses: { curve: THREE.QuadraticBezierCurve3; mesh: THREE.Mesh; t: number }[] = [];
    [[25.2, 55.3], [51.5, -0.1], [40.7, -74.0], [1.3, 103.8], [24.7, 46.7]].forEach(([lat, lon]) => {
      const end = latLonToVec3(lat, lon, 1.038);
      const mid = HQ.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(1.36);
      const curve = new THREE.QuadraticBezierCurve3(HQ, mid, end);
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(curve.getPoints(48)),
        new THREE.LineBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.72 })
      );
      earthGroup.add(line);
      const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.017, 10, 10), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      earthGroup.add(pulse);
      pulses.push({ curve, mesh: pulse, t: Math.random() });
    });

    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(700 * 3);
    for (let i = 0; i < 700 * 3; i++) starPos[i] = (Math.random() - 0.5) * 18;
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x94a3b8, size: 0.036 })));

    scene.add(new THREE.AmbientLight(0x94a3b8, 1.15));
    const sun = new THREE.DirectionalLight(0xffffff, 2.25);
    sun.position.set(5, 3, 5);
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0x10b981, 1.0);
    rim.position.set(-5, -2, -4);
    rimLightRef.current = rim;
    scene.add(rim);

    let isDown = false, px = 0, py = 0, velY = 0, raf = 0;
    const dom = renderer.domElement;
    const onDown = (e: PointerEvent) => { isDown = true; px = e.clientX; py = e.clientY; };
    const onUp = () => { isDown = false; };
    const onMove = (e: PointerEvent) => {
      if (!isDown) return;
      velY = (e.clientX - px) * 0.006;
      earthGroup.rotation.y += velY;
      earthGroup.rotation.x = Math.max(-1.0, Math.min(1.0, earthGroup.rotation.x + (e.clientY - py) * 0.005));
      px = e.clientX; py = e.clientY;
    };
    const onResize = () => {
      const nw = container.clientWidth, nh = container.clientHeight;
      if (!nw || !nh) return;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", onResize);

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const scrollRatio = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
      camera.position.z = 3.05 - scrollRatio * 0.25;
      if (!isDown) {
        earthGroup.rotation.y += 0.0026 + velY * 0.92;
        velY *= 0.92;
      }
      cloudMesh.rotation.y += 0.0008;
      pulses.forEach((p) => {
        p.t = (p.t + 0.008) % 1;
        p.mesh.position.copy(p.curve.getPoint(p.t));
      });
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (dom.parentNode) dom.parentNode.removeChild(dom);
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
}
