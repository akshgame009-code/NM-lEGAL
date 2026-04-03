import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-blue-950 font-bold text-xl">NM</span>
              </div>
              <span className="font-bold text-xl">NM Rent Agreement</span>
            </Link>
            <p className="text-blue-100 text-sm leading-relaxed">
              Providing fast, legal, and hassle-free rent agreement registration services across Mumbai. 
              Your trusted partner for legal documentation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-amber-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-amber-500">Quick Links</h3>
            <ul className="space-y-4 text-sm text-blue-100">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Legal Blog</Link></li>
              <li><Link to="/booking" className="hover:text-white transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-amber-500">Our Services</h3>
            <ul className="space-y-4 text-sm text-blue-100">
              <li><Link to="/services" className="hover:text-white transition-colors">Rent Agreement Registration</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Online Rent Agreement</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Leave & License Agreement</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Police Verification</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Notary Services</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-amber-500">Contact Us</h3>
            <ul className="space-y-4 text-sm text-blue-100">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-amber-500 shrink-0 mt-1" />
                <span>Shop No. 12, Mumbai Legal Plaza, Andheri West, Mumbai - 400053</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-amber-500 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-amber-500 shrink-0" />
                <span>info@nmrentagreement.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-blue-300 space-y-4 md:space-y-0">
          <p>© 2026 NM Rent Agreement – Legal Service. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
