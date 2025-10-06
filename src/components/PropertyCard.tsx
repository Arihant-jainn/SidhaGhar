import { MapPin, Bed, Bath, Square, Heart, Eye } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onPropertyClick: (property: Property) => void;
  onSaveToggle?: (propertyId: string) => void;
  isSaved?: boolean;
}

export default function PropertyCard({ property, onPropertyClick, onSaveToggle, isSaved }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} L`;
    }
    return `₹${price.toLocaleString('en-IN')}`;
  };

  return (
    <div
      onClick={() => onPropertyClick(property)}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
          {property.listingType === 'rent' ? 'For Rent' : property.listingType === 'buy' ? 'For Sale' : 'Commercial'}
        </div>
        {onSaveToggle && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSaveToggle(property.id);
            }}
            className="absolute top-3 right-3 bg-white dark:bg-gray-700 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-300'}`} />
          </button>
        )}
        <div className="absolute bottom-3 right-3 bg-black bg-opacity-60 text-white px-2 py-1 rounded-md text-xs flex items-center space-x-1">
          <Eye className="w-3 h-3" />
          <span>{property.viewsCount}</span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">
          {property.title}
        </h3>

        <div className="flex items-center text-gray-600 dark:text-gray-400 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm line-clamp-1">{property.locality}, {property.city}</span>
        </div>

        <div className="flex items-center justify-between mb-4 text-sm text-gray-600 dark:text-gray-400">
          {property.bedrooms > 0 && (
            <div className="flex items-center space-x-1">
              <Bed className="w-4 h-4" />
              <span>{property.bedrooms} BHK</span>
            </div>
          )}
          <div className="flex items-center space-x-1">
            <Bath className="w-4 h-4" />
            <span>{property.bathrooms} Bath</span>
          </div>
          <div className="flex items-center space-x-1">
            <Square className="w-4 h-4" />
            <span>{property.areaSqft} sqft</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="text-sm text-gray-600 dark:text-gray-400 capitalize">
            {property.furnishing.replace('-', ' ')}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400 capitalize">
            {property.propertyType}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <div>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {formatPrice(property.price)}
              {property.listingType === 'rent' && <span className="text-sm text-gray-600 dark:text-gray-400">/month</span>}
            </div>
            {property.deposit && (
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Deposit: {formatPrice(property.deposit)}
              </div>
            )}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPropertyClick(property);
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
