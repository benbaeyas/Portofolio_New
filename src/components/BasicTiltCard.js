import React from 'react';
// Path alias '@' diubah menjadi path relatif './ui'
import { Tilt } from "./ui/tilt";
import { Spotlight } from "./ui/spotlight";
import FotoDiri from '../assets/Picture/Foto Diri.png';

function BasicTiltCard() {

  return (
    // 1. <Tilt> dikembalikan untuk membungkus seluruh div agar miring bersamaan.
    <Tilt rotationFactor={8} isReverse>
      <div
        style={{
          borderRadius: '12px', // Radius diterapkan pada bingkai
        }}
        // 2. 'w-full' diubah menjadi 'w-[270px]' untuk ukuran yang lebih pas.
        className='flex w-[270px] flex-col overflow-hidden border border-zinc-950/10 bg-white dark:border-zinc-50/10 dark:bg-zinc-900'
      >
        <img
          src={FotoDiri}
          alt='Foto Diri'
          // 3. Gambar mengisi penuh bingkai. Kelas 'round' yang tidak valid dihapus.
          className='h-full w-full object-cover'
        />
      </div>
    </Tilt>
  );
}

function TiltSpotlight() {
  return (
    <div className='aspect-video max-w-sm'>
      <Tilt
        rotationFactor={6}
        isReverse
        style={{
          transformOrigin: 'center center',
        }}
        springOptions={{
          stiffness: 26.7,
          damping: 4.1,
          mass: 0.2,
        }}
        className='group relative rounded-lg'
      >
        <Spotlight
          className='z-10 from-white/50 via-white/20 to-white/10 blur-2xl'
          size={248}
          springOptions={{
            stiffness: 26.7,
            damping: 4.1,
            mass: 0.2,
          }}
        />
        <img
          src={FotoDiri}
          alt='Foto Diri'
          className='h-full w-full rounded-lg object-cover grayscale duration-700 group-hover:grayscale-0'
        />
      </Tilt>
      <div className='flex flex-col space-y-0.5 pb-0 pt-3'>
        <h3 className='font-mono text-sm font-medium text-zinc-500 dark:text-zinc-400'>
          Andreas Benaya
        </h3>
        <p className='text-sm text-black dark:text-white'>Portfolio</p>
      </div>
    </div>
  );
}

export { BasicTiltCard, TiltSpotlight };