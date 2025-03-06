import grid from  '../assets/grid.svg'
import gradient from '../assets/radial-gradient.svg'
import home1 from '../assets/home-imgs/home1.png'
import home2 from '../assets/home-imgs/home2.png'
import home3 from '../assets/home-imgs/home3.png'
import {useState } from 'react'

function Home() {
    
  const [images, setImages] = useState([home1,home2, home3])

  return (
    <div className="flex justify-center items-center relative -z-30">
        <div className='flex justify-center items-center relative -z-20'>
            <img src={grid} alt="grid" />
            <img src={gradient} alt="gradient" className='absolute -z-10 ' />
        </div>
        <div className='absolute z-0 w-full h-full flex flex-col justify-center items-center '>
            <div className="xl:text-6xl lg:text-5xl md:text-3xl text-xl max-md:flex  max-md:flex-col max-md:justify-center max-md:items-center max-md:gap-1 max-md:p-4  text-000  md:grid grid-cols-[max-content_max-content] grid-rows-2 gap-6 gap-y-8 md:p-6 lg:p-0 mt-auto">
                <h1 className='md:justify-self-end to-right-animate '>Together We</h1>
                <h1 className='xl:text-7xl lg:text-6xl md:text-4xl text-2xl font-semibold bg-gradient-to-r from-[#4FC3F7] to-[#16E7B4] bg-clip-text text-transparent w-fit to-right-animate'>Thrive</h1> 
                <h1 className='md:col-start-2 to-right-animate '>Learn, connect and grow</h1>
            </div>
           <div className='mt-auto lg:h-96 md:h-72 h-52 w-full overflow-hidden gap-4 relative '>
             {images.map((img, i) => (
                <img src={img} key={i} alt="wtm" className={`absolute left-full lg:w-96 lg:h-96  md:w-72 md:h-72 w-52 h-52 md:object-cover object-contain object-center scroll-animate `} style={{ animationDelay: `${30 / images.length * (images.length - (i+1) ) * -1}s` }} />
             ))}
           </div>
        </div>

    </div>
  )
}

export default Home

