import React from 'react'
import {DataProject} from '../Data/DataProject';

const Projects = () => {
  return (
    <section id="projects">
      <div className='text-[20px] md:text-[40px] font-sora text-[#FBFBFB] md:leading-[72px]' data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
        Projects
      </div>      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" > 
        {DataProject.map((project, index) => (
        <div key={project.id} className="relative items-center justify-center h-auto w-full shadow-xl shadow-slate-600 rounded-xl group hover:bg-white hover:scale-[1.05] ease-in-out duration-500" data-aos="fade-up" data-aos-duration="1000" data-aos-delay={index * 150} data-aos-once="true">
            <img
                className="rounded-xl group-hover:opacity-10"
                src={project.backgroundImg}
                alt="/"
            />
            <div className="hidden group-hover:block absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
                <div className="relative flex flex-col items-center gap-2 grid grid-cols-1">
                    <div className="flex items-center justify-center text-6xl">
                        {project.tech}
                    </div>
                    {project.urldemo && (
                        <a
                            className="text-center py-3 rounded-lg bg-[linear-gradient(134deg,_#4CA9FF_40.75%,_#8f5cff_90.52%)] text-navbar font-bold text-lg cursor-pointer hover:shadow-md hover:shadow-slate-300 ease-in duration-300 p-2"
                            href={project.urldemo}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Go to Demo
                        </a>
                    )}
                    {project.urlgit && (
                        <a
                        className="text-center py-3 rounded-lg bg-[linear-gradient(134deg,_#4CA9FF_40.75%,_#8f5cff_90.52%)] text-navbar font-bold text-lg cursor-pointer hover:shadow-md hover:shadow-slate-300 ease-in duration-300 p-2"
                        href={project.urlgit}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Go to GitHub
                    </a>
                    )}
                </div>
            </div>
            <div className="p-5">
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{project.title}</h5>
                <p className="mb-3 font-normal text-slate-400">{project.description}</p>
            </div>
        </div>
      ))}
      </div>
    </section>
  );
}

export default Projects