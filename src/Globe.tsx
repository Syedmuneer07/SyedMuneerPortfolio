import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei/core/OrbitControls.js";
import { useEffect, useMemo, useRef, useState } from "react";
import { Vector3, Group, Mesh } from "three";
const rad = Math.PI / 180;
function position(x: number, y: number) {
  return new Vector3(
    Math.cos(y * rad) * Math.sin(x * rad),
    Math.sin(y * rad),
    Math.cos(y * rad) * Math.cos(x * rad),
  );
}
function Earth({ still }: { still: boolean }) {
  const [data, set] = useState<Int16Array>();
  const [hover, over] = useState(false);
  const { size, gl, invalidate } = useThree();
  const group = useRef<Group>(null!),
    pin = useRef<Mesh>(null!);
  useEffect(() => {
    fetch("/earth.bin")
      .then((r) => r.arrayBuffer())
      .then((a) => set(new Int16Array(a)))
      .catch(() => {});
  }, []);
  const attributes = useMemo(() => {
    const points: number[] = [],
      colors: number[] = [];
    if (data)
      for (let i = 0; i < data.length; i += 2) {
        if (size.width < 320 && i % 6 === 0) continue;
        points.push(...position(data[i] / 100, data[i + 1] / 100).toArray());
        const b = 0.54 + 0.46 * Math.abs(Math.sin(i * 124.64));
        colors.push(b, b, b);
      }
    return {
      points: new Float32Array(points),
      colors: new Float32Array(colors),
    };
  }, [data, size.width]);
  const uniforms = useMemo(
    () => ({ cursor: { value: new Vector3(4, 4, 4) }, diameter: { value: 1 } }),
    [],
  );
  uniforms.diameter.value =
    Math.max(1.3, size.width * 0.005) * gl.getPixelRatio();
  useFrame(({ camera, clock }) => {
    if (!data) return;
    const t = still ? 0 : clock.elapsedTime;
    pin.current.scale.setScalar(1 + 0.24 * Math.sin(t * 3));

    if (import.meta.env.DEV || location.hostname === "localhost")
      gl.domElement.dataset.rotation = camera.position.x.toFixed(4);
  });
  if (!data) return null;
  return (
    <group ref={group} rotation={[0.39, -0.97, 0, "XYZ"]}>
      <mesh
        onPointerMove={(e) => {
          over(true);
          uniforms.cursor.value.copy(
            group.current.worldToLocal(e.point.clone()),
          );
          invalidate();
        }}
        onPointerOut={() => {
          over(false);
          uniforms.cursor.value.set(4, 4, 4);
          invalidate();
        }}
      >
        <sphereGeometry args={[0.994, 96, 64]} />
        <meshBasicMaterial color="#08090b" />
      </mesh>
      <points raycast={() => null}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[attributes.points, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[attributes.colors, 3]}
          />
        </bufferGeometry>
        <shaderMaterial
          uniforms={uniforms}
          transparent
          vertexShader={`attribute vec3 color; varying vec3 v; uniform float diameter; uniform vec3 cursor;
void main(){float f=1.-smoothstep(0.,.19,distance(position,cursor));
vec3 p=position*(1.+.042*f);vec4 q=modelViewMatrix*vec4(p,1.);
v=color*(.52+.48*clamp(q.z+3.,0.,1.)); gl_Position=projectionMatrix*q;gl_PointSize=diameter*(1.+f*.65);}`}
          fragmentShader={`varying vec3 v; void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(v,1.-smoothstep(.29,.5,d));}`}
        />
      </points>
      <group position={position(77.6, 12.97).multiplyScalar(1.008)}>
        <mesh>
          <sphereGeometry args={[0.016]} />
          <meshBasicMaterial color="#96f9ff" />
        </mesh>
        <mesh ref={pin}>
          <sphereGeometry args={[0.043]} />
          <meshBasicMaterial color="#67e8f9" transparent opacity={0.27} />
        </mesh>
      </group>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.09}
        rotateSpeed={0.56}
        autoRotate={!still}
        autoRotateSpeed={hover ? -0.12 : 0.21}
      />
    </group>
  );
}
export default function Globe({ still }: { still: boolean }) {
  return (
    <Canvas
      orthographic
      camera={{
        position: [0, 0, 3],
        zoom: 1,
        left: -1,
        right: 1,
        top: 1,
        bottom: -1,
        manual: true,
      }}
      dpr={[1, 1.65]}
      frameloop={still ? "demand" : "always"}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ gl, camera }) => {
        camera.updateProjectionMatrix();
        gl.domElement.addEventListener(
          "webglcontextlost",
          () => (gl.domElement.style.opacity = "0"),
        );
        gl.domElement.addEventListener(
          "webglcontextrestored",
          () => (gl.domElement.style.opacity = "1"),
        );
      }}
    >
      <Earth still={still} />
    </Canvas>
  );
}
