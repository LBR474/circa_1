import { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Group } from "three";

interface ModelProps {
  path?: string;
  scale?: number;
  rotationSpeed?: number;
  align?: "center" | "left" | "right";
}

export function Model_1({
  path = import.meta.env.BASE_URL + "models/circa_3.glb",
  scale = 1.65,
  rotationSpeed = 0.01,
}: // align = "center",
ModelProps) {
  const group = useRef<Group>(null);
  const { scene } = useGLTF(path);
  //const { viewport } = useThree();

  // Target rotation along Y to align with x-axis
  const targetY = 0; // aligned along x-axis

  useFrame(() => {
    if (group.current) {
      // Smoothly rotate toward targetY
      const diff = targetY - group.current.rotation.y;

      // Stop if close enough
      if (Math.abs(diff) > 0.001) {
        group.current.rotation.y += Math.sign(diff) * rotationSpeed;
      } else {
        group.current.rotation.y = targetY; // snap to target
      }
    }
  });

  
  return (
    <group
      ref={group}
      scale={scale}
      position={[0, -2, 0]}
      rotation={[0, Math.PI / 1, 0]} // rotate 90° around Y axis
    >
      <primitive object={scene} />
    </group>
  );
}

// Needed for glTF loading
useGLTF.preload(import.meta.env.BASE_URL + "models/circa_3.glb");
