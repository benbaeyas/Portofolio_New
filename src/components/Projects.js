import React from 'react'
import {DataProject} from '../Data/DataProject';
import Card from './ProjectCard';

const Projects = () => {
  return (
    <section id="projects">
      <div className='text-[20px] md:text-[40px] font-sora font-semibold text-[#FBFBFB] md:leading-[72px] mb-4' data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
        Projects
      </div>      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" > 
        {DataProject.map((project, index) => (
            <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay={index * 150} data-aos-once="true">
                <Card key={index} project={project} />
            </div>
            ))}
      </div>
    </section>
  );
}

export default Projects