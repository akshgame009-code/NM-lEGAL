import { motion } from 'motion/react';
import { ShieldCheck, Users, Target, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-blue-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About NM Rent Agreement</h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Your trusted partner for legal documentation and rent agreement registration in Mumbai since 2015.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-3">Our Story</h2>
              <h3 className="text-3xl font-bold text-blue-950 mb-6">Simplifying Legal Documentation for Everyone</h3>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                NM Rent Agreement was founded with a simple mission: to make the complex and time-consuming process of rent agreement registration as easy as possible for the people of Mumbai. 
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                We understood the challenges faced by landlords and tenants—the long queues at government offices, the confusing legal jargon, and the difficulty of coordinating biometric verification. We decided to change that by bringing the service directly to your doorstep.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="flex flex-col">
                  <span className="text-4xl font-bold text-blue-900 mb-2">10+</span>
                  <span className="text-sm text-gray-500 font-medium uppercase tracking-wider">Years Experience</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-4xl font-bold text-blue-900 mb-2">5000+</span>
                  <span className="text-sm text-gray-500 font-medium uppercase tracking-wider">Agreements Done</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                alt="Our Team" 
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-amber-500 p-8 rounded-2xl shadow-xl text-blue-950">
                <p className="font-bold text-xl">Trusted by 1000+<br />Property Owners</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-3">Our Values</h2>
            <h3 className="text-3xl font-bold text-blue-950 mb-6">What Drives Us Forward</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Trust', icon: <ShieldCheck size={32} />, desc: 'We build long-term relationships based on transparency and integrity.' },
              { title: 'Efficiency', icon: <Target size={32} />, desc: 'We value your time and strive for the fastest possible turnaround.' },
              { title: 'Expertise', icon: <Award size={32} />, desc: 'Our team of legal experts ensures every document is 100% compliant.' },
              { title: 'Customer First', icon: <Users size={32} />, desc: 'Your convenience is our priority, from doorstep service to online support.' },
            ].map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 text-center">
                <div className="mb-6 bg-blue-50 text-blue-900 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-blue-950 mb-4">{value.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
