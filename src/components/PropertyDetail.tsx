import { X, MapPin, Bed, Bath, Square, Calendar, Home, Phone, Mail, Heart } from 'lucide-react';
import { Property } from '../types';
import { useState } from 'react';

interface PropertyDetailProps {
  property: Property;
  onClose: () => void;
  isSaved?: boolean;
  onSaveToggle?: (propertyId: string) => void;
}

export default function PropertyDetail({ property, onClose, isSaved, onSaveToggle }: PropertyDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showContactForm, setShowContactForm] = useState(false);
  const [message, setMessage] = useState('');

  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Crore`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} Lakh`;
    }
    return `₹${price.toLocaleString('en-IN')}`;
  };

  const handleContact = () => {
    setShowContactForm(true);
  };

  const handleSendMessage = () => {
    alert(`Message sent to ${property.ownerName}: ${message}`);
    setMessage('');
    setShowContactForm(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 overflow-y-auto">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl">
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
            <h2 className="text-2xl font-bold text-gray-900">{property.title}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="relative mb-6">
                  <img
                    src={property.images[currentImageIndex]}
                    alt={property.title}
                    className="w-full h-96 object-cover rounded-xl"
                  />
                  {property.images.length > 1 && (
                    <div className="flex space-x-2 mt-4 overflow-x-auto">
                      {property.images.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`${property.title} ${index + 1}`}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-20 h-20 object-cover rounded-lg cursor-pointer ${
                            index === currentImageIndex ? 'ring-2 ring-blue-600' : 'opacity-60 hover:opacity-100'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-3xl font-bold text-blue-600">
                      {formatPrice(property.price)}
                      {property.listingType === 'rent' && <span className="text-lg text-gray-600">/month</span>}
                    </div>
                    {onSaveToggle && (
                      <button
                        onClick={() => onSaveToggle(property.id)}
                        className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <Heart className={`w-5 h-5 ${isSaved ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                        <span>{isSaved ? 'Saved' : 'Save'}</span>
                      </button>
                    )}
                  </div>

                  {property.deposit && (
                    <div className="text-gray-600 mb-2">
                      Security Deposit: {formatPrice(property.deposit)}
                    </div>
                  )}

                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="w-5 h-5 mr-2" />
                    <span>{property.address || `${property.locality}, ${property.city}`}</span>
                  </div>

                  <div className="flex items-center space-x-6 text-gray-700 mb-6">
                    <div className="flex items-center space-x-2">
                      <Bed className="w-5 h-5 text-gray-500" />
                      <span>{property.bedrooms} Bedrooms</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Bath className="w-5 h-5 text-gray-500" />
                      <span>{property.bathrooms} Bathrooms</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Square className="w-5 h-5 text-gray-500" />
                      <span>{property.areaSqft} sqft</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center space-x-2 text-gray-600 mb-1">
                        <Home className="w-4 h-4" />
                        <span className="text-sm">Property Type</span>
                      </div>
                      <div className="font-semibold capitalize">{property.propertyType}</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center space-x-2 text-gray-600 mb-1">
                        <Home className="w-4 h-4" />
                        <span className="text-sm">Furnishing</span>
                      </div>
                      <div className="font-semibold capitalize">{property.furnishing.replace('-', ' ')}</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center space-x-2 text-gray-600 mb-1">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">Available From</span>
                      </div>
                      <div className="font-semibold">{new Date(property.availableFrom).toLocaleDateString()}</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-gray-600 mb-1 text-sm">Listing Type</div>
                      <div className="font-semibold capitalize">{property.listingType}</div>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-3">Description</h3>
                  <p className="text-gray-700 leading-relaxed">{property.description}</p>
                </div>

                {property.amenities.length > 0 && (
                  <div>
                    <h3 className="text-xl font-bold mb-3">Amenities</h3>
                    <div className="flex flex-wrap gap-2">
                      {property.amenities.map((amenity, index) => (
                        <span
                          key={index}
                          className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-xl p-6 sticky top-24">
                  <h3 className="text-xl font-bold mb-4">Contact Owner</h3>

                  <div className="mb-4">
                    <div className="font-semibold text-lg mb-2">{property.ownerName}</div>
                    <div className="flex items-center text-gray-600 mb-2">
                      <Phone className="w-4 h-4 mr-2" />
                      <span>{property.ownerPhone}</span>
                    </div>
                  </div>

                  {!showContactForm ? (
                    <button
                      onClick={handleContact}
                      className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium mb-3"
                    >
                      Contact Owner
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Hi, I'm interested in this property..."
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        rows={4}
                      />
                      <button
                        onClick={handleSendMessage}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                      >
                        Send Message
                      </button>
                    </div>
                  )}

                  <a
                    href={`tel:${property.ownerPhone}`}
                    className="w-full bg-white border-2 border-blue-600 text-blue-600 py-3 rounded-lg hover:bg-blue-50 transition-colors font-medium flex items-center justify-center space-x-2"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Now</span>
                  </a>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="text-sm text-gray-600 mb-2">Property ID: {property.id}</div>
                    <div className="text-sm text-gray-600">Posted on: {new Date(property.createdAt).toLocaleDateString()}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
