import { Phone, MessageSquare } from 'lucide-react';

export default function StickyCTA() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3 md:hidden">
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-transform hover:scale-110 flex items-center justify-center"
      >
        <MessageSquare size={24} />
      </a>
      <a
        href="tel:+919876543210"
        className="bg-blue-900 text-white p-4 rounded-full shadow-2xl hover:bg-blue-800 transition-transform hover:scale-110 flex items-center justify-center"
      >
        <Phone size={24} />
      </a>
    </div>
  );
}
