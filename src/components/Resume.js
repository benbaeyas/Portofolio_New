import React from 'react'
import CV from '../assets/CV Andreas Benaya.pdf';

const Resume = () => {
    const today = new Date();
    const dateString = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    
    return (
        <section id='resume'>
            <div className="relative border border-zinc-600 bg-[#323443] text-[#FBFBFB] py-20 px-4 sm:px-8 md:px-16 overflow-hidden font-sora rounded-md" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true" data-aos-delay="300">
                <div 
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[20vw] md:text-[15vw] font-black text-[#FBFBFB] opacity-10 pointer-events-none z-0"
                    aria-hidden="true"
                >
                    Andreas
                </div>
                <h5 className="text-[20px] md:text-[40px] font-sora font-semibold text-[#FBFBFB]">View My Resume</h5>
                <p className="mb-5 text-base text-[#FBFBFB] sm:text-lg">
                    View or download my CV/Resume directly to see my experience and skills.
                </p>
                <div className="items-center justify-center space-x-4 mb-16 mt-10">
                    <a
                        href={CV}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white text-[#323443] rounded-lg inline-flex items-center justify-center px-4 py-2.5 transition-transform hover:scale-105"
                    >
                        {/* Resume/CV Icon */}
                        <svg className="me-3 w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 17l4 4 4-4M12 21V3" />
                            <rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                        </svg>
                        <div className="text-left">
                            <div className="mb-1 text-xs">View or Download</div>
                            <div className="-mt-1 font-sans text-sm font-semibold">CV / Resume</div>
                        </div>
                    </a>
                </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-4">
                <div className="p-6 rounded-lg group">
                    <h6 className="font-sora text-lg font-semibold mb-2 text-[#FBFBFB]">Certification</h6>
                    <ul className="list-disc list-inside text-[#FBFBFB] text-left">
                        <li>Data Craft Academy: Python Essentials for Data Enthusiasts | 2025</li>
                        <li>HackerRank: React (basic) | 2025</li>
                    </ul>
                </div>
                <div className="p-6 rounded-lg group">
                    <h6 className="font-sora text-lg font-semibold mb-2 text-[#FBFBFB]"> Organizational Experience</h6>
                    <ul className="list-disc list-inside text-[#FBFBFB] text-left">
                        <li>Registration Division | October 2023 – November 2023 VSDL S3</li>
                        <li>PSDM Member | January 2024 – January 2025 UKM Veteran Esport</li>
                        <li>Competition Division | July 2024 – August 2024 MSL x Diesnat FIK</li>
                    </ul>
                </div>
                {/* Div untuk copyright dan tanggal dipindahkan ke luar dari grid */}
            </div>
            {/* 1. Buat kontainer flex baru untuk menengahkan konten ke kanan */}
            <div className="flex justify-end mt-8">
                <div className="flex items-center gap-6 text-sm text-slate-400">
                    <span>©2025 Andreas Benaya</span>
                    <span>{dateString.replace(',', ' ,')}</span>
                </div>
            </div>
        </div>
    </section>
)
}

export default Resume