import React from "react";

const ProjectCard = ({project}) => {
return (
    <div key={project.id} className="relative items-center justify-center h-full w-full border border-zinc-600 bg-[#323443] rounded-xl group hover:bg-zinc-900 group-hover:text-opacity-10 hover:scale-[1.05] ease-in-out duration-500 overflow-hidden select-none">
        <img
            className="w-full group-hover:opacity-10 ease-in-out duration-500 overflow-hidden"
            src={project.backgroundImg}
            alt="/"
        />
        <div className="p-5">
            <h5 className="mb-2 text-2xl font-sora font-bold tracking-tight text-gray-900 dark:text-white group-hover:text-opacity-10 ease-in-out duration-500">{project.title}</h5>
            <p className="mb-3 font-normal text-slate-400 group-hover:text-opacity-10 ease-in-out duration-500">{project.description}</p>
        </div>
        <div className="hidden group-hover:block absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
            <div className="relative items-center gap-2 grid grid-cols-1">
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
    </div>
);
};

export default ProjectCard;