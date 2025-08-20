/** @format */

import React from 'react';
import { SiJavascript, SiTailwindcss } from "react-icons/si";
import {
	FaGit,
	FaReact,
	FaHtml5,
	FaCss3Alt,
	FaPython,
	FaJava,
	FaPhp,
	FaLaravel,
} from "react-icons/fa";

const Skills = () => {
	return (
		<section id='skills'>
			<div className='text-[20px] md:text-[40px] font-sora text-[#FBFBFB] md:leading-[72px]' data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
				Tech skills I have
			</div>
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  p-4 min-[1300px]:grid-cols-5 gap-8' data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200" data-aos-once="true">
				<div className='p-4 shadow-xl rounded-xl hover:shadow-xl hover:shadow-[#ADD8E6] bg-slate-400 text-navbar hover:scale-[1.1] ease-in duration-300'>
					<div className='grid grid-cols-1 gap-4 justify-center items-center'>
						<div className='m-auto'>
							<FaHtml5 className='text-6xl' />
						</div>
						<div className='flex flex-col items-center justify-center'>
							<h3 className='text-2xl font-sora'>HTML</h3>
						</div>
					</div>
				</div>
				<div className='p-4 shadow-xl rounded-xl hover:shadow-xl hover:shadow-[#ADD8E6] bg-slate-400 text-navbar hover:scale-[1.1] ease-in duration-300'>
					<div className='grid grid-cols-1 gap-4 justify-center items-center'>
						<div className='m-auto'>
							<FaCss3Alt className='text-6xl' />
						</div>
						<div className='flex flex-col items-center justify-center'>
							<h3 className='text-2xl font-sora'>CSS</h3>
						</div>
					</div>
				</div>
				<div className='p-4 shadow-xl rounded-xl hover:shadow-xl hover:shadow-[#ADD8E6] bg-slate-400 text-navbar hover:scale-[1.1] ease-in duration-300'>
					<div className='grid grid-cols-1 gap-4 justify-center items-center'>
						<div className='m-auto'>
							<FaPython className='text-6xl' />
						</div>
						<div className='flex flex-col items-center justify-center'>
							<h3 className='text-2xl font-sora'>Python</h3>
						</div>
					</div>
				</div>
				<div className='p-4 shadow-xl rounded-xl hover:shadow-xl hover:shadow-[#ADD8E6] bg-slate-400 text-navbar hover:scale-[1.1] ease-in duration-300'>
					<div className='grid grid-cols-1 gap-4 justify-center items-center'>
						<div className='m-auto'>
							<FaGit className='text-6xl' />
						</div>
						<div className='flex flex-col items-center justify-center'>
							<h3 className='text-2xl font-sora'>Git</h3>
						</div>
					</div>
				</div>
				<div className='p-4 shadow-xl rounded-xl hover:shadow-xl hover:shadow-[#ADD8E6] bg-slate-400 text-navbar hover:scale-[1.1] ease-in duration-300'>
					<div className='grid grid-cols-1 gap-4 justify-center items-center'>
						<div className='m-auto'>
							<FaJava className='text-6xl' />
						</div>
						<div className='flex flex-col items-center justify-center'>
							<h3 className='text-2xl font-sora'>Java</h3>
						</div>
					</div>
				</div>
				<div className='p-4 shadow-xl rounded-xl hover:shadow-xl hover:shadow-[#ADD8E6] bg-slate-400 text-navbar hover:scale-[1.1] ease-in duration-300'>
					<div className='grid grid-cols-1 gap-4 justify-center items-center'>
						<div className='m-auto'>
							<FaPhp className='text-6xl' />
						</div>
						<div className='flex flex-col items-center justify-center'>
							<h3 className='text-2xl font-sora'>PHP</h3>
						</div>
					</div>
				</div>
				<div className='p-4 shadow-xl rounded-xl hover:shadow-xl hover:shadow-[#ADD8E6] bg-slate-400 text-navbar hover:scale-[1.1] ease-in duration-300'>
					<div className='grid grid-cols-1 gap-4 justify-center items-center'>
						<div className='m-auto'>
							<SiJavascript className='text-6xl' />
						</div>
						<div className='flex flex-col items-center justify-center'>
							<h3 className='text-2xl font-sora'>JavaScript</h3>
						</div>
					</div>
				</div>
				<div className='p-4 shadow-xl rounded-xl hover:shadow-xl hover:shadow-[#ADD8E6] bg-slate-400 text-navbar hover:scale-[1.1] ease-in duration-300'>
					<div className='grid grid-cols-1 gap-4 justify-center items-center'>
						<div className='m-auto'>
							<SiTailwindcss className='text-6xl' />
						</div>
						<div className='flex flex-col items-center justify-center'>
							<h3 className='text-2xl font-sora'>Tailwind</h3>
						</div>
					</div>
				</div>
				<div className='p-4 shadow-xl rounded-xl hover:shadow-xl hover:shadow-[#ADD8E6] bg-slate-400 text-navbar hover:scale-[1.1] ease-in duration-300'>
					<div className='grid grid-cols-1 gap-4 justify-center items-center'>
						<div className='m-auto'>
							<FaLaravel className='text-6xl' />
						</div>
						<div className='flex flex-col items-center justify-center'>
							<h3 className='text-2xl font-sora'>Laravel</h3>
						</div>
					</div>
				</div>
				<div className='p-4 shadow-xl rounded-xl hover:shadow-xl hover:shadow-[#ADD8E6] bg-slate-400 text-navbar hover:scale-[1.1] ease-in duration-300'>
					<div className='grid grid-cols-1 gap-4 justify-center items-center'>
						<div className='m-auto'>
							<FaReact className='text-6xl' />
						</div>
						<div className='flex flex-col items-center justify-center'>
							<h3 className='text-2xl font-sora'>React</h3>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Skills;