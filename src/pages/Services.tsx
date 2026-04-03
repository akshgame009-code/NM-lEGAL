import { motion } from 'motion/react';
import { FileText, MessageSquare, ShieldCheck, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Rent Agreement Registration',
    description: 'We provide complete assistance for the registration of rent agreements with the Department of Registration and Stamps, Government of Maharashtra. Our service includes drafting, biometric verification at your doorstep, and delivery of the registered document.',
    benefits: ['Government Registered', 'Legal Validity', 'Doorstep Biometric', 'Quick Turnaround'],
    icon: <FileText size={40} />,
    color: 'bg-blue-900',
  },
  {
    title: 'Online Rent Agreement',
    description: 'For those who prefer a completely digital experience, we offer online rent agreement services. Submit your details through our secure portal, and we handle the rest, including coordinating the digital signatures and registration.',
    benefits: ['100% Online', 'No Physical Visit', 'Secure Process', 'Digital Copy Provided'],
    icon: <MessageSquare size={40} />,
    color: 'bg-amber-600',
  },
  {
    title: 'Leave & License Agreement',
    description: 'Specialized drafting and registration services for Leave & License agreements, suitable for both residential and commercial properties in Mumbai. We ensure all clauses are as per the latest legal standards.',
    benefits: ['Custom Clauses', 'Commercial & Residential', 'Legal Expert Review', 'Stamp Duty Calculation'],
    icon: <ShieldCheck size={40} />,
    color: 'bg-blue-800',
  },
  {
    title: 'Police Verification Assistance',
    description: 'Tenant police verification is a mandatory requirement in Mumbai. We help landlords and tenants complete this process smoothly by handling the documentation and submission to the respective police stations.',
    benefits: ['Mandatory Compliance', 'Hassle-free Submission', 'Verified Documentation', 'Peace of Mind'],
    icon: <Users size={40} />,
    color: 'bg-blue-950',
  },
];

export default function Services() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-blue-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Legal Services</h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Professional, fast, and secure documentation services tailored for Mumbai's property market.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div key={index} className={`flex flex-col lg:flex-row items-center gap-16 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2">
                  <div className={`${service.color} text-white p-6 rounded-3xl inline-block mb-8 shadow-xl`}>
                    {service.icon}
                  </div>
                  <h2 className="text-3xl font-bold text-blue-950 mb-6">{service.title}</h2>
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {service.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <CheckCircle2 className="text-amber-600" size={20} />
                        <span className="text-gray-700 font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/booking"
                    className="inline-flex items-center bg-blue-900 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-800 transition-all shadow-lg group"
                  >
                    Book This Service
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
                <div className="lg:w-1/2">
                  <img 
                    src={`https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80`} 
                    alt={service.title} 
                    className="rounded-[3rem] shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-blue-950 mb-6">Not sure which service you need?</h2>
          <p className="text-gray-600 text-lg mb-10">
            Our legal experts are here to guide you through the process and help you choose the right agreement for your needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/contact" className="bg-blue-900 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-800 transition-all">
              Contact an Expert
            </Link>
            <a href="tel:+919876543210" className="bg-white border-2 border-blue-900 text-blue-900 px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-all">
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
