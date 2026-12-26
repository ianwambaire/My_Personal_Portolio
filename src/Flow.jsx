import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export default function Flow() {
  const canvas = useRef(null);
  useEffect(() => {
    const element = canvas.current;
    if (!element.getContext("webgl2")) return;
    const renderer = new THREE.WebGLRenderer({ canvas: element, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.z = 10;
    const robot = new THREE.Group();
    scene.add(robot);
    const ink = 0x142e29;
    const shell = 0xffb72f;
    const mesh = (geometry, color, x, y, z) => {
      const part = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color, roughness: 0.38 }));
      part.position.set(x, y, z);
      robot.add(part);
      return part;
    };
    const ball = (radius, color, x, y, z) =>
      mesh(new THREE.SphereGeometry(radius, 40, 32), color, x, y, z);
    const box = (w, h, depth, radius, color, y, z) =>
      mesh(new RoundedBoxGeometry(w, h, depth, 5, radius), color, 0, y, z);

    box(3.65, 2.65, 1.85, 0.7, shell, 0, 0);
    box(3.15, 2.07, 0.46, 0.22, ink, 0, 0.82);
    mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.55), ink, 0, 1.55, 0);
    ball(0.2, 0xff6546, 0, 1.86, 0);
    const pupils = [-1, 1].map(side => {
      ball(0.4, 0xfffbed, side * 0.67, 0.13, 1.05).scale.y = 1.16;
      const pupil = ball(0.205, ink, side * 0.67, 0.13, 1.4);
      const shine = ball(0.052, 0xffffff, 0, 0, 0);
      pupil.add(shine);
      shine.position.set(-0.06, 0.08, 0.18);
      ball(0.29, 0xff6546, side * 1.77, 0, 0).scale.y = 1.5;
      ball(0.13, 0xff8563, side * 1.09, -0.39, 1.05).scale.y = 0.55;
      return pupil;
    });
    const smile = mesh(new THREE.TorusGeometry(0.24, 0.035, 12, 40, Math.PI), 0xfffbed, 0, -0.36, 1.06);
    smile.rotation.z = Math.PI;
    robot.rotation.x = -0.09;
    const light = new THREE.DirectionalLight(0xfff5df, 3);
    light.position.set(-4, 6, 5);
    scene.add(light, new THREE.HemisphereLight(0xffffff, 0xffdfbb, 2));
    const pointer = new THREE.Vector2();
    const move = event => {
      const rect = element.getBoundingClientRect();
      pointer.set(event.clientX - rect.left - rect.width / 2, rect.top + rect.height / 2 - event.clientY);
      pointer.divideScalar(Math.max(rect.width / 2, pointer.length()));
    };
    const draw = () => {
      robot.rotation.y = pointer.x * 0.25;
      robot.rotation.x = -0.09 - pointer.y * 0.14;
      pupils.forEach((pupil, i) => {
        pupil.position.x = (i ? 0.67 : -0.67) + pointer.x * 0.16;
        pupil.position.y = 0.13 + pointer.y * 0.19;
      });
      renderer.render(scene, camera);
    };
    const observer = new ResizeObserver(() => {
      renderer.setSize(element.clientWidth, element.clientHeight, false);
      draw();
    });
    observer.observe(element);
    const follow = event => {
      move(event);
      draw();
    };
    window.addEventListener("pointermove", follow);
    return () => {
      window.removeEventListener("pointermove", follow);
      observer.disconnect();
      robot.traverse(part => {
        if (part.isMesh) {
          part.geometry.dispose();
          part.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, []);
  return <canvas ref={canvas} aria-hidden="true" />;
}
