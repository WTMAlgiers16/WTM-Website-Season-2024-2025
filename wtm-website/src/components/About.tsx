import about from '../assets/about.png'
import stars from '../assets/stars.svg'
import stars2 from '../assets/stars2.svg'
function About() {
  return (
    <div className='relative'>
        <div className="flex flex-col gap-16 justify-center items-center m-14 relative ">
            <h1 className="text-6xl text-000 text-center block-animate">About <span className="text-4fc3f7">WTM Algiers</span></h1>
            <div className="flex gap-12 justify-center items-center block-animate">
                <p className="text-3xl leading-normal font-normal text-start text-6D6D6D max-w-prose">
                    WTM Algiers is a local chapter of Google’s Women Techmakers program, dedicated to empowering women in tech. It offers events, workshops, and mentorship to support women’s growth in technology and create an inclusive community in Algiers.
                </p>
                <img src={about} alt="about" className="w-md block-animate"/>
            </div>
            <img src={stars} alt="stars" className="w-24 absolute top-4 left-12 block-animate"/>
        </div>
        <img src={stars2} alt="stars" className="w-[500px] absolute -z-10 -top-48 -right-0 "/>
    </div>
    
  )
}

export default About