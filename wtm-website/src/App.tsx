import About from "./components/About";
import Home from "./components/Home";
import Contact from "./components/Contact";
import NavBar from "./components/NavBar";
import StatsSection from "./components/StatsSection";
import EventsCarousel from "./components/EventCarousel";
import EventDetails from './components/EventDetails'; 
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import PartnersCarousel from "./components/PartnersCarousel";
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="flex flex-col gap-12 md:gap-32">
        {/* NavBar will be present on all pages */}
        <NavBar />
        
        {/* Define your routes */}
        <Routes>
          {/* This is the main page with events carousel and other components */}
          <Route path="/" element={
            <>
              <Home />
              <About />
              <StatsSection />
              <EventsCarousel />
              <PartnersCarousel />
              <Contact />

            </>
          } />

          {/* This route only renders EventDetails on the event-specific page */}
          <Route path="/events/:id" element={<EventDetails />} />
        </Routes>
        <Footer/>
      </div>
    </Router>
  );
}

export default App;
