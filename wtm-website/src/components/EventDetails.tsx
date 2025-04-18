import React from 'react';
import { useParams } from 'react-router-dom';
import iwd from '../assets/iwd24.png';
import manageit from '../assets/manageit.png';
import pypong from '../assets/pypong.jpeg';
import CountUp from 'react-countup';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.css';

const eventData = [
  {
    id: 1,
    name: 'Tech Talk on AI',
    date: 'March 25, 2025',
    description: 'A deep dive into AI advancements...',
    image: iwd,
    content: `Join us for an immersive and engaging tech talk...`,
    participants: 180,
    partners: [
      'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
      'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg'
    ],
    editions: 2,
  },
  {
    id: 2,
    name: 'Hackathon 2024',
    date: 'April 10, 2025',
    description: 'A fun and challenging coding competition...',
    image: pypong,
    content: `Get ready for an exhilarating Hackathon!...`,
    participants: 300,
    partners: [
      'https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg',
      'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg'
    ],
    editions: 4,
  },
  {
    id: 3,
    name: 'Women in Tech Meetup',
    date: 'May 5, 2025',
    description: 'Celebrating women leaders in tech...',
    image: manageit,
    content: `This event is dedicated to celebrating the achievements of women...`,
    participants: 220,
    partners: [
      'https://womenwhocode.com/wp-content/uploads/25_WomenWhoCode_logo_teal_sq.svg',
      'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg'
    ],
    editions: 3,
  },
];

const EventDetails = () => {
  const { id } = useParams();
  const event = eventData.find((e) => e.id.toString() === id);

  if (!event) {
    return <p className="text-center mt-24 text-red-600 text-xl">Event not found</p>;
  }

  return (
    <section className="py-16 px-4 bg-gray-50 mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start gap-12">
          {/* Left: Description */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-blue-600 mb-2">{event.name}</h1>
            <p className="text-gray-500 text-lg mb-6">{event.date}</p>
            <p className="text-gray-700 text-base mb-6">{event.description}</p>

            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-semibold mb-3 text-gray-800">Event Details</h2>
              <p className="text-gray-700 leading-relaxed">{event.content}</p>
            </div>

            {/* Horizontal Stats Section */}
            <div className="mt-10 bg-white p-6 rounded-lg shadow flex flex-col md:flex-row items-center justify-between gap-10">
              {/* Participants */}
              <div className="text-center">
                <h4 className="text-lg text-gray-500">Participants</h4>
                <CountUp end={event.participants} duration={2} className="text-4xl font-bold text-blue-600" />
              </div>

              {/* Editions */}
              <div className="text-center">
                <h4 className="text-lg text-gray-500">Editions</h4>
                <span className="text-4xl font-bold text-blue-600">{event.editions}</span>
              </div>

              {/* Partners (Swiper Logos) */}
              <div className="text-center w-full md:w-auto">
                <h4 className="text-lg text-gray-500 mb-2">Partners</h4>
                <Swiper
                  spaceBetween={20}
                  slidesPerView={2}
                  autoplay={{ delay: 2000 }}
                  loop={true}
                  className="w-full max-w-xs"
                >
                  {event.partners.map((logo, index) => (
                    <SwiperSlide key={index}>
                      <img
                        src={logo}
                        alt={`partner-${index}`}
                        className="h-12 w-auto object-contain mx-auto"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>

          {/* Right: Image */}
          <div className="flex-1 max-w-md">
            <img
              src={event.image}
              alt={event.name}
              className="w-full object-contain rounded-lg shadow-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventDetails;
