
import{ useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquareFacebook, faLinkedin, faInstagram } from '@fortawesome/free-brands-svg-icons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e: any) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const mailtoLink = `mailto:wtm.algeries@esi.dz?subject=Contact from ${formData.name}&body=${formData.message}%0AFrom: ${formData.email}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="w-full px-6 py-16 bg-gray-50 block-animate" id="contact">
      <h1 className="text-5xl font-bold text-center mb-4">
        Contact <span className="text-[#42F5C3]">Us</span>
      </h1>
      <p className="text-center text-gray-500 text-lg mb-10">
        If you have any suggestions or want to get in touch, here’s how to find us:
      </p>
      <div className="flex flex-col lg:flex-row gap-10 max-w-6xl mx-auto">
        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 shadow-xl rounded-2xl w-full lg:w-3/5 space-y-6"
        >
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#42F5C3]"
            required
          />
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email"
            placeholder="Your Email Address"
            className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#42F5C3]"
            required
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows={5}
            className="w-full border border-gray-300 px-4 py-3 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#42F5C3]"
            required
          ></textarea>
          <div className="text-center">
            <button
              type="submit"
              className="bg-[#42F5C3] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#32e4b0] transition"
            >
              Submit
            </button>
          </div>
        </form>
        <div className="bg-[#50C1F5] text-white p-8 rounded-2xl w-full lg:w-2/5 space-y-6">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src="/mail.png" alt="Email" className="w-6 h-6" />
              <span className="text-base">wtm.algeries@esi.dz</span>
            </div>
            <div className="flex items-center gap-3">
              <img src="/location.png" alt="Location" className="w-6 h-6" />
              <p className="text-base">Ecole Supérieure d’Informatique, Oued Semar</p>
            </div>
            <div className="flex items-start gap-3">
              <img src="/phone.png" alt="Phone" className="w-6 h-6 mt-1" />
              <div>
                <p>(+213)-123456789</p>
                <p>(+213)-123456789</p>
              </div>
            </div>
          </div>

            <div className="flex justify-center space-x-4 mb-8 mt-12">
            <a href="https://facebook.com/WomenTechmakersAlgiers" target="_blank" rel="noopener noreferrer" className="text-white">
                 <FontAwesomeIcon size='2xl' icon={faSquareFacebook} />
              </a>
              <a href="https://linkedin.com/company/wtm-algiers" target="_blank" rel="noopener noreferrer" className="text-white">
                 <FontAwesomeIcon icon={faLinkedin} size="2xl" />
              </a>
              <a href="https://instagram.com/wtm_algiers" target="_blank" rel="noopener noreferrer" className="text-white">
                <FontAwesomeIcon icon={faInstagram} size="2xl" />
              </a>
            </div>
        </div> 
          {/* Social Media */}
          <div className="flex justify-center space-x-4 mt-10">
            <img src="/fb.png" alt="Facebook" className="w-6 h-6 hover:scale-110 cursor-pointer" />
            <img src="/linkedin.png" alt="LinkedIn" className="w-6 h-6 hover:scale-110 cursor-pointer" />
            <img src="/ig.png" alt="Instagram" className="w-6 h-6 hover:scale-110 cursor-pointer" />
          </div>
          <div className="mt-4 w-full h-48 rounded-lg overflow-hidden">
            <iframe
              title="WTM Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3235.257692739743!2d3.103987214741998!3d36.71316477996479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fa5fe3fc3e6c3%3A0xe0f4d3b6e9f2ecb5!2sESI%20Alger!5e0!3m2!1sen!2sdz!4v1713449403343!5m2!1sen!2sdz"
              width="100%"
              height="100%"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
  );
}
