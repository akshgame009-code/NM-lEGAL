import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Users, 
  ArrowRight, 
  Star, 
  MessageSquare, 
  Phone, 
  FileText, 
  MapPin, 
  ChevronDown 
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

const services = [
  {
    title: 'Rent Agreement Registration',
    description: 'Complete legal registration of your rent agreement with government authorities.',
    icon: <FileText className="text-amber-600" size={32} />,
  },
  {
    title: 'Online Rent Agreement',
    description: 'Quick and easy online process for rent agreements without leaving your home.',
    icon: <MessageSquare className="text-amber-600" size={32} />,
  },
  {
    title: 'Leave & License Agreement',
    description: 'Drafting and registration of leave and license agreements for residential and commercial properties.',
    icon: <ShieldCheck className="text-amber-600" size={32} />,
  },
  {
    title: 'Police Verification Assistance',
    description: 'Hassle-free police verification process for tenants and landlords.',
    icon: <Users className="text-amber-600" size={32} />,
  },
];

const steps = [
  {
    title: 'Submit Details',
    description: 'Fill out our simple online form with property and party details.',
    step: '01',
  },
  {
    title: 'Document Preparation',
    description: 'Our legal experts draft your agreement as per current laws.',
    step: '02',
  },
  {
    title: 'Biometric / Verification',
    description: 'We visit your doorstep for biometric verification and signing.',
    step: '03',
  },
  {
    title: 'Agreement Delivered',
    description: 'Get your registered agreement delivered to your doorstep or email.',
    step: '04',
  },
];

const testimonials = [
  {
    name: 'Rahul Sharma',
    location: 'Andheri West',
    rating: 5,
    text: 'Extremely fast and professional service. They handled everything from drafting to biometric verification at my home. Highly recommended!',
  },
  {
    name: 'Priya Mehta',
    location: 'Bandra',
    rating: 5,
    text: 'Saved me so much time. The team is very knowledgeable about Mumbai rent laws. The process was smooth and transparent.',
  },
  {
    name: 'Amit Patel',
    location: 'Borivali',
    rating: 4,
    text: 'Good service and affordable pricing. The doorstep biometric verification is a game changer for busy professionals.',
  },
];

const faqs = [
  {
    question: 'How long does the registration process take?',
    answer: 'Typically, it takes 24–48 hours for the entire process once all details are submitted and biometric verification is completed.',
  },
  {
    question: 'Is doorstep service available across Mumbai?',
    answer: 'Yes, we provide doorstep biometric verification services across all areas of Mumbai, including suburbs.',
  },
  {
    question: 'What documents are required for a rent agreement?',
    answer: 'You will need Aadhaar cards and PAN cards of the landlord, tenant, and two witnesses, along with property ownership proof.',
  },
  {
    question: 'Is police verification mandatory?',
    answer: 'Yes, police verification of tenants is mandatory in Mumbai as per local regulations. We assist with this process as well.',
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center space-x-2 bg-blue-800/50 backdrop-blur-sm border border-blue-700 px-4 py-2 rounded-full text-amber-400 text-sm font-semibold mb-6">
                <Star size={16} fill="currentColor" />
                <span>Trusted by 1000+ Clients in Mumbai</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Fast & Legal <span className="text-amber-500">Rent Agreement</span> Services in Mumbai
              </h1>
              <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-xl">
                Get your rent agreement ready in 24–48 hours with doorstep biometric service. 
                Legal, secure, and completely hassle-free.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/booking"
                  className="bg-amber-500 text-blue-950 px-8 py-4 rounded-full text-lg font-bold hover:bg-amber-400 transition-all shadow-xl flex items-center justify-center group"
                >
                  Book Now
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="https://wa.me/919876543210"
                  className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all flex items-center justify-center"
                >
                  <MessageSquare className="mr-2" />
                  WhatsApp Us
                </a>
              </div>
              <div className="mt-12 flex items-center space-x-8">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-amber-500">4.8/5</span>
                  <span className="text-sm text-blue-200">Customer Rating</span>
                </div>
                <div className="h-8 w-px bg-blue-700"></div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-amber-500">150+</span>
                  <span className="text-sm text-blue-200">Verified Reviews</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="bg-white p-8 rounded-3xl shadow-2xl text-blue-950 relative z-10">
                <h3 className="text-2xl font-bold mb-6">Get a Free Consultation</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none" placeholder="Enter your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none" placeholder="Enter phone number" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Service Type</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none">
                      <option>Rent Agreement Registration</option>
                      <option>Online Rent Agreement</option>
                      <option>Police Verification</option>
                    </select>
                  </div>
                  <button className="w-full bg-blue-900 text-white py-4 rounded-xl font-bold hover:bg-blue-800 transition-colors shadow-lg">
                    Request Callback
                  </button>
                </form>
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-amber-500 rounded-full flex items-center justify-center text-blue-950 font-bold text-center leading-tight shadow-xl z-20 transform rotate-12">
                Doorstep<br />Service
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center space-x-2">
              <ShieldCheck size={24} className="text-blue-900" />
              <span className="font-bold text-lg">Verified Service</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 size={24} className="text-blue-900" />
              <span className="font-bold text-lg">Legal Compliance</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users size={24} className="text-blue-900" />
              <span className="font-bold text-lg">1000+ Clients</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin size={24} className="text-blue-900" />
              <span className="font-bold text-lg">Mumbai Wide</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-3">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-blue-950 mb-6">Comprehensive Legal Documentation Services</h3>
            <p className="text-gray-600 text-lg">
              We handle everything from drafting to registration, ensuring your agreements are legally sound and compliant.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl hover:shadow-2xl transition-all"
              >
                <div className="mb-6 bg-amber-50 w-16 h-16 rounded-2xl flex items-center justify-center">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-blue-950 mb-4">{service.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{service.description}</p>
                <Link to="/services" className="text-blue-900 font-bold text-sm flex items-center hover:text-amber-600 transition-colors">
                  Learn More <ArrowRight size={16} className="ml-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-blue-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-bold text-amber-500 uppercase tracking-widest mb-3">How It Works</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Simple 4-Step Process</h3>
            <p className="text-blue-200 text-lg">
              We've simplified the legal process so you can get your agreement done without any stress.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
            {/* Connector Line */}
            <div className="hidden lg:block absolute top-1/4 left-0 w-full h-0.5 bg-blue-800 z-0"></div>
            {steps.map((step, index) => (
              <div key={index} className="relative z-10 text-center">
                <div className="w-16 h-16 bg-amber-500 text-blue-950 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-8 shadow-xl border-4 border-blue-950">
                  {step.step}
                </div>
                <h4 className="text-xl font-bold mb-4">{step.title}</h4>
                <p className="text-blue-200 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                alt="Legal Service" 
                className="rounded-3xl shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-amber-100 rounded-full -z-0"></div>
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-50 rounded-3xl -z-0"></div>
            </div>
            <div>
              <h2 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-3">Why Choose Us</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-blue-950 mb-8">Professional Legal Services at Your Doorstep</h3>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-900 text-white p-3 rounded-xl">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-blue-950 mb-2">Save Time</h4>
                    <p className="text-gray-600">No more multiple visits to government offices. We handle everything for you.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-900 text-white p-3 rounded-xl">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-blue-950 mb-2">Doorstep Service</h4>
                    <p className="text-gray-600">Our representative visits your location for biometric verification at your convenience.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-900 text-white p-3 rounded-xl">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-blue-950 mb-2">Legal Accuracy</h4>
                    <p className="text-gray-600">All agreements are drafted by legal experts to ensure 100% compliance with laws.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-900 text-white p-3 rounded-xl">
                    <Star size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-blue-950 mb-2">Affordable Pricing</h4>
                    <p className="text-gray-600">Transparent pricing with no hidden charges. Premium service at competitive rates.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-3">Testimonials</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-blue-950 mb-6">What Our Clients Say</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
                <div className="flex text-amber-500 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-6">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-900 font-bold mr-4">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-950">{testimonial.name}</h4>
                    <p className="text-xs text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-3">FAQ</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-blue-950 mb-6">Common Questions</h3>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold text-blue-950">{faq.question}</span>
                  <ChevronDown className={cn('transition-transform duration-300', openFaq === index ? 'rotate-180' : '')} />
                </button>
                <div className={cn('px-6 overflow-hidden transition-all duration-300', openFaq === index ? 'max-h-48 py-5 border-t border-gray-100' : 'max-h-0')}>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strong CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Get Your Rent Agreement Done Today</h2>
              <p className="text-blue-100 text-lg mb-12">
                Don't wait for days. Experience the fastest legal documentation service in Mumbai. 
                Book your appointment now or talk to our experts.
              </p>
              <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Link
                  to="/booking"
                  className="bg-amber-500 text-blue-950 px-10 py-5 rounded-full text-xl font-bold hover:bg-amber-400 transition-all shadow-xl"
                >
                  Book Appointment
                </Link>
                <a
                  href="tel:+919876543210"
                  className="bg-white text-blue-900 px-10 py-5 rounded-full text-xl font-bold hover:bg-gray-100 transition-all shadow-xl flex items-center justify-center"
                >
                  <Phone className="mr-2" />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
