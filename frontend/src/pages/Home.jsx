import { motion } from 'framer-motion';
import { ArrowRight, Star, TrendingUp, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

// 3D Abstract Object Component
const FloatingShape = () => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <torusKnotGeometry args={[1.2, 0.4, 128, 32]} />
        <meshStandardMaterial 
          color="#4f46e5" 
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
};

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      {/* 3D Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 via-white to-indigo-50 overflow-hidden min-h-[85vh] flex items-center">
        {/* Background abstract blobs */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-40 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between w-full relative z-10">
          
          {/* Left Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 text-center lg:text-left pt-20 lg:pt-0"
          >
            <div className="inline-block px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-sm mb-6 shadow-sm border border-indigo-200 backdrop-blur-md">
              ✨ Welcome to the future of retail
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter leading-[1.1] mb-6">
              Shop <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Smarter.</span><br/>
              Live <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Better.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Experience Sagar Mart. Premium tech, curated collections, and an immersive 3D shopping experience.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <Link to="/products" className="group relative px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg overflow-hidden shadow-[0_10px_40px_-10px_rgba(79,70,229,0.8)] hover:shadow-[0_15px_50px_-10px_rgba(79,70,229,1)] transition-all duration-300 transform hover:-translate-y-1">
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative flex items-center justify-center gap-2">
                  Explore Products <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          </motion.div>
          
          {/* Right 3D Canvas */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-full lg:w-1/2 h-[500px] lg:h-[650px] relative mt-12 lg:mt-0"
          >
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
              <pointLight position={[-10, -10, -10]} intensity={0.5} color="#c084fc" />
              
              <FloatingShape />
              
              <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2.5} far={4} />
              <Environment preset="city" />
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
          </motion.div>

        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <TrendingUp className="w-8 h-8 text-indigo-600" />, title: "Trending Tech", desc: "Access the most demanded electronics globally." },
              { icon: <ShieldCheck className="w-8 h-8 text-indigo-600" />, title: "Sagar Shield", desc: "Bank-grade encrypted payments." },
              { icon: <Star className="w-8 h-8 text-indigo-600" />, title: "Alpha Quality", desc: "Only the highest rated premium goods." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.08)] transition-all duration-300"
              >
                <div className="bg-indigo-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-indigo-600">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-500 font-medium leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
