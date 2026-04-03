import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase';
import { Plus, Trash2, Edit2, X, Save, Briefcase, Search } from 'lucide-react';

interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  icon: string;
  order: number;
}

export default function ServicesCMS() {
  const [services, setServices] = useState<Service[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentService, setCurrentService] = useState<Partial<Service> | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'services'), orderBy('order', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Service[];
      setServices(data);
    });
    return unsubscribe;
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentService?.title || !currentService?.description) return;

    try {
      if (currentService.id) {
        await updateDoc(doc(db, 'services', currentService.id), currentService);
      } else {
        await addDoc(collection(db, 'services'), {
          ...currentService,
          order: services.length + 1
        });
      }
      setIsEditing(false);
      setCurrentService(null);
    } catch (err) {
      console.error('Error saving service:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await deleteDoc(doc(db, 'services', id));
      } catch (err) {
        console.error('Error deleting service:', err);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button 
          onClick={() => {
            setCurrentService({ title: '', description: '', price: '', icon: 'FileText' });
            setIsEditing(true);
          }}
          className="flex items-center justify-center space-x-2 bg-blue-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg"
        >
          <Plus size={18} />
          <span>Add Service</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div key={service.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col">
            <div className="mb-4 flex items-center justify-between">
              <div className="w-12 h-12 bg-blue-50 text-blue-900 rounded-xl flex items-center justify-center">
                <Briefcase size={24} />
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => {
                    setCurrentService(service);
                    setIsEditing(true);
                  }}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit2 size={16} />
                </button>
                <button 
                  onClick={() => handleDelete(service.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <h3 className="text-lg font-bold text-blue-950 mb-2">{service.title}</h3>
            <p className="text-sm text-gray-500 mb-6 line-clamp-3 flex-grow">{service.description}</p>
            <div className="text-sm font-bold text-amber-600">
              {service.price || 'Contact for Price'}
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-blue-950/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl p-8 md:p-12 relative">
            <button 
              onClick={() => setIsEditing(false)}
              className="absolute top-8 right-8 text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>
            <h2 className="text-3xl font-bold text-blue-950 mb-8">
              {currentService?.id ? 'Edit Service' : 'Add New Service'}
            </h2>
            <form onSubmit={handleSave} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Service Title</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                  value={currentService?.title}
                  onChange={(e) => setCurrentService({ ...currentService, title: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                  value={currentService?.description}
                  onChange={(e) => setCurrentService({ ...currentService, description: e.target.value })}
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Price / Starting From</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                  value={currentService?.price}
                  onChange={(e) => setCurrentService({ ...currentService, price: e.target.value })}
                  placeholder="e.g. ₹999 or Contact for Price"
                />
              </div>
              <div className="flex justify-end space-x-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-8 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-blue-900 text-white px-10 py-3 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg flex items-center"
                >
                  <Save size={18} className="mr-2" /> Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
