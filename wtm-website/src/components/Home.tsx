import grid from  '../assets/grid.svg'
import gradient from '../assets/radial-gradient.svg'
import home1 from '../assets/home-imgs/home1.png'
import home2 from '../assets/home-imgs/home2.png'
import home3 from '../assets/home-imgs/home3.png'
import { useCallback, useEffect, useState } from 'react'

function Home() {
    
  const {images} = useImages([home1, home2, home3], 10000)

  return (
    <div className="flex justify-center items-center relative -z-30">
        <div className='flex justify-center items-center relative -z-20'>
            <img src={grid} alt="grid" />
            <img src={gradient} alt="gradient" className='absolute -z-10 ' />
        </div>
        <div className='absolute z-0 w-full h-full flex flex-col justify-center items-center '>
            <div className="xl:text-6xl lg:text-5xl md:text-3xl text-xl max-sm:flex  max-sm:flex-col max-sm:justify-center max-sm:items-center max-sm:gap-1 max-sm:p-4 text-000 md:grid grid-cols-[max-content_max-content] grid-rows-2 gap-6 gap-y-8  mt-auto">
                <h1 className='md:justify-self-end to-right-animate '>Together We</h1>
                <h1 className='xl:text-7xl lg:text-6xl md:text-4xl text-2xl font-semibold bg-gradient-to-r from-[#4FC3F7] to-[#16E7B4] bg-clip-text text-transparent w-fit to-right-animate'>Thrive</h1> 
                <h1 className='md:col-start-2 to-right-animate '>Learn, connect and grow</h1>
            </div>
           <div className='mt-auto flex justify-center items-center gap-4 overflow-hidden transition duration-1000 ease-in-out '>
             {images.map((img, i) => (
                 <img src={img} key={i} alt="wtm" className={`w-96 ${i !== 1 ? 'scale-75 opacity-70' : ''}`}/>
             ))}
           </div>
        </div>

    </div>
  )
}

export default Home

const useImages = (imagesArray: Array<string>, duration: number)=>{
    const [images, setImages] = useState(imagesArray)
    
    const next = useCallback(() => {
        setImages(prev => [...prev.slice(1), prev[0]]);
    }, []);

    useEffect(() => {
        const interval = setInterval(next, duration);
        return () => clearInterval(interval); // Clean up on unmount
    }, [next]); 
    
    return {images}
}