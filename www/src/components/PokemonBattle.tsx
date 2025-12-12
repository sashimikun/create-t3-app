import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Float, Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Magikarp Component
function Magikarp({ position, isAttacking }: { position: [number, number, number], isAttacking: boolean }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Idle animation
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 5) * 0.1;

      if (isAttacking) {
        meshRef.current.position.x += Math.sin(state.clock.elapsedTime * 20) * 0.1;
      }
    }
  });

  return (
    <group position={position} ref={meshRef}>
      <Float speed={5} rotationIntensity={0.5} floatIntensity={0.5}>
        {/* Body */}
        <mesh rotation={[0, 0, -Math.PI / 2]}>
          <capsuleGeometry args={[0.8, 1.5, 4, 8]} />
          <meshStandardMaterial color="#F25C05" />
        </mesh>
        {/* Tail */}
        <mesh position={[-1.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.5, 1, 32]} />
          <meshStandardMaterial color="#F29F05" />
        </mesh>
        {/* Fins */}
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[0.5, 0.5, 0.1]} />
          <meshStandardMaterial color="#F2E205" />
        </mesh>
         <mesh position={[0, -0.8, 0]}>
          <boxGeometry args={[0.5, 0.5, 0.1]} />
          <meshStandardMaterial color="#F2E205" />
        </mesh>
        {/* Eyes */}
         <mesh position={[0.5, 0.3, 0.6]}>
          <sphereGeometry args={[0.15]} />
          <meshStandardMaterial color="white" />
        </mesh>
         <mesh position={[0.5, 0.3, 0.65]}>
          <sphereGeometry args={[0.05]} />
          <meshStandardMaterial color="black" />
        </mesh>
         <mesh position={[0.5, 0.3, -0.6]}>
          <sphereGeometry args={[0.15]} />
          <meshStandardMaterial color="white" />
        </mesh>
         <mesh position={[0.5, 0.3, -0.65]}>
          <sphereGeometry args={[0.05]} />
          <meshStandardMaterial color="black" />
        </mesh>

        <Text position={[0, 2, 0]} fontSize={0.5} color="white">Magikarp</Text>
      </Float>
    </group>
  );
}

// Charizard Component
function Charizard({ position, isAttacking }: { position: [number, number, number], isAttacking: boolean }) {
  const meshRef = useRef<THREE.Group>(null);

   useFrame((state) => {
    if (meshRef.current) {
       // Idle breathing animation
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime * 2) * 0.005;

      if (isAttacking) {
         meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 10) * 0.2;
      }
    }
  });

  return (
    <group position={position} ref={meshRef} rotation={[0, -Math.PI / 4, 0]}>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <capsuleGeometry args={[1, 2, 4, 8]} />
        <meshStandardMaterial color="#F2780C" />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.5, 0.5]}>
        <boxGeometry args={[0.8, 1, 1]} />
        <meshStandardMaterial color="#F2780C" />
      </mesh>
      {/* Wings */}
       <mesh position={[0.8, 0.5, -0.5]} rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[2, 0.1, 1]} />
        <meshStandardMaterial color="#048ABF" />
      </mesh>
       <mesh position={[-0.8, 0.5, -0.5]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[2, 0.1, 1]} />
        <meshStandardMaterial color="#048ABF" />
      </mesh>
      {/* Tail */}
       <mesh position={[0, -1.2, -1]} rotation={[Math.PI / 4, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.6, 2]} />
        <meshStandardMaterial color="#F2780C" />
      </mesh>
      {/* Flame */}
       <mesh position={[0, -1.8, -1.6]}>
        <dodecahedronGeometry args={[0.4]} />
        <meshStandardMaterial color="red" emissive="orange" emissiveIntensity={2} />
      </mesh>

      <Text position={[0, 2.5, 0]} fontSize={0.5} color="white">Charizard</Text>
    </group>
  );
}

// Scene Component
function BattleScene() {
    const [magikarpHealth, setMagikarpHealth] = useState(100);
    const [charizardHealth, setCharizardHealth] = useState(100);
    const [log, setLog] = useState<string[]>(["Battle Start!"]);
    const [turn, setTurn] = useState<"Magikarp" | "Charizard">("Magikarp");
    const [isMagikarpAttacking, setIsMagikarpAttacking] = useState(false);
    const [isCharizardAttacking, setIsCharizardAttacking] = useState(false);

    const handleAttack = () => {
        if (turn === "Magikarp") {
            setLog(prev => [...prev, "Magikarp uses Splash! But nothing happened!"]);
            setIsMagikarpAttacking(true);
            setTimeout(() => {
                setIsMagikarpAttacking(false);
                setTurn("Charizard");
            }, 1000);
        } else {
            setLog(prev => [...prev, "Charizard uses Flamethrower! It's super effective!"]);
            setIsCharizardAttacking(true);
            setTimeout(() => {
                 setMagikarpHealth(prev => Math.max(0, prev - 50));
                 setIsCharizardAttacking(false);
                 setTurn("Magikarp");
                 if (magikarpHealth - 50 <= 0) {
                     setLog(prev => [...prev, "Magikarp fainted! Charizard wins!"]);
                 }
            }, 500);

        }
    };

    const resetBattle = () => {
        setMagikarpHealth(100);
        setCharizardHealth(100);
        setLog(["Battle Start!"]);
        setTurn("Magikarp");
    }


  return (
    <div className="relative w-full h-screen bg-gray-900">
      <Canvas shadows camera={{ position: [0, 2, 10], fov: 50 }}>
        <color attach="background" args={['#1a1a2e']} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <Sparkles count={50} scale={12} size={4} speed={0.4} opacity={0.5} color="#cef" />

        <Magikarp position={[-3, 0, 0]} isAttacking={isMagikarpAttacking} />
        <Charizard position={[3, 0, 0]} isAttacking={isCharizardAttacking} />

        <OrbitControls enableZoom={false} />
        <gridHelper args={[20, 20, 0xff0000, 'teal']} position={[0, -2, 0]} />
      </Canvas>

      {/* UI Overlay */}
      <div className="absolute top-0 left-0 w-full p-8 pointer-events-none">
        <div className="flex justify-between max-w-4xl mx-auto">
          {/* Magikarp Stats */}
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg text-white border border-white/20 w-64">
            <h2 className="text-xl font-bold mb-2">Magikarp</h2>
            <div className="w-full bg-gray-700 h-4 rounded-full overflow-hidden">
              <div
                className="bg-green-500 h-full transition-all duration-500 ease-out"
                style={{ width: `${magikarpHealth}%`, backgroundColor: magikarpHealth < 30 ? '#ef4444' : magikarpHealth < 70 ? '#eab308' : '#22c55e' }}
              />
            </div>
            <p className="text-right mt-1 text-sm">{magikarpHealth}/100 HP</p>
          </div>

          {/* Charizard Stats */}
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg text-white border border-white/20 w-64">
            <h2 className="text-xl font-bold mb-2">Charizard</h2>
            <div className="w-full bg-gray-700 h-4 rounded-full overflow-hidden">
              <div
                className="bg-green-500 h-full transition-all duration-500 ease-out"
                style={{ width: `${charizardHealth}%` }}
              />
            </div>
             <p className="text-right mt-1 text-sm">{charizardHealth}/100 HP</p>
          </div>
        </div>
      </div>

      {/* Battle Log & Controls */}
      <div className="absolute bottom-0 left-0 w-full p-8 pointer-events-none flex flex-col items-center gap-4">
        <div className="bg-black/50 backdrop-blur-md p-4 rounded-lg text-white border border-white/10 w-full max-w-2xl h-32 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-transparent">
             {log.map((entry, i) => (
                <p key={i} className="mb-1 text-shadow">{entry}</p>
             ))}
        </div>

        <div className="pointer-events-auto flex gap-4">
            {magikarpHealth > 0 && charizardHealth > 0 ? (
                <button
                    onClick={handleAttack}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition hover:scale-105 active:scale-95 border-2 border-blue-400"
                >
                    {turn === "Magikarp" ? "Magikarp: Splash" : "Charizard: Flamethrower"}
                </button>
            ) : (
                 <button
                    onClick={resetBattle}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition hover:scale-105 active:scale-95 border-2 border-green-400"
                >
                    Play Again
                </button>
            )}
        </div>
      </div>
    </div>
  );
}

export default BattleScene;
