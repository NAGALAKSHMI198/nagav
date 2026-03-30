import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const NeuralNetwork = () => {
  const groupRef = useRef();
  const lineRef = useRef();
  const pointsRef = useRef();

  const particleCount = 100;
  const maxDistance = 2.5;

  const [particles, connections] = useMemo(() => {
    const p = new Float32Array(particleCount * 3);
    const v = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
      p[i * 3] = (Math.random() - 0.5) * 10;
      p[i * 3 + 1] = (Math.random() - 0.5) * 10;
      p[i * 3 + 2] = (Math.random() - 0.5) * 10;
      
      v[i * 3] = (Math.random() - 0.5) * 0.01;
      v[i * 3 + 1] = (Math.random() - 0.5) * 0.01;
      v[i * 3 + 2] = (Math.random() - 0.5) * 0.01;
    }
    return [p, v];
  }, []);

  useFrame((state) => {
    const positions = pointsRef.current.geometry.attributes.position.array;
    const linePositions = new Float32Array(particleCount * particleCount * 6);
    let lineCount = 0;

    for (let i = 0; i < particleCount; i++) {
      // Update positions
      positions[i * 3] += connections[i * 3];
      positions[i * 3 + 1] += connections[i * 3 + 1];
      positions[i * 3 + 2] += connections[i * 3 + 2];

      // Bounce off boundaries
      if (Math.abs(positions[i * 3]) > 5) connections[i * 3] *= -1;
      if (Math.abs(positions[i * 3 + 1]) > 5) connections[i * 3 + 1] *= -1;
      if (Math.abs(positions[i * 3 + 2]) > 5) connections[i * 3 + 2] *= -1;

      // Draw connections
      for (let j = i + 1; j < particleCount; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < maxDistance) {
          linePositions[lineCount * 6] = positions[i * 3];
          linePositions[lineCount * 6 + 1] = positions[i * 3 + 1];
          linePositions[lineCount * 6 + 2] = positions[i * 3 + 2];
          linePositions[lineCount * 6 + 3] = positions[j * 3];
          linePositions[lineCount * 6 + 4] = positions[j * 3 + 1];
          linePositions[lineCount * 6 + 5] = positions[j * 3 + 2];
          lineCount++;
        }
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    lineRef.current.geometry.setAttribute('position', new THREE.BufferAttribute(linePositions.slice(0, lineCount * 6), 3));
    
    groupRef.current.rotation.y += 0.001;
    groupRef.current.rotation.x += 0.0005;
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particles}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          color="#00f2ff"
          transparent
          opacity={0.8}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>
      <lineSegments ref={lineRef}>
        <bufferGeometry />
        <lineBasicMaterial
          color="#00f2ff"
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
};

const NeuralBackground = () => {
  return (
    <div id="neural-canvas" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <color attach="background" args={['#020204']} />
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00f2ff" />
        <NeuralNetwork />
      </Canvas>
    </div>
  );
};

export default NeuralBackground;
