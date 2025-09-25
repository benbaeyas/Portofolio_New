"use client"
import React, { useEffect, useState, memo, useRef } from 'react';
import { iconComponents } from '../../Data/skillIcons';

// --- Komponen Icon yang Dimemoized ---
const SkillIcon = memo(({ type }) => {
  const IconComponent = iconComponents[type]?.component;
  return IconComponent ? <IconComponent /> : null;
});
SkillIcon.displayName = 'SkillIcon';

// --- Konfigurasi untuk Skill yang Mengorbit ---
// Nilai-nilai ini sekarang adalah nilai dasar (base values)
const skillsConfig = [
  // Orbit Bagian Dalam
  {
    id: 'html',
    orbitRadius: 100,
    size: 40,
    speed: 1,
    iconType: 'html',
    phaseShift: 0,
    glowColor: 'cyan',
    label: 'HTML5'
  },
  {
    id: 'css',
    orbitRadius: 100,
    size: 45,
    speed: 1,
    iconType: 'css',
    phaseShift: (2 * Math.PI) / 3,
    glowColor: 'cyan',
    label: 'CSS3'
  },
  {
    id: 'javascript',
    orbitRadius: 100,
    size: 40,
    speed: 1,
    iconType: 'javascript',
    phaseShift: (4 * Math.PI) / 3,
    glowColor: 'cyan',
    label: 'JavaScript'
  },
  // Orbit Bagian Luar
  {
    id: 'react',
    orbitRadius: 180,
    size: 50,
    speed: -0.6,
    iconType: 'react',
    phaseShift: 0,
    glowColor: 'purple',
    label: 'React'
  },
  {
    id: 'laravel',
    orbitRadius: 180,
    size: 45,
    speed: -0.6,
    iconType: 'laravel',
    phaseShift: (2 * Math.PI) / 3,
    glowColor: 'purple',
    label: 'Laravel'
  },
  {
    id: 'tailwind',
    orbitRadius: 180,
    size: 40,
    speed: -0.6,
    iconType: 'tailwind',
    phaseShift: (4 * Math.PI) / 3,
    glowColor: 'purple',
    label: 'Tailwind CSS'
  },
];

// --- Komponen Skill Mengorbit yang Dimemoized ---
// Sekarang menerima 'scale' sebagai prop
const OrbitingSkill = memo(({ config, angle, scale }) => {
  const [isHovered, setIsHovered] = useState(false);
  // Ukuran dan radius dikalikan dengan faktor skala
  const { orbitRadius, size, iconType, label } = config;
  const scaledRadius = orbitRadius * scale;
  const scaledSize = size * scale;

  const x = Math.cos(angle) * scaledRadius;
  const y = Math.sin(angle) * scaledRadius;

  return (
    <div
      className="absolute top-1/2 left-1/2 transition-all duration-300 ease-out"
      data-aos="fade-up" data-aos-duration="1000" data-aos-once="true"
      style={{
        width: `${scaledSize}px`,
        height: `${scaledSize}px`,
        transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`,
        zIndex: isHovered ? 20 : 10,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`
          relative w-full h-full p-2 bg-gray-800/90 backdrop-blur-sm
          rounded-full flex items-center justify-center
          transition-all duration-300 cursor-pointer
          ${isHovered ? 'scale-125 shadow-2xl' : 'shadow-lg hover:shadow-xl'}
        `}
        style={{
          boxShadow: isHovered
            ? `0 0 30px ${iconComponents[iconType]?.color}40, 0 0 60px ${iconComponents[iconType]?.color}20`
            : undefined
        }}
      >
        <SkillIcon type={iconType} />
        {isHovered && (
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900/95 backdrop-blur-sm rounded text-xs text-white whitespace-nowrap pointer-events-none">
            {label}
          </div>
        )}
      </div>
    </div>
  );
});
OrbitingSkill.displayName = 'OrbitingSkill';

// --- Komponen Jalur Orbit yang Dioptimalkan ---
// Sekarang menerima 'scale' sebagai prop
const GlowingOrbitPath = memo(({ radius, glowColor = 'cyan', animationDelay = 0, scale }) => {
  const glowColors = {
    cyan: {
      primary: 'rgba(6, 182, 212, 0.4)',
      secondary: 'rgba(6, 182, 212, 0.2)',
      border: 'rgba(6, 182, 212, 0.3)'
    },
    purple: {
      primary: 'rgba(147, 51, 234, 0.4)',
      secondary: 'rgba(147, 51, 234, 0.2)',
      border: 'rgba(147, 51, 234, 0.3)'
    }
  };

  const colors = glowColors[glowColor] || glowColors.cyan;
  // Radius dikalikan dengan faktor skala
  const scaledRadius = radius * scale;

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
      style={{
        width: `${scaledRadius * 2}px`,
        height: `${scaledRadius * 2}px`,
        animationDelay: `${animationDelay}s`,
      }}
    >
      {/* Latar belakang yang bercahaya */}
      <div
        className="absolute inset-0 rounded-full animate-pulse"
        style={{
          background: `radial-gradient(circle, transparent 30%, ${colors.secondary} 70%, ${colors.primary} 100%)`,
          boxShadow: `0 0 60px ${colors.primary}, inset 0 0 60px ${colors.secondary}`,
          animation: 'pulse 4s ease-in-out infinite',
          animationDelay: `${animationDelay}s`,
        }}
      />

      {/* Cincin statis untuk kedalaman */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          border: `1px solid ${colors.border}`,
          boxShadow: `inset 0 0 20px ${colors.secondary}`,
        }}
      />
    </div>
  );
});
GlowingOrbitPath.displayName = 'GlowingOrbitPath';

// --- Komponen Utama ---
export default function OrbitingSkills() {
  const [time, setTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [scale, setScale] = useState(1); // State untuk faktor skala
  const containerRef = useRef(null); // Ref untuk kontainer utama

  // Efek untuk mengukur kontainer dan mengatur skala
  useEffect(() => {
    const BASE_WIDTH = 450; // Lebar dasar desain (desktop)

    const updateScale = () => {
      if (containerRef.current) {
        const currentWidth = containerRef.current.offsetWidth;
        setScale(currentWidth / BASE_WIDTH);
      }
    };

    updateScale(); // Panggil saat pertama kali render
    window.addEventListener('resize', updateScale); // Panggil saat window di-resize

    return () => window.removeEventListener('resize', updateScale);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    let animationFrameId;
    let lastTime = performance.now();

    const animate = (currentTime) => {
      const deltaTime = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      setTime(prevTime => prevTime + deltaTime);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  const orbitConfigs = [
    { radius: 100, glowColor: 'cyan', delay: 0 },
    { radius: 180, glowColor: 'purple', delay: 1.5 }
  ];

  return (
    <main className="w-full flex items-center justify-center overflow-hidden -mt-8 md:-mt-16" >
      {/* Pola latar belakang */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #374151 0%, transparent 50%),radial-gradient(circle at 75% 75%, #4B5563 0%, transparent 50%)`,
          }}
        />
      </div>

      <div
        ref={containerRef} // Tambahkan ref ke kontainer
        className="relative w-[320px] h-[370px] sm:w-[400px] sm:h-[450px] md:w-[450px] md:h-[500px] flex items-center justify-center"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Icon "Code" di tengah dibuat responsif dengan scale */}
        <div
          className="bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center z-10 relative shadow-2xl"
          style={{
            width: `${80 * scale}px`,
            height: `${80 * scale}px`,
          }}
        >
          <div className="absolute inset-0 rounded-full bg-cyan-500/30 blur-xl animate-pulse"></div>
          <div className="absolute inset-0 rounded-full bg-purple-500/20 blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="relative z-10" style={{ transform: `scale(${scale})` }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="url(#gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06B6D4" />
                  <stop offset="100%" stopColor="#9333EA" />
                </linearGradient>
              </defs>
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
          </div>
        </div>

        {/* Render jalur orbit yang bercahaya dengan prop 'scale' */}
        {orbitConfigs.map((config) => (
          <GlowingOrbitPath
            key={`path-${config.radius}`}
            radius={config.radius}
            glowColor={config.glowColor}
            animationDelay={config.delay}
            scale={scale}
          />
        ))}

        {/* Render icon skill yang mengorbit dengan prop 'scale' */}
        {skillsConfig.map((config) => {
          const angle = time * config.speed + (config.phaseShift || 0);
          return (
            <OrbitingSkill
              key={config.id}
              config={config}
              angle={angle}
              scale={scale}
            />
          );
        })}
      </div>
    </main>
  );
}