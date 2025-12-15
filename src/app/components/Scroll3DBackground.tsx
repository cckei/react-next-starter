'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js';

interface ModelProps {
  scrollProgress: number;
  initialRotation?: { x?: number; y?: number; z?: number };
  position?: [number, number, number];
  floatOffset?: number; // Offset for floating animation to make each model float at different phase
}

function Model({ scrollProgress, initialRotation = {}, position = [0, 0, 0], floatOffset = 0 }: ModelProps) {
  const meshRef = useRef<THREE.Group>(null);
  const [model, setModel] = useState<THREE.Group | null>(null);

  const [materialSettings, setMaterialSettings] = useState({
    color: '#ffffff',
    metalness: 0.5,
    roughness: 0.9,
  });

  useEffect(() => {
    // Load MTL material first, then OBJ
    const mtlLoader = new MTLLoader();
    const objLoader = new OBJLoader();

    mtlLoader.load('/assets/asset_ua.mtl', (materials) => {
      materials.preload();
      objLoader.setMaterials(materials);
      
      objLoader.load('/assets/asset_ua.obj', (object) => {
        // Center the model
        const box = new THREE.Box3().setFromObject(object);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 2 / maxDim;
        
        object.scale.multiplyScalar(scale);
        object.position.sub(center.multiplyScalar(scale));
        
        // Force use materialSettings for all meshes
        object.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            // Always replace material with materialSettings
            child.material = new THREE.MeshStandardMaterial({
              color: materialSettings.color,
              metalness: materialSettings.metalness,
              roughness: materialSettings.roughness,
            });
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        
        setModel(object);
      });
    }, undefined, (error) => {
      console.error('Error loading MTL:', error);
      // Fallback: load OBJ without MTL
      objLoader.load('/assets/asset_ua.obj', (object) => {
        const box = new THREE.Box3().setFromObject(object);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 2 / maxDim;
        
        object.scale.multiplyScalar(scale);
        object.position.sub(center.multiplyScalar(scale));
        
        object.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            // Force use materialSettings
            child.material = new THREE.MeshStandardMaterial({
              color: materialSettings.color,
              metalness: materialSettings.metalness,
              roughness: materialSettings.roughness,
            });
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        
        setModel(object);
      });
    });
  }, [materialSettings]);

  useEffect(() => {
    if (model && meshRef.current) {
      meshRef.current.clear();
      meshRef.current.add(model);
      
      // Apply initial rotation
      if (initialRotation.x !== undefined) {
        meshRef.current.rotation.x = initialRotation.x;
      }
      if (initialRotation.y !== undefined) {
        meshRef.current.rotation.y = initialRotation.y;
      }
      if (initialRotation.z !== undefined) {
        meshRef.current.rotation.z = initialRotation.z;
      }
      
      // Apply initial position
      meshRef.current.position.set(...position);
    }
  }, [model, initialRotation, position]);

  // Update materials when materialSettings changes
  useEffect(() => {
    if (model) {
      model.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          // Force update material with current materialSettings
          if (child.material instanceof THREE.MeshStandardMaterial) {
            child.material.color.set(materialSettings.color);
            child.material.metalness = materialSettings.metalness;
            child.material.roughness = materialSettings.roughness;
          } else {
            // Replace if not the right type
            child.material = new THREE.MeshStandardMaterial({
              color: materialSettings.color,
              metalness: materialSettings.metalness,
              roughness: materialSettings.roughness,
            });
          }
        }
      });
    }
  }, [model, materialSettings]);

  useFrame((state) => {
    if (meshRef.current) {
      // Floating animation - gentle up and down movement
      const time = state.clock.getElapsedTime();
      const floatAmount = Math.sin(time * 0.8 + floatOffset) * 0.15; // Adjust speed (0.8) and amplitude (0.15) as needed
      
      // Rotate based on scroll (add to initial rotation)
      const baseRotationY = initialRotation.y ?? 0;
      const baseRotationX = initialRotation.x ?? 0;
      meshRef.current.rotation.y = baseRotationY + scrollProgress * Math.PI * 2;
      meshRef.current.rotation.x = baseRotationX + scrollProgress * Math.PI * 0.5;
      
      // Scale based on scroll
      const scale = 1 + scrollProgress * 0.5;
      meshRef.current.scale.set(scale, scale, scale);
      
      // Move position based on scroll + floating animation (relative to initial position)
      meshRef.current.position.y = position[1] + scrollProgress * 2 + floatAmount;
    }
  });

  return <group ref={meshRef} />;
}

function Lighting() {
  return (
    <>
      <ambientLight intensity={3} color="#ff003d" />
      <directionalLight position={[10, 10, 5]} intensity={4} color="#ae5ce9" />
      <directionalLight position={[-10, -10, -5]} intensity={0.6} color="#ae5ce9" />
      <pointLight position={[0, 0, 10]} intensity={5} color="#ae5ce9" />
      {/* <pointLight position={[0, 0, -10]} intensity={0.4} color="#ff003d" /> */}
    </>
  );
}

export default function Scroll3DBackground() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const scrollTop = window.scrollY;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollableHeight = documentHeight - windowHeight;
        const progress = scrollableHeight > 0 ? scrollTop / scrollableHeight : 0;
        setScrollProgress(Math.min(progress, 1));
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10"
      style={{ pointerEvents: 'none' }}
    >
      {/* Gradient Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #ffaaff 0%, #ff003d 100%)',
        }}
      />
      
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Lighting />
        {/* Right Top Model */}
        <Model
          scrollProgress={scrollProgress}
          initialRotation={{ x: 0.2, y: 0.5, z: -90 }}
          position={[1.5, 1, 0]}
          floatOffset={0}
        />
        {/* Left Bottom Model */}
        <Model
          scrollProgress={scrollProgress}
          initialRotation={{ x: -0.3, y: -0.8, z: -90 }}
          position={[-1.5, -1, 0]}
          floatOffset={Math.PI} // Offset by PI to make it float out of phase with the other model
        />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
        />
      </Canvas>
    </div>
  );
}

