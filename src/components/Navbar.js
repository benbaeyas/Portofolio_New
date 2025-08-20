import React, { useEffect, useState} from 'react'
import { IoClose } from 'react-icons/io5';
import { AiOutlineMenu } from 'react-icons/ai';

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleActiveNav = () => {
            const sections = document.querySelectorAll('section');
            const top = window.scrollY;
            let found = false;
            sections.forEach(sec => {
                const offset = sec.offsetTop - 100;
                const height = sec.offsetHeight;
                const id = sec.getAttribute('id');
                if (top >= offset && top < offset + height && id) {
                    setActiveSection(id);
                    found = true;
                }
            });
            if (!found) setActiveSection('');
        };
        window.addEventListener('scroll', handleActiveNav);
        return () => window.removeEventListener('scroll', handleActiveNav);
    }, []);

    const [nav,setnav] = useState(false);
    const [shadow,setshadow] = useState(false);

    useEffect(() => {
        const handlrShadow = () => {
            if (window.scrollY >= 50) {
                setshadow(true);
            } else {
                setshadow(false);
            }
        };
        window.addEventListener('scroll', handlrShadow);
        return () => window.removeEventListener('scroll', handlrShadow);
    }, []);
    return (
    <div className={`navbar-shadow fixed right-0 px-[30px] 
    md:px-[100px] bg-black-2 h-[70px] md:h-[100px] w-full z-[1000] flex items-center justify-between text-white ${shadow ? "active-shadow" : ""}`}> 
                <a className='font-poppins font-bold text-[24px]' href='#home'>Andreas Benaya</a>
                {/* Animasi shadow dengan transisi ease-in dan ease-out */}
                <style>{`
                    .navbar-shadow {
                        transition: box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1);
                    }
                    .active-shadow {
                        box-shadow: 0 8px 32px 0 rgba(15, 23, 42, 0.7);
                    }
                `}</style>
        <nav>
            <ul className={`md:flex gap-2 md:items-center md:pb-0 pb-12 px-[30px] absolute md:static md:z-auto bg-black-2 z-[100] left-0 w-full md:w-auto  transition-all duration-300 ease-in ${
                nav ? 'top-[70px]' : 'top-[-490px]'}`}>
                {/* Tambahkan style global agar setiap section target punya scroll-margin-top sesuai tinggi navbar */}
                <style>{`
                    section {
                        scroll-margin-top: 100px;
                    }
                `}</style>
                <li className='bg-[linear-gradient(134deg,_#4CA9FF_40.75%,_#8f5cff_90.52%)] hover:text-transparent bg-clip-text xl:hover:scale-110 cursor-pointer p-2'>
                    <a href='#home' className={activeSection === 'home' ? 'active' : ''}>Home</a>
                </li>
                <li className='bg-[linear-gradient(134deg,_#4CA9FF_40.75%,_#8f5cff_90.52%)] hover:text-transparent bg-clip-text xl:hover:scale-110 cursor-pointer p-2'>
                    <a href='#about' className={activeSection === 'about' ? 'active' : ''}>About</a>
                </li>
                <li className='bg-[linear-gradient(134deg,_#4CA9FF_40.75%,_#8f5cff_90.52%)] hover:text-transparent bg-clip-text xl:hover:scale-110 cursor-pointer p-2'>
                    <a href='#skills' className={activeSection === 'skills' ? 'active' : ''}>Skills</a>
                </li>
                <li className='bg-[linear-gradient(134deg,_#4CA9FF_40.75%,_#8f5cff_90.52%)] hover:text-transparent bg-clip-text xl:hover:scale-110 cursor-pointer p-2'>
                    <a href='#projects' className={activeSection === 'projects' ? 'active' : ''}>Projects</a>
                </li>
                <li className='bg-[linear-gradient(134deg,_#4CA9FF_40.75%,_#8f5cff_90.52%)] hover:text-transparent bg-clip-text xl:hover:scale-110 cursor-pointer p-2'>
                    <a href='#resume' className={activeSection === 'resume' ? 'active' : ''}>CV/Resume</a>
                </li>
            </ul>
        </nav>
                {/* Style untuk link aktif */}
                <style>{`
                    .navbar-shadow nav a.active {
                        color: #4CA9FF;
                        font-weight: bold;
                        text-shadow: 0 2px 8px #8f5cff;
                    }
                `}</style>
			<div
				className='flex md:hidden text-2xl font-bold '
				onClick={() => setnav(!nav)}>
				{!nav ? <AiOutlineMenu /> : <IoClose />}
			</div>
    </div>
  )
};

export default Navbar