import { OrbitControls } from "@react-three/drei";
import { Canvas, useLoader } from "@react-three/fiber";
import { BackSide, TextureLoader } from "three";
import "./App.css";
import { Model_1 } from "./Circa_model_1";

function App_3() {
  return (
    <div className="center_page">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[0, 3, 5]} intensity={5} />
        <directionalLight position={[-2, 1, 0]} intensity={15} />
        <directionalLight position={[2, 1, 0]} intensity={15} />
        <directionalLight position={[2, 1, -15]} intensity={5} />

        {/* Model */}
        <Model_1 align="center" />

        {/* Camera Controls */}
        <OrbitControls />
      </Canvas>
    </div>
  );
}

export default App_3;
