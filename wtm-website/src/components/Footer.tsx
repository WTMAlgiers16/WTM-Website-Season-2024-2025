import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faSquareFacebook, faLinkedin, faInstagram} from '@fortawesome/free-brands-svg-icons' 
const Footer = () => {
  return (
    <footer className="bg-blue-500 text-white px-4 py-8 mt-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Footer Top Section */}
        <div className="flex flex-row justify-between gap-8">
          {/* About Section */}
          <div className="flex-1">
            <h3 className="text-xl font-semibold mb-4">About Us</h3>
            <p className="text-sm text-gray-200 w-3/4 md:w-full ">
              We are passionate about bringing innovative events and projects to the tech community. Our mission is to inspire and connect professionals, enthusiasts, and students.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:w-1/2 md:flex-row">
          {/* Quick Links */}
          <div className="flex-1">
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul>
              <li><Link to="/" className="text-gray-200 hover:text-white">Home</Link></li>
              <li><Link to="/events" className="text-gray-200 hover:text-white">Events</Link></li>
              <li><Link to="/about" className="text-gray-200 hover:text-white">About</Link></li>
              <li><Link to="/contact" className="text-gray-200 hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Social Media Links */}
          <div className="flex-1">
            <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4 z-30">
              <a href="https://facebook.com/WomenTechmakersAlgiers" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white">
                 <FontAwesomeIcon size='2xl' icon={faSquareFacebook} />
              </a>
              <a href="https://linkedin.com/company/wtm-algiers" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white">
                 <FontAwesomeIcon icon={faLinkedin} size="2xl" />
              </a>
              <a href="https://instagram.com/wtm_algiers" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white">
                <FontAwesomeIcon icon={faInstagram} size="2xl" />
              </a>
            </div>
          </div>
        </div>
        </div>

        {/* Footer Bottom Section */}
        <div className="border-t border-gray-300 mt-8 pt-4 text-center">
          <p className="text-sm text-gray-200">
            &copy; {new Date().getFullYear()} Your Company. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
