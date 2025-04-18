import React from 'react';
import Slider from 'react-slick';
import { Link } from 'react-router-dom';  // Assuming you're using react-router for navigation
import iwd from '../assets/iwd24.png';
import manageit from '../assets/manageit.png';
import pypong from '../assets/pypong.jpeg';

const NextArrow = (props: any) => {
    const { onClick } = props;
    return (
      <div
        onClick={onClick}
        className="absolute -right-6 top-1/2 transform -translate-y-1/2 z-50 bg-blue-500 text-white rounded-full p-2 text-xl cursor-pointer hover:bg-blue-600 transition"
      >
        →
      </div>
    );
  };
  
  const PrevArrow = (props: any) => {
    const { onClick } = props;
    return (
      <div
        onClick={onClick}
        className="absolute -left-6 top-1/2 transform -translate-y-1/2 z-50 bg-blue-500 text-white rounded-full p-2 text-xl cursor-pointer hover:bg-blue-600 transition"
      >
        ←
      </div>
    );
  };
  

const events = [
  {
    id: 1,
    name: 'Tech Talk on AI',
    date: 'March 25, 2025',
    description: 'A deep dive into AI advancements.',
    image: iwd,
    link: '/events/1', // Event details page
  },
  {
    id: 2,
    name: 'Hackathon 2024',
    date: 'April 10, 2025',
    description: 'A fun and challenging coding competition.',
    image: pypong,
    link: '/events/2', // Event details page
  },
  {
    id: 3,
    name: 'Women in Tech Meetup',
    date: 'May 5, 2025',
    description: 'Celebrating women leaders in tech.',
    image: manageit,
    link: '/events/3', // Event details page
  },
];

const EventsCarousel = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 2,
            },
          },
          {
            breakpoint: 1440,
            settings: {
              slidesToShow: 3,
            },
          },
        ],
      };
  return (
    <section className="py-16" id="events">
      <div className="max-w-6xl mx-auto px-4 relative">
  <h2 className="text-3xl font-bold text-center mb-12">
    Our <span className='text-blue-500'>Events</span> & <span className="text-[#42F5C3]">Projects</span>
  </h2>
  <Slider {...settings}>
    {events.map((event) => (
      <div key={event.id} className="px-2">
        <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
          <img
            src={event.image}
            alt={event.name}
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold">{event.name}</h3>
          <p className="text-gray-500">{event.date}</p>
          <p className="text-sm text-gray-700 mt-2">{event.description}</p>
          <Link to={`/events/${event.id}`} className="mt-4 inline-block text-blue-500 hover:underline">
            Read more
        </Link>

        </div>
      </div>
    ))}
  </Slider>
</div>

    </section>
  );
};

export default EventsCarousel;
