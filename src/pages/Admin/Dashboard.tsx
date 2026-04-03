import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Settings, 
  LogOut, 
  MessageSquare, 
  PlusCircle, 
  ChevronRight,
  Menu,
  X,
  Briefcase
} from 'lucide-react';
import { useState } from 'react';
import Leads from './Leads';
import BlogCMS from './BlogCMS';
import ServicesCMS from './ServicesCMS';
import TestimonialsCMS from './TestimonialsCMS';
import SettingsCMS from './SettingsCMS';
import { cn } from '../../lib/utils';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/admin/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const menuItems = [
    { name: 'Overview', icon: <LayoutDashboard size={20} />, path: '/admin/dashboard' },
    { name: 'Leads & Bookings', icon: <Users size={20} />, path: '/admin/dashboard/leads' },
    { name: 'Blog Posts', icon: <FileText size={20} />, path: '/admin/dashboard/blog' },
    { name: 'Services', icon: <Briefcase size={20} />, path: '/admin/dashboard/services' },
    { name: 'Testimonials', icon: <MessageSquare size={20} />, path: '/admin/dashboard/testimonials' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/admin/dashboard/settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside 
        className={cn(
          "bg-blue-950 text-white transition-all duration-300 fixed h-full z-50 lg:relative",
          isSidebarOpen ? "w-64" : "w-0 lg:w-20 overflow-hidden"
        )}
      >
        <div className="p-6 flex items-center justify-between">
          <div className={cn("flex items-center space-x-2", !isSidebarOpen && "lg:hidden")}>
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-blue-950 font-bold text-lg">NM</span>
            </div>
            <span className="font-bold text-lg whitespace-nowrap">Admin Panel</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-blue-300 hover:text-white lg:hidden"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="mt-6 px-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-xl transition-all group",
                location.pathname === item.path 
                  ? "bg-amber-500 text-blue-950 font-bold" 
                  : "text-blue-200 hover:bg-blue-900 hover:text-white"
              )}
            >
              <span className="shrink-0">{item.icon}</span>
              <span className={cn("whitespace-nowrap transition-opacity", !isSidebarOpen && "lg:opacity-0")}>
                {item.name}
              </span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-8 w-full px-4">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all w-full"
          >
            <LogOut size={20} />
            <span className={cn(!isSidebarOpen && "lg:hidden")}>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="flex items-center">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-gray-500 hover:text-blue-900 mr-4 hidden lg:block"
            >
              <Menu size={24} />
            </button>
            <h2 className="text-lg font-bold text-blue-950">
              {menuItems.find(item => item.path === location.pathname)?.name || 'Dashboard'}
            </h2>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-sm font-semibold text-blue-900 hover:underline">View Website</Link>
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-900 font-bold">
              A
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 overflow-y-auto">
          <Routes>
            <Route path="/" element={<DashboardOverview />} />
            <Route path="/leads" element={<Leads />} />
            <Route path="/blog" element={<BlogCMS />} />
            <Route path="/services" element={<ServicesCMS />} />
            <Route path="/testimonials" element={<TestimonialsCMS />} />
            <Route path="/settings" element={<SettingsCMS />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function DashboardOverview() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Leads', value: '42', icon: <Users className="text-blue-600" />, color: 'bg-blue-50' },
          { label: 'New Bookings', value: '12', icon: <PlusCircle className="text-green-600" />, color: 'bg-green-50' },
          { label: 'Blog Posts', value: '8', icon: <FileText className="text-amber-600" />, color: 'bg-amber-50' },
          { label: 'Testimonials', value: '15', icon: <MessageSquare className="text-purple-600" />, color: 'bg-purple-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className={cn("p-4 rounded-2xl", stat.color)}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-blue-950">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-blue-950">Recent Leads</h3>
            <Link to="/admin/dashboard/leads" className="text-sm text-blue-900 font-bold hover:underline">View All</Link>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-900 font-bold">
                    C
                  </div>
                  <div>
                    <p className="font-bold text-blue-950 text-sm">Customer Name</p>
                    <p className="text-xs text-gray-500">Rent Agreement • 2 hours ago</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-gray-400" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-blue-950">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/admin/dashboard/blog" className="p-6 rounded-2xl bg-blue-50 border border-blue-100 text-center hover:bg-blue-100 transition-colors group">
              <PlusCircle className="mx-auto mb-3 text-blue-900 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-bold text-blue-900">New Blog Post</p>
            </Link>
            <Link to="/admin/dashboard/services" className="p-6 rounded-2xl bg-amber-50 border border-amber-100 text-center hover:bg-amber-100 transition-colors group">
              <Briefcase className="mx-auto mb-3 text-amber-600 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-bold text-amber-600">Add Service</p>
            </Link>
            <Link to="/admin/dashboard/settings" className="p-6 rounded-2xl bg-gray-50 border border-gray-200 text-center hover:bg-gray-100 transition-colors group">
              <Settings className="mx-auto mb-3 text-gray-600 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-bold text-gray-600">Site Settings</p>
            </Link>
            <Link to="/admin/dashboard/leads" className="p-6 rounded-2xl bg-green-50 border border-green-100 text-center hover:bg-green-100 transition-colors group">
              <Users className="mx-auto mb-3 text-green-600 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-bold text-green-600">Manage Leads</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Briefcase as BriefcaseIcon } from 'lucide-react';
