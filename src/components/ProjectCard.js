import React from "react";

const ProjectCard = (props) => {
return (
    <div className="relative items-center justify-center h-auto w-full shadow-xl shadow-slate-600 rounded-xl group hover:bg-white hover:scale-[1.05] ease-in-out duration-500" data-aos="fade-up" data-aos-duration="1000" data-aos-delay={props.dataAosDelay} data-aos-once="true">
        <img
            className="rounded-xl group-hover:opacity-10"
            src={props.backgroundImg}
            alt="/"
        />
        <div className="hidden group-hover:block absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
            <div className="relative flex flex-col items-center gap-2 grid grid-cols-1">
                <div className="flex items-center justify-center text-6xl">
                    {props.tech}
                </div>
                {props.urldemo && (
                    <a
                        className="text-center py-3 rounded-lg bg-[linear-gradient(134deg,_#4CA9FF_40.75%,_#8f5cff_90.52%)] text-navbar font-bold text-lg cursor-pointer hover:shadow-md hover:shadow-slate-300 ease-in duration-300 p-2"
                        href={props.urldemo}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Go to Demo
                    </a>
                )}
                {props.urlgit && (
                    <a
                    className="text-center py-3 rounded-lg bg-[linear-gradient(134deg,_#4CA9FF_40.75%,_#8f5cff_90.52%)] text-navbar font-bold text-lg cursor-pointer hover:shadow-md hover:shadow-slate-300 ease-in duration-300 p-2"
                    href={props.urlgit}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Go to GitHub
                </a>
                )}
            </div>
        </div>
        <div className="p-5">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{props.title}</h5>
            <p className="mb-3 font-normal text-slate-400">{props.description}</p>
        </div>
    </div>
);
};

export default ProjectCard;