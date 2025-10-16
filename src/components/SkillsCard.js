import React from 'react'

const SkillsCardsf = ({skill}) => {
  return (
    <>
        <div key={skill.index} className='flex items-center gap-2 p-3 border border-zinc-600 bg-[#323443] rounded-md hover:bg-zinc-900 group' data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200" data-aos-once="true">
            <div alt='Tools Image' className='w-8 md:w-12  bg-zinc-transparent p-1 group-hover:bg-zinc-900'>
                {skill.icon}
            </div>
            <div>
                <h4 className='text-white text-md md:text-xl'>{skill.name}</h4>
            </div>
        </div>
    </>
  )
}

export default  SkillsCardsf