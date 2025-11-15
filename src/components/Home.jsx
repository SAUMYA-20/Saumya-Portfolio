import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Text } from "@react-three/drei"
import { motion } from "framer-motion"
import { useRef, useMemo } from "react"
import "./Home.css"

// ===========================
//     PHENOMENAL FLOATING
// ===========================
const CodeParticle = ({ position, symbol, color, speed }) => {
  const meshRef = useRef()

  const init = useMemo(
    () => ({
      x: position[0],
      y: position[1],
      z: position[2],
      o1: Math.random() * 6,
      o2: Math.random() * 10,
      o3: Math.random() * 3,
      depth: Math.random() * 0.5 + 0.3,
    }),
    []
  )

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime * speed

    meshRef.current.position.x = init.x + Math.cos(t + init.o1) * 0.4
    meshRef.current.position.y = init.y + Math.sin(t * 1.3 + init.o2) * 0.55
    meshRef.current.position.z = init.z + Math.sin(t * 0.8 + init.depth) * 0.45

    meshRef.current.rotation.z = t * 0.4 + init.o3
    meshRef.current.rotation.y = Math.sin(t * 0.4) * 0.4
  })

  return (
    <Text
      ref={meshRef}
      position={position}
      fontSize={0.8}
      color={color}
      anchorX="center"
      anchorY="middle"
    >
      {symbol}
    </Text>
  )
}

// ===========================
//         MONITOR
// ===========================
const Monitor = ({ position = [0, 0, 0] }) => {
  const screenRef = useRef()

  useFrame((state) => {
    if (screenRef.current) {
      screenRef.current.material.emissiveIntensity =
        0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.1
    }
  })

  return (
    <group position={position}>
      <mesh position={[0, -2.2, 0]}>
        <boxGeometry args={[0.5, 0.4, 0.5]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
      </mesh>

      <mesh position={[0, -1.8, 0]}>
        <boxGeometry args={[2.7, 0.2, 1.4]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
      </mesh>

      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[4, 2.7, 0.2]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
      </mesh>

      <mesh ref={screenRef} position={[0, 0.5, 0.12]}>
        <boxGeometry args={[3.6, 2.3, 0.1]} />
        <meshStandardMaterial
          color="#0a0a0a"
          emissive="#4ecdc4"
          emissiveIntensity={0.3}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>
    </group>
  )
}

// ===========================
//         KEYBOARD
// ===========================
const Keyboard = () => {
  return (
    <group position={[0, -2.7, 0.9]}>
      <mesh>
        <boxGeometry args={[3.2, 0.2, 1.1]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.7} roughness={0.3} />
      </mesh>

      {[...Array(30)].map((_, i) => (
        <mesh
          key={i}
          position={[
            -1.4 + (i % 10) * 0.3,
            -2.7,
            0.9 + Math.floor(i / 10) * 0.25,
          ]}
        >
          <boxGeometry args={[0.25, 0.08, 0.25]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? "#ff6b9d" : i % 3 === 1 ? "#4ecdc4" : "#ffffff"}
            emissive={
              i % 3 === 0 ? "#ff6b9d" : i % 3 === 1 ? "#4ecdc4" : "#ffffff"
            }
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
    </group>
  )
}

// ===========================
//           MOUSE
// ===========================
const Mouse = () => (
  <group position={[2, -2.7, 0.9]}>
    <mesh>
      <boxGeometry args={[0.4, 0.15, 0.6]} />
      <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
    </mesh>

    <mesh position={[0, 0.1, 0]}>
      <boxGeometry args={[0.15, 0.05, 0.2]} />
      <meshStandardMaterial
        color="#4ecdc4"
        emissive="#4ecdc4"
        emissiveIntensity={0.4}
      />
    </mesh>
  </group>
)

// ===========================
//         COFFEE CUP
// ===========================
const CoffeeCup = () => {
  const steamRef = useRef()

  useFrame((state) => {
    if (steamRef.current) {
      steamRef.current.position.y =
        -1.5 + Math.sin(state.clock.elapsedTime * 3) * 0.1
    }
  })

  return (
    <group position={[-2.5, -2.5, 0.5]}>
      <mesh>
        <cylinderGeometry args={[0.3, 0.35, 0.6, 32]} />
        <meshStandardMaterial color="#3a2a1a" roughness={0.7} />
      </mesh>

      <mesh position={[0.35, 0.1, 0]}>
        <torusGeometry args={[0.15, 0.05, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#3a2a1a" roughness={0.7} />
      </mesh>

      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.28, 0.33, 0.1, 32]} />
        <meshStandardMaterial
          color="#4a2a0a"
          emissive="#4a2a0a"
          emissiveIntensity={0.2}
        />
      </mesh>

      {[...Array(3)].map((_, i) => (
        <mesh
          key={i}
          ref={i === 0 ? steamRef : null}
          position={[-0.1 + i * 0.1, 0.4 + i * 0.15, 0]}
        >
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial
            color="#ffffff"
            opacity={0.3}
            transparent
            emissive="#ffffff"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  )
}

// ===========================
//           DESK
// ===========================
const Desk = () => (
  <mesh position={[0, -3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
    <planeGeometry args={[12, 8]} />
    <meshStandardMaterial color="#3a3a3a" roughness={0.8} />
  </mesh>
)

// ===========================
//     MAIN 3D SCENE
// ===========================
const ComputerSetupScene = () => {
  const codeSymbols = useMemo(
    () => [
      { symbol: "import", color: "#61dafb", pos: [-2.5, 4.5, -1], speed: 1.1 },
      { symbol: "export", color: "#ff6b9d", pos: [2.5, 4.5, -1], speed: 1.15 },
      { symbol: "useState", color: "#7dd3fc", pos: [0, 4.2, -2], speed: 0.95 },

      { symbol: "<div>", color: "#4ecdc4", pos: [-4.5, 2.5, 1], speed: 0.9 },
      { symbol: "</>", color: "#ff8fb3", pos: [-4, 1, -1], speed: 1.05 },
      { symbol: "{ }", color: "#ffb3d9", pos: [-3.8, -1.2, 2], speed: 0.95 },
      { symbol: "map()", color: "#61dafb", pos: [-3.2, -2.5, -1], speed: 1.1 },

      { symbol: "<App />", color: "#4ecdc4", pos: [4.5, 2.5, 1], speed: 0.9 },
      { symbol: "() => {}", color: "#ff8fb3", pos: [4, 1, -1], speed: 1.2 },
      { symbol: "{props}", color: "#ff99cc", pos: [3.8, -1.2, 2], speed: 1.25 },
      { symbol: "fetch()", color: "#7dd3a5", pos: [3.2, -2.5, -1], speed: 1.0 },

      { symbol: "=", color: "#4ecdc4", pos: [0.5, 1.2, 3], speed: 0.9 },
      { symbol: "===", color: "#ff6b9d", pos: [-0.5, 0.8, 3], speed: 1.05 },
      { symbol: "async", color: "#61dafb", pos: [1.2, 0, 3], speed: 1.0 },
      { symbol: "await", color: "#7dd3a5", pos: [-1.2, 0, 3], speed: 1.1 },

      { symbol: "npm", color: "#ff6b6b", pos: [-2.2, -3.5, 1], speed: 0.8 },
      { symbol: "node", color: "#7dd3a5", pos: [2.2, -3.5, 1], speed: 1.1 },
      { symbol: "mongo", color: "#a8e9c1", pos: [-1.5, -4, -1], speed: 1.05 },
      { symbol: "express()", color: "#ff8fb3", pos: [1.5, -4, -1], speed: 1.15 },

      { symbol: "React", color: "#61dafb", pos: [0, 2.2, -2.5], speed: 0.9 },
      { symbol: "JSX", color: "#ff6b9d", pos: [1.8, -0.5, -2.2], speed: 1.1 },
      { symbol: "const", color: "#4ecdc4", pos: [-1.8, -0.5, -2.2], speed: 1.0 },
    ],
    []
  )

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[8, 8, 8]} intensity={1.5} />
      <Desk />
      <Monitor position={[-1.5, 0, 0]} />
      <Monitor position={[1.5, 0, 0]} />
      <Keyboard />
      <Mouse />
      <CoffeeCup />

      {codeSymbols.map((item, i) => (
        <CodeParticle
          key={i}
          position={item.pos}
          symbol={item.symbol}
          color={item.color}
          speed={item.speed}
        />
      ))}
    </>
  )
}

// ===========================
//        MAIN PAGE
// ===========================
const Home = () => {
  return (
    <section id="home" className="home-section">
      <div className="home-container">
        <motion.div
          className="home-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="home-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Hi, I'm <span className="gradient-text">Saumya Kharwar</span>
          </motion.h1>

          <motion.p
            className="home-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            AI Engineer | Software Engineer | Competitive Programmer | SEO Practitioner | Business Strategist
          </motion.p>

          <motion.p
            className="home-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Developing innovative AI solutions and full-stack applications with a passion for creating impactful digital experiences. Continuously building skills that have real-world impact, especially those aligned with modern technological and business needs.
          </motion.p>

          <motion.div
            className="home-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get In Touch
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="home-3d"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <Canvas camera={{ position: [0, 0, 7], fov: 50 }}>
            <ComputerSetupScene />

            <OrbitControls
              enableZoom={false}
              autoRotate
              autoRotateSpeed={0.5}
              enablePan={false}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 1.8}
            />
          </Canvas>
        </motion.div>
      </div>

      <div className="scroll-indicator">
        <motion.div
          className="scroll-arrow"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          ↓
        </motion.div>
      </div>
    </section>
  )
}

export default Home
