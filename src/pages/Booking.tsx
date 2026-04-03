import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { CheckCircle2, Calendar, Phone, User, Home as HomeIcon, Clock } from 'lucide-react';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().regex(/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number'),
  propertyType: z.enum(['Residential', 'Commercial', 'Other']),
  serviceId: z.string().min(1, 'Please select a service'),
  preferredDate: z.string().min(1, 'Please select a preferred date'),
  preferredTime: z.string().min(1, 'Please select a preferred time'),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export default function Booking() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      propertyType: 'Residential',
    },
  });

  const onSubmit = async (data: BookingFormValues) => {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        ...data,
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      setIsSubmitted(true);
      reset();
    } catch (error) {
      console.error('Error submitting booking:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white p-12 rounded-[3rem] shadow-2xl text-center">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-bold text-blue-950 mb-4">Booking Successful!</h2>
          <p className="text-gray-600 mb-10">
            Thank you for choosing NM Rent Agreement. Our representative will call you shortly to confirm your appointment.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="w-full bg-blue-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-800 transition-all shadow-lg"
          >
            Book Another Appointment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Info Side */}
          <div>
            <h1 className="text-4xl font-bold text-blue-950 mb-6">Book Your Appointment</h1>
            <p className="text-xl text-gray-600 mb-12">
              Fill out the form to schedule your doorstep biometric verification or to request a legal consultation.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-amber-100 text-amber-700 p-3 rounded-xl">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-blue-950 mb-1">Quick Turnaround</h4>
                  <p className="text-gray-500">We process most agreements within 24–48 hours.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-blue-950 mb-1">Doorstep Service</h4>
                  <p className="text-gray-500">Our team visits your location for biometric verification.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 text-green-700 p-3 rounded-xl">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-blue-950 mb-1">Expert Support</h4>
                  <p className="text-gray-500">Dedicated legal experts to guide you through the process.</p>
                </div>
              </div>
            </div>

            <div className="mt-16 p-8 bg-blue-950 rounded-3xl text-white">
              <h4 className="text-xl font-bold mb-4">Need Help?</h4>
              <p className="text-blue-200 mb-6 font-medium">Call us directly for immediate assistance:</p>
              <a href="tel:+919876543210" className="text-2xl font-bold text-amber-500 hover:text-amber-400 transition-colors">
                +91 98765 43210
              </a>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-gray-100">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                    <User size={16} className="mr-2 text-blue-900" /> Full Name
                  </label>
                  <input
                    {...register('name')}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-blue-900 outline-none transition-all`}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-500 font-medium">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                    <Phone size={16} className="mr-2 text-blue-900" /> Phone Number
                  </label>
                  <input
                    {...register('phone')}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-blue-900 outline-none transition-all`}
                    placeholder="9876543210"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-500 font-medium">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                    <HomeIcon size={16} className="mr-2 text-blue-900" /> Property Type
                  </label>
                  <select
                    {...register('propertyType')}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-900 outline-none transition-all"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                    <CheckCircle2 size={16} className="mr-2 text-blue-900" /> Service Required
                  </label>
                  <select
                    {...register('serviceId')}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.serviceId ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-blue-900 outline-none transition-all`}
                  >
                    <option value="">Select a service</option>
                    <option value="rent-registration">Rent Agreement Registration</option>
                    <option value="online-agreement">Online Rent Agreement</option>
                    <option value="leave-license">Leave & License Agreement</option>
                    <option value="police-verification">Police Verification</option>
                  </select>
                  {errors.serviceId && <p className="mt-1 text-xs text-red-500 font-medium">{errors.serviceId.message}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                    <Calendar size={16} className="mr-2 text-blue-900" /> Preferred Date
                  </label>
                  <input
                    type="date"
                    {...register('preferredDate')}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.preferredDate ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-blue-900 outline-none transition-all`}
                  />
                  {errors.preferredDate && <p className="mt-1 text-xs text-red-500 font-medium">{errors.preferredDate.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                    <Clock size={16} className="mr-2 text-blue-900" /> Preferred Time
                  </label>
                  <select
                    {...register('preferredTime')}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.preferredTime ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-blue-900 outline-none transition-all`}
                  >
                    <option value="">Select time slot</option>
                    <option value="Morning (10 AM - 1 PM)">Morning (10 AM - 1 PM)</option>
                    <option value="Afternoon (1 PM - 4 PM)">Afternoon (1 PM - 4 PM)</option>
                    <option value="Evening (4 PM - 7 PM)">Evening (4 PM - 7 PM)</option>
                  </select>
                  {errors.preferredTime && <p className="mt-1 text-xs text-red-500 font-medium">{errors.preferredTime.message}</p>}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-blue-800 transition-all shadow-xl flex items-center justify-center disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                ) : (
                  'Confirm Booking'
                )}
              </button>
              <p className="text-center text-xs text-gray-400 mt-4">
                By clicking "Confirm Booking", you agree to our Terms & Conditions and Privacy Policy.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
