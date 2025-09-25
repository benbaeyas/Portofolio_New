import React from 'react';
// 1. Import softwareList dari data Anda
import { skillList, softwareList } from '../Data/skillIcons';
import Card from './SkillsCard';
import Orbiting  from './ui/orbiting-skills';

const Skills = () => {
    return (
        <section id='skills'>
            <div className='text-[20px] md:text-[40px] font-sora font-semibold text-[#FBFBFB] md:leading-[72px]' data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
                Tech skills I have
            </div>
            <Orbiting />

            {/* Loop untuk Other Skills */}
            <h4 className='text-center text-white text-xl font-sora font-semibold' data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Other Skills</h4>
            <div className='flex justify-center w-full'>
                <div className='grid grid-cols-2 md:grid-cols-4 p-2 gap-4 md:p-4 md:gap-8'>
                    {skillList.map((skill, index) => (
                        <div key={`skill-${index}`} data-aos="fade-up" data-aos-duration="1000" data-aos-delay={index * 150} data-aos-once="true">
                            <Card skill={skill} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Loop untuk Software */}
            <h4 className='text-center text-white text-xl font-sora font-semibold mt-4' data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">The software I use</h4>
            <div className='flex justify-center w-full'>
                <div className='grid grid-cols-2 md:grid-cols-3 p-2 gap-4 md:p-4 md:gap-8'>
                    {/* 2. Buat loop untuk softwareList */}
                    {softwareList.map((skill, index) => (
                        <div key={`skill-${index}`} data-aos="fade-up" data-aos-duration="1000" data-aos-delay={index * 150} data-aos-once="true">
                            {/* 3. Berikan prop 'software' ke komponen Cardsf */}
                            <Card skill={skill} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;