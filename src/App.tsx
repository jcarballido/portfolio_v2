const year = new Date().getFullYear();
import { useState } from 'react';
import { projects } from './data/projects'
import Link from './assets/arrow-up-right-svgrepo-com.svg'

function Projects() {

  const [ active,setActive ] = useState<{id:string|null}>({id:null})

  return(
    <div className=' flex flex-col gap-10'>
      {
        projects.map(p => (
          <div className='flex flex-col gap-2 ' >
            <a className='group border-b border-[#778493]/20 font-semibold flex justify-between  items-center '  href={p.link}  target="_blank" rel="noopener noreferrer">
              <div className='bg-[length:300%_100%] bg-[position:150%_0] bg-[linear-gradient(90deg,#A8A9A3_40%,#20232A_50%,#A8A9A3_60%)] animate-[shimmer_2s_linear] [animation-delay:1500ms] bg-clip-text text-transparent'>
                {p.name}  
              </div>
              <div className='relative flex items-center'>
                <div className='absolute opacity-0 transition-all group-hover:visible group-hover:-translate-x-full group-hover:duration-300 group-hover:opacity-100 px-2 font-light'>Demo</div>
                <div className='shimmer-mask ' />
              </div>
            </a>
            {/* <div className='h-10 bg-gray-300'/>  */}
            <div className='text-[#91A0AF]'>
              {p.summary}
            </div>
            <div className='flex  gap-2 flex-wrap md:flex-nowrap'>
              {p.stack.map(s => {
                return(
                  <div className='bg-[#2B3039] rounded-lg px-1 text-[#91A0AF]/90'>
                    {s}
                  </div>
                )
              })}
            </div>
          </div>
        ))
      }
    </div>
  )
}

function App() {
  return (
    <div className="w-screen overflow-x-hidden md:h-screen md:overflow-hidden flex justify-center font-test bg-[#20232A] text-[#A8A9A3]  items-center ">
      {/* <div className="sm:w-1/2 px-6 py-16 sm:py-40 sm:px-8 flex flex-col "> */}
        <main className="flex flex-col gap-6 lg:w-1/2 w-5/6 px-2 py-16  sm:px-8 ">
          <div className='w-full'>
            <div className='w-full tracking-tighter text-xl text-[#D0C4AD] flex sm:justify-between flex-col items-start sm:flex-row animate-haze sm:items-center'>
              <div className='flex justify-center items-center font-test font-bold '>Jesus Carballido</div>
              <div className="font-normal text-sm  flex gap-6 items-center justify-center tracking-wide " >
                <a href='/Jesus_Carballido_Full_Stack_Resume.pdf' target='_blank' rel="noopener noreferrer" className=' '>resume</a>
                <a href='mailto:jcarballido.fseng@gmail.com'>email</a>
                <a href='https://github.com/jcarballido' target='_blank' rel="noopener noreferrer">github</a>
              </div>
            </div>
            {/* <div className='h-1 flex justify-end'>
              <div className='h-full w-[95%] border-t-2'></div>
            </div> */}
            <div className='text-[#91A0AF] font-light  animate-haze'>
              {/* <div className=''>Full-Stack Developer</div> */}
              Chicago, IL
            </div>
          </div>
            <div className='w-full animate-haze delay-1000 [animation-delay:1s]'>
              Mechanical engineer turned full-stack software developer, building internal tools that solve business problems. 
            </div>

          <Projects />
        </main>
{/* 
        <footer className="border-t border-ink-100 pt-8 text-sm  flex gap-6">
          <div>resume</div>
          <div>email</div>
          <div>github</div>
        </footer> */}

      </div>
    // </div>
  );
}

export default App;
