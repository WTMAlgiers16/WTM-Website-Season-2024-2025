import { FaInstagram, FaDiscord, FaLinkedin } from 'react-icons/fa';

const stats = [
  {
    platform: 'Instagram',
    icon: <FaInstagram className="text-pink-500 text-[100px]" />,
    count: '2.5K',
    description: 'Followers',
    link: 'https://www.instagram.com/wtm_algiers/?hl=fr',
  },
  {
    platform: 'Discord',
    icon: <FaDiscord className="text-indigo-500 text-[100px]" />,
    count: '1.2K',
    description: 'Members',
    link: 'https://discord.gg/wtm-esi',
  },
  {
    platform: 'LinkedIn',
    icon: <FaLinkedin className="text-blue-600 text-[100px]" />,
    count: '800+',
    description: 'Connections',
    link: 'https://www.linkedin.com/company/wtm-algiers/posts/?feedView=all',
  },
];

export default function StatsSection() {
  return (
    <section className="py-16 bg-gray-100" id="statistics">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Community <span className="text-[#42F5C3]">Reach</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition flex flex-col items-center"
            >
              <div className="mb-6">{stat.icon}</div>
              <h3 className="text-xl font-semibold">{stat.platform}</h3>
              <p className="text-3xl font-bold mt-2">{stat.count}</p>
              <p className="text-gray-500">{stat.description}</p>
              <a
                href={stat.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-blue-500 hover:underline"
              >
                Visit
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
