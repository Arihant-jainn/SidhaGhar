import { Truck, FileText, Wrench, Shield, CreditCard, Users } from 'lucide-react';

const services = [
  {
    icon: Truck,
    title: 'Packers & Movers',
    description: 'Professional moving services at affordable rates',
    color: 'bg-orange-50 text-orange-600'
  },
  {
    icon: FileText,
    title: 'Rental Agreement',
    description: 'Get your rental agreement done online',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    icon: Wrench,
    title: 'Home Services',
    description: 'Painting, cleaning, repairs & more',
    color: 'bg-green-50 text-green-600'
  },
  {
    icon: Shield,
    title: 'Home Loans',
    description: 'Best home loan rates from top banks',
    color: 'bg-red-50 text-red-600'
  },
  {
    icon: CreditCard,
    title: 'Pay Rent',
    description: 'Pay your rent online and earn rewards',
    color: 'bg-purple-50 text-purple-600'
  },
  {
    icon: Users,
    title: 'Legal Assistance',
    description: 'Expert legal advice for property matters',
    color: 'bg-teal-50 text-teal-600'
  }
];

export default function Services() {
  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need for your property journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
            >
              <div className={`${service.color} w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600">
                {service.description}
              </p>
              <button className="mt-4 text-blue-600 font-medium hover:text-blue-700 transition-colors">
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
