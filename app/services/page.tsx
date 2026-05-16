import { FaConciergeBell, FaSpa, FaUtensils, FaSwimmingPool, FaWifi, FaCar } from "react-icons/fa";

const ServicesPage = () => {
  const services = [
    {
      icon: <FaConciergeBell className="text-4xl text-orange-500" />,
      title: "24/7 Concierge",
      description: "Our dedicated concierge team is available around the clock to assist with any request."
    },
    {
      icon: <FaSpa className="text-4xl text-orange-500" />,
      title: "Luxury Spa",
      description: "Relax and rejuvenate in our world-class spa featuring traditional and modern treatments."
    },
    {
      icon: <FaUtensils className="text-4xl text-orange-500" />,
      title: "Fine Dining",
      description: "Experience exquisite culinary delights prepared by our award-winning international chefs."
    },
    {
      icon: <FaSwimmingPool className="text-4xl text-orange-500" />,
      title: "Infinity Pool",
      description: "Enjoy breathtaking views while swimming in our temperature-controlled infinity pool."
    },
    {
      icon: <FaWifi className="text-4xl text-orange-500" />,
      title: "High-Speed Wi-Fi",
      description: "Stay connected with complimentary high-speed internet access throughout the hotel."
    },
    {
      icon: <FaCar className="text-4xl text-orange-500" />,
      title: "Airport Transfer",
      description: "Luxury chauffeur service available for seamless transfers to and from the airport."
    }
  ];

  return (
    <div className="pt-32 pb-20 px-4 max-w-screen-xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h1>
        <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
        <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
          We offer a wide range of premium services to ensure your stay with us is 
          comfortable, luxurious, and memorable.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="mb-6">{service.icon}</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
            <p className="text-gray-600 leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;
