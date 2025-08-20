import React from 'react'
import FotoDiri from '../assets/Picture/Foto Diri.png';

const About = () => {
return (
    <section id='about'>
        <div className='text-[20px] md:text-[40px] font-sora text-[#FBFBFB] md:leading-[72px]' data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
            About me
        </div>
        <div className='flex flex-col items-center xl:items-stretch xl:flex-row gap-9 mt-[40px]' data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
            <img
                className='object-cover w-[200px] h-[200px] md:w-[300px] md:h-[300px] rounded-[20px]'
                src={FotoDiri}
                alt=''
            />
            <div className='bg-[#323443] p-[20px] text-slate-200 rounded-[20px] md:mr-20 flex flex-col gap-4' data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500" data-aos-once="true">
                <span className='block text-[22px] md:text-[32px] text-[#FBFBFB] mb-2'>
                    Introduce Myself
                </span>
                <span className='text-[16px] md:text-[18px]'>
                    Allow me to introduce myself. I'm Andreas Benaya, a student with a deep passion for technology. I've honed my technical skills through various projects, including website development using the Laravel and React frameworks. I've also expanded my knowledge by exploring related fields such as data analysis, graphic design, and game development. This combination of skills allows me to not only write code but also to understand data and design compelling user experiences. My current focus is on mastering the latest technologies so I can deliver innovative and relevant solutions. I'm open to discussing how my skills can help you achieve your goals.
                </span>
            </div>
        </div>
    </section>
)
}

export default About