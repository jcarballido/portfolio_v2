const year = new Date().getFullYear();
import { useState } from 'react';
import { projects } from './data/projects'
import Link from '../public/arrow-up-right-svgrepo-com.svg'

function Projects() {

  const [ active,setActive ] = useState<{id:string|null}>({id:null})

  return(
    <div className=' flex flex-col gap-10'>
      {
        projects.map(p => (
          <div className='flex flex-col gap-2' >
            <a className='border-b border-[#778493]/20 font-semibold flex justify-between  items-center'  href={p.link}  target="_blank" rel="noopener noreferrer">
              <div className=''>
                {p.name}
              </div>
              <img src={Link} className='max-w-8 ' />
            </a>
            {/* <div className='h-10 bg-gray-300'/>  */}
            <div className='text-[#91A0AF]'>
              {p.summary}
            </div>
            <div className='flex gap-2 p-1 '>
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
    <div className="w-screen h-screen flex justify-center font-test bg-[#20232A] text-[#A8A9A3]">
      <div className="sm:w-1/2 px-6 py-16 sm:py-40 sm:px-8 flex flex-col">
        <main className="flex-1  flex flex-col gap-10 ">
          <div className='w-full'>
            <div className='w-full tracking-tighter text-xl text-[#D0C4AD] flex justify-between '>
              <div className='flex justify-center items-center font-test font-bold'>Jesus Carballido</div>
              <div className=" font-normal text-sm  flex gap-6 items-center justify-center tracking-wide " >
                <div>resume</div>
                <div>email</div>
                <div>github</div>
              </div>
            </div>
            {/* <div className='h-1 flex justify-end'>
              <div className='h-full w-[95%] border-t-2'></div>
            </div> */}
            <div className='text-[#91A0AF] font-light'>
              {/* <div className=''>Full-Stack Developer</div> */}
              <div className=''>Chicago, IL</div>
            </div>
            <div className='w-full pt-6'>
              Mechanical engineer turned full-stack software developer, building internal tools that solve business problems. 
            </div>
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
    </div>
  );
}

export default App;
