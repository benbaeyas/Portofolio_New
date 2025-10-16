import './App.css';
import Navbar from './components/Navbar';
import Main from './components/Main';
import PreLoader from './components/PreLoader';
import About from './components/About';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Projects from './components/Projects';

function App() {
  return (
    <>
      <PreLoader />
      <div
        id='Porto'
        className='px-[30px] md:px-[100px] w-full bg-black-2 flex flex-col'>
        <Navbar />
        <div className='mt-[70px] md:mt-[100px]'>
          <Main />
          <hr className='bg-[#4D4D4D] border-none h-[1px] my-5' data-aos="fade-up" data-aos-duration="1000" data-aos-once="true" />
          <About />
          <hr className='bg-[#4D4D4D] border-none h-[1px] my-5' data-aos="fade-up" data-aos-duration="1000" data-aos-once="true" />
          <Skills />
          <hr className='bg-[#4D4D4D] border-none h-[1px] my-5' data-aos="fade-up" data-aos-duration="1000" data-aos-once="true" />
          <Projects />
          <hr className='bg-[#4D4D4D] border-none h-[1px] my-10' data-aos="fade-up" data-aos-duration="500" data-aos-once="true" data-aos-delay="700" />
          <Resume />
        </div>
      </div>
    </>
  );
}

export default App;
