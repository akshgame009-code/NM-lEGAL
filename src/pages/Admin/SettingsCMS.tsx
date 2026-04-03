import { useState, useEffect } from 'react';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { Save, Settings, Palette, Globe, Phone, Mail, MapPin } from 'lucide-react';

interface SiteSettings {
  whatsappNumber: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  heroHeadline: string;
  heroSubheadline: string;
  primaryColor: string;
  secondaryColor: string;
}

export default function SettingsCMS() {
  const [settings, setSettings] = useState<SiteSettings>({
    whatsappNumber: '+91 98765 43210',
    contactEmail: 'info@nmrentagreement.com',
    contactPhone: '+91 98765 43210',
    address: 'Shop No. 12, Mumbai Legal Plaza, Andheri West, Mumbai - 400053',
    heroHeadline: 'Fast & Legal Rent Agreement Services in Mumbai',
    heroSubheadline: 'Get your rent agreement ready in 24–48 hours with doorstep service',
    primaryColor: '#1e3a8a',
    secondaryColor: '#f59e0b',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'global'), (doc) => {
      if (doc.exists()) {
        setSettings(doc.data() as SiteSettings);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'settings', 'global'), settings);
      alert('Settings saved successfully!');
    } catch (err) {
      console.error('Error saving settings:', err);
      alert('Error saving settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-900"></div></div>;

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handleSave} className="space-y-8">
        {/* Contact Info */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-3 bg-blue-50 text-blue-900 rounded-xl">
              <Phone size={20} />
            </div>
            <h3 className="text-xl font-bold text-blue-950">Contact Information</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">WhatsApp Number</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                value={settings.whatsappNumber}
                onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Contact Email</label>
              <input
                type="email"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                value={settings.contactEmail}
                onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Office Address</label>
              <textarea
                rows={2}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              ></textarea>
            </div>
          </div>
        </div>

        {/* Content Settings */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-3 bg-amber-50 text-amber-700 rounded-xl">
              <Globe size={20} />
            </div>
            <h3 className="text-xl font-bold text-blue-950">Homepage Content</h3>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Hero Headline</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                value={settings.heroHeadline}
                onChange={(e) => setSettings({ ...settings, heroHeadline: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Hero Subheadline</label>
              <textarea
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                value={settings.heroSubheadline}
                onChange={(e) => setSettings({ ...settings, heroSubheadline: e.target.value })}
              ></textarea>
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-3 bg-purple-50 text-purple-700 rounded-xl">
              <Palette size={20} />
            </div>
            <h3 className="text-xl font-bold text-blue-950">Appearance</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Primary Color (Hex)</label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  className="flex-grow px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                  value={settings.primaryColor}
                  onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                />
                <div className="w-12 h-12 rounded-xl border border-gray-200" style={{ backgroundColor: settings.primaryColor }}></div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Secondary Color (Hex)</label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  className="flex-grow px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none"
                  value={settings.secondaryColor}
                  onChange={(e) => setSettings({ ...settings, secondaryColor: e.target.value })}
                />
                <div className="w-12 h-12 rounded-xl border border-gray-200" style={{ backgroundColor: settings.secondaryColor }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="bg-blue-900 text-white px-12 py-4 rounded-2xl font-bold text-lg hover:bg-blue-800 transition-all shadow-xl flex items-center disabled:opacity-50"
          >
            {saving ? (
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-2"></div>
            ) : (
              <Save size={20} className="mr-2" />
            )}
            Save All Settings
          </button>
        </div>
      </form>
    </div>
  );
}
