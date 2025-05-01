import Slider from 'react-slick';
import datacampLogo from '../assets/datacamp.png';
import esiLogo from '../assets/esi.jpg';
import oredooLogo from '../assets/oredoo.png';
import wtmLogo from '../assets/wtm.png';

const partners = [
  { id: 1, logo: datacampLogo },
  { id: 2, logo: esiLogo },
  { id: 3, logo: oredooLogo },
  { id: 4, logo: wtmLogo },
];

const PartnersCarousel = () => {
  const settings = {
    infinite: true,
    speed: 3000,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    arrows: false,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 }},
      { breakpoint: 600, settings: { slidesToShow: 2 }},
      { breakpoint: 480, settings: { slidesToShow: 1 }},
    ]
  };

  return (
    <div className="partners-carousel-container">
      <Slider {...settings}>
        {partners.map(partner => (
          <div key={partner.id} className="partner-logo-wrapper">
            <img src={partner.logo} alt={`Partner ${partner.id}`} className="partner-logo" />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default PartnersCarousel;
