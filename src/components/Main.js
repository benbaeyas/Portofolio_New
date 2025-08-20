import React from 'react';
import {
	instagram,
	database,
	frontend,
	github,
	linkedin,
} from '../assets/svg/svg';
import Drawable from './Drawable';
import oogway from '../assets/Picture/Oogway.jpg';

const Main = () => {
	// Main section of the portfolio homepage.
	// Displays introduction, interests, life goals, and social links.
	return (
		<section id='home' className='md:py-[30px] py-[30px] flex flex-col'>
			{/* Introduction */}
			<div className=' font-sora font-bold md:text-[56px] text-[24px] md:leading-[72px] md:tracking-[1px] w-full md:w-[80%] bg-[linear-gradient(134deg,_#4CA9FF_40.75%,_#8f5cff_90.52%)] text-transparent bg-clip-text'>
				Hi Im Andreas Benaya
			</div>
			<Drawable />

			{/* Interests Section */}
			<div className='flex flex-col md:flex-row gap-[30px] mt-[35px] md:mt-[69px]'>
				<div className='flex-[2]'>
					<div className='text-[15px] md:text-[28px] font-sora text-[#FBFBFB] md:leading-[72px]'>
						what i am interested for
					</div>
					<div className='text-[10px] md:text-[18px] text-[#d6d6d6] '>
						i am interested in web development, especially in frontend engineering and data analysis.
					</div>
				</div>
				<div className='flex flex-col items-center justify-center md:justify-normal md:flex-row  gap-[30px]  flex-[3]'>
					{/* Frontend Card */}
					<div className='relative flex flex-col justify-center items-center px-3 pt-8 pb-4 w-[262px] bg-[#323443] rounded-[12px] mt-[36px] md:mt-0 hover:scale-110 ease-in-out duration-300'>
						<div className='absolute top-[-36px] p-[1px] rounded-full bg-[linear-gradient(134deg,_#4CA9FF_40.75%,_#8f5cff_90.52%)]'>
							<div className='bg-[#3A3636] p-[17px] rounded-full'>{frontend}</div>
						</div>
						<div className='font-sora text-white text-[16px] font-semibold leading-[72px] tracking-[1px]'>
							Frontend
						</div>
						<div className='text-slate-400 text-[14px] tracking-[1px] leading-6'>
							Most of my projects make me quite 
							interested in the field of frontend development.
						</div>
					</div>
					{/* Data analysis Card */}
					<div className='relative flex flex-col justify-center items-center px-3 pt-8 pb-4 w-[262px] bg-[#323443] rounded-[12px] mt-[36px] md:mt-0 hover:scale-110 ease-in-out duration-300'>
						<div className='absolute top-[-36px] p-[1px] rounded-full bg-[linear-gradient(134deg,_#4CA9FF_40.75%,_#8f5cff_90.52%)]'>
							<div className='bg-[#3A3636] p-[17px] rounded-full'>{database}</div>
						</div>
						<div className='font-sora text-white text-[16px] font-semibold leading-[72px] tracking-[1px]'>
							Data analysis
						</div>
						<div className='text-slate-400 text-[14px] tracking-[1px] leading-6'>
							In some point, i qualite interest on data, specifically on data analyst.
						</div>
					</div>
				</div>
			</div>

			{/* Life Goals and Social Links */}
			<div className='flex flex-col md:flex-row mt-[35px] md:mt-[45px]' data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
				<div className='flex md:items-start items-center justify-center md:justify-normal gap-3'>
					{/* Life Goals Avatar */}
					<div className='md:w-[157px] md:h-[157px] w-[50px] h-[50px] rounded-full bg-[linear-gradient(134deg,_#4CA9FF_40.75%,_#8f5cff_90.52%)] flex justify-center items-center'>
						<img
							className='md:w-[155px] md:h-[155px] w-[49px] h-[49px]  rounded-full bg-[#3A3636]'
							src={oogway}
							alt=''
						/>
					</div>
					{/* Life Goals Text */}
					<div className='flex flex-col ml-2 md:ml-9 mr-5 flex-1 max-w-[499px] '>
						<div className='text-[15px] md:text-[28px] font-sora text-[#FBFBFB] md:leading-[72px]'>
							A wise man once said
						</div>
						<div className='text-[10px] md:text-[18px] text-[#d6d6d6] ' data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
							"Yesterday is history, tomorrow is a mystery, but today is a gift. That is why it is called the present." So maybe today is the gift, that you here to see my portfolio, and i hope you like it.
						</div>
					</div>
				</div>
				{/* Social Media Links */}
				<div className='mt-[35px] md:mt-0 md:ml-[86px] flex flex-col gap-3'>
					<div className='text-[15px] md:text-[28px] font-sora text-[#FBFBFB] md:leading-[72px]' data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
						Lets Connect
					</div>
					<div className='flex gap-[17px]' data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
						<a
							href='https://instagram.com/andreasbenaya'
							target='_blank'
							rel='noopener noreferrer'
							className='hover:scale-[150%] ease-in-out duration-300 cursor-pointer'
						>
							{instagram}
						</a>
						<a
							href='https://github.com/benbaeyas'
							target='_blank'
							rel='noopener noreferrer'
							className='hover:scale-[150%] ease-in-out duration-300 cursor-pointer'
						>
							{github}
						</a>
						<a
							href='https://linkedin.com/in/andreasbenaya'
							target='_blank'
							rel='noopener noreferrer'
							className='hover:scale-[150%] ease-in-out duration-300 cursor-pointer'
						>
							{linkedin}
						</a>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Main;