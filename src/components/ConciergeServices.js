import React, { useState } from 'react';

const ConciergeServices = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const services = [
    {
      id: 1,
      icon: '🏠',
      name: 'Property Inspection',
      description: 'Comprehensive property evaluation and condition assessment',
      price: 'From $299',
      duration: '2-4 hours',
      features: ['Detailed inspection report', 'Photo documentation', 'Market value estimate', 'Repair recommendations']
    },
    {
      id: 2,
      icon: '💎',
      name: 'Asset Appraisal',
      description: 'Professional valuation for art, jewelry, and collectibles',
      price: 'From $199',
      duration: '1-2 hours',
      features: ['Certified appraisal certificate', 'Market analysis', 'Authentication verification', 'Insurance documentation']
    },
    {
      id: 3,
      icon: '⚖️',
      name: 'Legal Support',
      description: 'Expert legal guidance for auction transactions',
      price: 'From $150/hr',
      duration: 'As needed',
      features: ['Contract review', 'Title verification', 'Dispute resolution', 'Compliance guidance']
    },
    {
      id: 4,
      icon: '🚚',
      name: 'Logistics & Shipping',
      description: 'White-glove handling and secure transportation',
      price: 'Quote based',
      duration: '1-7 days',
      features: ['Insurance coverage', 'Climate-controlled transport', 'Professional packing', 'Real-time tracking']
    }
  ];

  const experts = [
    {
      id: 1,
      initials: 'JD',
      name: 'James Davidson',
      specialty: 'Certified Real Estate Appraiser',
      experience: '15 years experience',
      rating: 4.9,
      reviews: 247,
      avatar: 'bg-gradient-to-br from-blue-500 to-indigo-600',
      specialties: ['Real Estate', 'Commercial Properties', 'Luxury Homes'],
      availability: 'Available Today',
      hourlyRate: '$120/hr'
    },
    {
      id: 2,
      initials: 'MK',
      name: 'Maria Kowalski',
      specialty: 'Art Authentication Expert',
      experience: 'GIA Certified • 12 years experience',
      rating: 4.8,
      reviews: 189,
      avatar: 'bg-gradient-to-br from-purple-500 to-pink-600',
      specialties: ['Fine Art', 'Jewelry', 'Antiques'],
      availability: 'Available Tomorrow',
      hourlyRate: '$95/hr'
    },
    {
      id: 3,
      initials: 'RL',
      name: 'Robert Lee',
      specialty: 'Legal Advisor',
      experience: 'Auction Law Specialist • 20 years experience',
      rating: 4.9,
      reviews: 156,
      avatar: 'bg-gradient-to-br from-green-500 to-teal-600',
      specialties: ['Auction Law', 'Contract Review', 'Compliance'],
      availability: 'Available This Week',
      hourlyRate: '$200/hr'
    }
  ];

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setBookingForm({ ...bookingForm, service: service.name });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    // Handle booking submission
    alert('Booking request submitted! Our team will contact you within 2 hours.');
    setBookingForm({ service: '', date: '', time: '', message: '' });
    setSelectedService(null);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400">⭐</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400">⭐</span>);
    }
    return stars;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl mb-6 shadow-lg">
            <span className="text-3xl">🎩</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Premium Concierge Services
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Expert assistance and white-glove service for all your auction needs. 
            Our certified professionals are here to guide you every step of the way.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service) => (
            <div
              key={service.id}
              className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 border-2 ${
                selectedService?.id === service.id 
                  ? 'border-purple-500 ring-4 ring-purple-200' 
                  : 'border-transparent hover:border-purple-200'
              }`}
              onClick={() => handleServiceSelect(service)}
            >
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">{service.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{service.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Price:</span>
                  <span className="font-semibold text-purple-600">{service.price}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Duration:</span>
                  <span className="font-semibold text-gray-700">{service.duration}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Includes:</h4>
                <ul className="space-y-1">
                  {service.features.slice(0, 2).map((feature, index) => (
                    <li key={index} className="text-xs text-gray-600 flex items-center">
                      <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                  {service.features.length > 2 && (
                    <li className="text-xs text-purple-600 font-medium">
                      +{service.features.length - 2} more features
                    </li>
                  )}
                </ul>
              </div>

              <button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 px-4 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 font-medium">
                Select Service
              </button>
            </div>
          ))}
        </div>

        {/* Booking Form */}
        {selectedService && (
          <div className="bg-white rounded-2xl p-8 shadow-xl mb-16 border-2 border-purple-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-2xl mr-3">{selectedService.icon}</span>
              Book {selectedService.name}
            </h3>
            <form onSubmit={handleBookingSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                <input
                  type="date"
                  value={bookingForm.date}
                  onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time</label>
                <select
                  value={bookingForm.time}
                  onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  required
                >
                  <option value="">Select time</option>
                  <option value="09:00">9:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="16:00">4:00 PM</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Additional Requirements</label>
                <textarea
                  value={bookingForm.message}
                  onChange={(e) => setBookingForm({ ...bookingForm, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="Please describe your specific needs or any special requirements..."
                />
              </div>
              <div className="md:col-span-2 flex space-x-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 font-medium"
                >
                  Book Service
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Experts Section */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Meet Our Expert Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our certified professionals bring decades of experience and expertise to every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {experts.map((expert) => (
              <div key={expert.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-center mb-6">
                  <div className={`w-20 h-20 ${expert.avatar} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <span className="text-2xl font-bold text-white">{expert.initials}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{expert.name}</h3>
                  <p className="text-purple-600 font-medium mb-2">{expert.specialty}</p>
                  <p className="text-sm text-gray-600 mb-3">{expert.experience}</p>
                  
                  <div className="flex items-center justify-center space-x-2 mb-3">
                    {renderStars(expert.rating)}
                    <span className="text-sm font-medium text-gray-700">
                      {expert.rating}/5 ({expert.reviews} reviews)
                    </span>
                  </div>
                  
                  <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-4">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                    {expert.availability}
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Specialties:</h4>
                    <div className="flex flex-wrap gap-2">
                      {expert.specialties.map((specialty, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                    <span className="text-sm text-gray-600">Rate:</span>
                    <span className="font-semibold text-purple-600">{expert.hourlyRate}</span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 px-4 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 font-medium text-sm">
                    Book Consultation
                  </button>
                  <button className="px-4 py-2 border border-purple-300 text-purple-600 rounded-lg hover:bg-purple-50 transition-all duration-300 font-medium text-sm">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Need Custom Assistance?</h2>
          <p className="text-xl mb-6 opacity-90">
            Our concierge team is available 24/7 to provide personalized support for your unique requirements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              📞 Call Now: +1 (555) 123-4567
            </button>
            <button className="bg-purple-700 text-white px-8 py-3 rounded-lg font-medium hover:bg-purple-800 transition-all duration-300 transform hover:scale-105">
              💬 Live Chat Support
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ConciergeServices;