import { Phone, Mail, MapPin, MessageSquare, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-blue-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Have questions? Our legal experts are ready to assist you with your rent agreement needs.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                <h3 className="text-2xl font-bold text-blue-950 mb-8">Get in Touch</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 text-blue-900 p-3 rounded-xl">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-950">Phone</h4>
                      <p className="text-gray-600">+91 98765 43210</p>
                      <p className="text-gray-600">+91 22 2345 6789</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-amber-100 text-amber-700 p-3 rounded-xl">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-950">Email</h4>
                      <p className="text-gray-600">info@nmrentagreement.com</p>
                      <p className="text-gray-600">support@nmrentagreement.com</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 text-blue-900 p-3 rounded-xl">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-950">Office Address</h4>
                      <p className="text-gray-600">Shop No. 12, Mumbai Legal Plaza, Andheri West, Mumbai - 400053</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 text-green-700 p-3 rounded-xl">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-950">Business Hours</h4>
                      <p className="text-gray-600">Mon - Sat: 10:00 AM - 7:00 PM</p>
                      <p className="text-gray-600">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-900 p-8 rounded-3xl text-white shadow-xl">
                <h4 className="text-xl font-bold mb-4">WhatsApp Support</h4>
                <p className="text-blue-200 mb-6">Chat with our legal experts instantly for quick queries.</p>
                <a 
                  href="https://wa.me/919876543210" 
                  className="inline-flex items-center bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-600 transition-all"
                >
                  <MessageSquare className="mr-2" /> Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-gray-100">
                <h3 className="text-3xl font-bold text-blue-950 mb-8">Send Us a Message</h3>
                <form className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none" placeholder="Your email" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none" placeholder="Your phone" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none">
                      <option>General Inquiry</option>
                      <option>Rent Agreement Registration</option>
                      <option>Police Verification</option>
                      <option>Partnership</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-gray-700 mb-2">Your Message</label>
                    <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none" placeholder="How can we help you?"></textarea>
                  </div>
                  <div className="md:col-span-2">
                    <button className="w-full bg-blue-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-800 transition-all shadow-xl">
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-200 h-[400px] rounded-[3rem] overflow-hidden shadow-xl relative">
            <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-bold">
              [Google Maps Integration Placeholder]
            </div>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.752148512613!2d72.8333!3d19.1136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c992f9e5f3f3%3A0x9f3d3d3d3d3d3d3d!2sAndheri%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="Office Location"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
