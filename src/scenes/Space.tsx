import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
  useTexture,
  Line,
  Sparkles,
} from "@react-three/drei";
import { useRef } from "react";
import * as T from "three";
import { config, memories, type Note } from "../data/story";
const points = config.places.map(({ lat, lon }) =>
  new T.Vector3().setFromSphericalCoords(
    1.51,
    T.MathUtils.degToRad(90 - lat),
    T.MathUtils.degToRad(lon + 90),
  ),
);
const arc = new T.QuadraticBezierCurve3(
  points[0],
  points[0].clone().add(points[1]).normalize().multiplyScalar(2.7),
  points[1],
);
function Earth({ still }: { still: boolean }) {
  const map = useTexture("./textures/earth.jpg");
  map.colorSpace = T.SRGBColorSpace;
  const group = useRef<T.Group>(null),
    dots = useRef<T.Group>(null);
  useFrame(({ camera, clock }) => {
    if (still) return;
    const t = clock.elapsedTime;
    group.current!.rotation.y = -1.06 + 0.19 * Math.sin(t * 0.25);
    dots.current!.children.forEach((d, i) =>
      d.position.copy(arc.getPoint((t * 0.23 + i / 4) % 1)),
    );
    if (t < 2) camera.position.setLength(5 + 2 * (1 - t / 2) ** 3);
  });
  return (
    <group ref={group} rotation={[0.12, -1.06, 0]}>
      <mesh>
        <sphereGeometry args={[1.5, 64, 48]} />
        <meshStandardMaterial map={map} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.59, 64, 48]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          side={T.BackSide}
          blending={T.AdditiveBlending}
          vertexShader="varying float a;void main(){vec4 p=modelViewMatrix*vec4(position,1.);a=pow(1.-abs(dot(normalMatrix*normal,normalize(p.xyz))),4.);gl_Position=projectionMatrix*p;}"
          fragmentShader="varying float a;void main(){gl_FragColor=vec4(.32,.64,1.,a);}"
        />
      </mesh>
      <Line points={arc.getPoints(80)} color="#ffaccf" lineWidth={2} />
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.065]} />
          <meshBasicMaterial color="#ffe6ab" />
        </mesh>
      ))}
      <group ref={dots}>
        {points.concat(points).map((_, i) => (
          <mesh key={i} position={arc.getPoint(i / 4)}>
            <sphereGeometry args={[0.035]} />
            <meshBasicMaterial />
          </mesh>
        ))}
      </group>
    </group>
  );
}
const coords = memories.map(
  (_, i) =>
    new T.Vector3(
      1.46 * Math.cos(i * 2.4 + 0.3),
      1.2 * Math.sin(i * 2.4 + 0.3),
      Math.sin(i * 4) * 0.6,
    ),
);
export default function Space({
  earth,
  still,
  select,
}: {
  earth: boolean;
  still: boolean;
  select: (n: Note) => void;
}) {
  return (
    <div className="space">
      <Canvas
        frameloop={still ? "demand" : "always"}
        dpr={[1, 1.5]}
        camera={{ fov: 43, position: [0, 0, 5] }}
      >
        <ambientLight intensity={1.3} />
        <directionalLight position={[4, 3, 3]} intensity={3} />
        <Stars
          fade
          factor={0.55}
          count={innerWidth < 600 ? 400 : 900}
          radius={12}
          depth={15}
        />
        {earth ? (
          <Earth still={still} />
        ) : (
          <group>
            <Line points={coords} color="#e6bddb" transparent opacity={0.55} />
            {coords.map((p, i) => (
              <group
                key={i}
                position={p}
                onClick={(event) => {
                  event.stopPropagation();
                  select(memories[i]);
                }}
              >
                <mesh>
                  <octahedronGeometry args={[0.125]} />
                  <meshBasicMaterial color="#fff5cc" />
                </mesh>
                <mesh>
                  <sphereGeometry args={[0.23]} />
                  <meshBasicMaterial transparent opacity={0.12} />
                </mesh>
                <Sparkles raycast={() => {}} scale={0.55} count={18} size={5} />
              </group>
            ))}
          </group>
        )}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping={!still}
          autoRotate={!still && !earth}
          autoRotateSpeed={0.35}
        />
      </Canvas>
    </div>
  );
}
