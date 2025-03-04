import React from 'react'
export default function Contact() {
    return (
    <div className='w-4/5 block-animate ml-32'>
        <h1 className="text-6xl text-center ">Contact <span className="text-[#42F5C3]">Us</span></h1>
        <p className='text-center text-gray-500 text-xl'>If you have any suggestions or you want get in touch with us here where you can find us  </p>
        <div className='flex w-full p-8 gap-4 justify-around'>
            <div className='bg-white text-2xl p-8 flex justify-center flex-col shadow-xl w-3/5 rounded-[20px]'>
            <input className='border-1 pl-4 border-gray-300 rounded-lg ' placeholder='Your Name' type='text'/><br></br>
            <input className='border-1 pl-4 border-gray-300 rounded-lg' placeholder='Your Email Address' type='email'/><br></br>
            <input className='border-1 pl-4 border-gray-300 rounded-lg' placeholder='Your Message' type='text'/><br></br>
            <div className='w-full flex justify-center'>
            <input className='rounded-lg text-white w-1/2 bg-[#42F5C3]' type="submit" value="Submit"/>
            </div>
            </div>
          <div className='bg-[#50C1F5] text-white text-sm w-2/5 pt-8 pl-4 rounded-[20px]'>
          <div className="flex flex-col gap-8 ">
            <div className="flex items-center space-x-3">
              <img src="mail.png" alt="Email" className="w-8 h-8" />
              <span>wtm.algeries@esi.dz</span>
            </div>

            <div className="flex items-center space-x-3">
              <img src="/location.png" alt="Location" className="w-8 h-8" />
              <p>Ecole Supérieure d’Informatique.<br/> Oued Semar</p>
              
            </div>

            <div className="flex items-start space-x-3">
              <img src="/phone.png" alt="Phone" className="w-8 h-8" />
              <div>
                <p>(+213)-123456789</p>
                <p>(+213)-123456789</p>
              </div>
            </div>

          </div>

            <div className="flex justify-center space-x-4 mt-12">
              <img src='/fb.png' alt="Facebook" className="w-6 h-6" />
              <img src="/linkedin.png" alt="LinkedIn" className="w-6 h-6" />
              <img src="/ig.png" alt="Instagram" className="w-6 h-6" />
            </div>
        </div> 
      </div>
    </div>
  )
}
