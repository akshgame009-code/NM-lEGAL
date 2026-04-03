import { useState, useEffect } from 'react';
import { collection, query, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase';
import { Plus, Trash2, Edit2, X, Save, MessageSquare, Star } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  location: string;
}

export default function TestimonialsCMS() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState<Partial<Testimonial> | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'testimonials'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Testimonial[];
      setTestimonials(data);
    });
    return unsubscribe;
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentTestimonial?.name || !currentTestimonial?.text) return;

    try {
      if (currentTestimonial.id) {
        await updateDoc(doc(db, 'testimonials', currentTestimonial.id), currentTestimonial);
      } else {
        await addDoc(collection(db, 'testimonials'), currentTestimonial);
      }
      setIsEditing(false);
      setCurrentTestimonial(null);
    } catch (err) {
      console.error('Error saving testimonial:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this testimonial?')) {
      try {
        await deleteDoc(doc(db, 'testimonials', id));
      } catch (err) {
        console.error('Error deleting testimonial:', err);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button 
          onClick={() => {
            setCurrentTestimonial({ name: '', text: '', rating: 5, location: '' });
            setIsEditing(true);
          }}
          className="flex items-center justify-center space-x-2 bg-blue-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg"
        >
          <Plus size={18} />
          <span>Add Testimonial</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div key={t.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex text-amber-500">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => {
                    setCurrentTestimonial(t);
                    setIsEditing(true);
                  }}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit2 size={16} />
                </button>
                <button 
                  onClick={() => handleDelete(t.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-600 italic mb-6 line-clamp-4 flex-grow">"{t.text}"</p>
            <div>
              <p className="font-bold text-blue-950">{t.name}</p>
              <p className="text-xs text-gray-400">{t.location}</p>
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
              {currentTestimonial?.id ? 'Edit Testimonial' : 'Add Testimonial'}
            </h2>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Customer Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                    value={currentTestimonial?.name}
                    onChange={(e) => setCurrentTestimonial({ ...currentTestimonial, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                    value={currentTestimonial?.location}
                    onChange={(e) => setCurrentTestimonial({ ...currentTestimonial, location: e.target.value })}
                    placeholder="e.g. Andheri, Mumbai"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Rating (1-5)</label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                  value={currentTestimonial?.rating}
                  onChange={(e) => setCurrentTestimonial({ ...currentTestimonial, rating: parseInt(e.target.value) })}
                >
                  {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} Stars</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Testimonial Text</label>
                <textarea
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                  value={currentTestimonial?.text}
                  onChange={(e) => setCurrentTestimonial({ ...currentTestimonial, text: e.target.value })}
                ></textarea>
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
                  <Save size={18} className="mr-2" /> Save Testimonial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
