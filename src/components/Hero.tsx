import { Search, MapPin } from 'lucide-react';
import { SearchFilters } from '../types';

interface HeroProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  onSearch: () => void;
}

export default function Hero({ filters, onFiltersChange, onSearch }: HeroProps) {
  const localities = {
    Bangalore: ['Koramangala', 'HSR Layout', 'Whitefield', 'Indiranagar', 'Bellandur', 'Marathahalli', 'Jayanagar'],
    Mumbai: ['Andheri', 'Bandra', 'Powai', 'Goregaon', 'Malad', 'Thane'],
    Delhi: ['Connaught Place', 'Dwarka', 'Rohini', 'Lajpat Nagar', 'Saket'],
    Pune: ['Hinjewadi', 'Kothrud', 'Baner', 'Wakad', 'Viman Nagar'],
    Hyderabad: ['Hitech City', 'Gachibowli', 'Madhapur', 'Kukatpally', 'Miyapur'],
    Chennai: ['Anna Nagar', 'T Nagar', 'Adyar', 'Velachery', 'OMR'],
    Gurgaon: ['DLF Phase 1', 'DLF Phase 2', 'Sohna Road', 'Golf Course Road'],
    Noida: ['Sector 62', 'Sector 18', 'Sector 137', 'Greater Noida']
  };

  const currentLocalities = localities[filters.city as keyof typeof localities] || [];

  return (
    <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            World's Largest NoBrokerage Property Site
          </h1>
          <p className="text-xl md:text-2xl text-blue-100">
            Find Your Dream Home Without Paying Brokerage
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
          <div className="flex flex-wrap gap-2 mb-6">
            {['rent', 'buy', 'commercial'].map((type) => (
              <button
                key={type}
                onClick={() => onFiltersChange({ ...filters, listingType: type as any })}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  filters.listingType === type
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={filters.locality || ''}
                onChange={(e) => onFiltersChange({ ...filters, locality: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
              >
                <option value="">Select Locality</option>
                {currentLocalities.map((locality) => (
                  <option key={locality} value={locality}>
                    {locality}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <select
                value={filters.propertyType || ''}
                onChange={(e) => onFiltersChange({ ...filters, propertyType: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
              >
                <option value="">Property Type</option>
                <option value="apartment">Apartment</option>
                <option value="house">Independent House</option>
                <option value="villa">Villa</option>
                <option value="pg">PG</option>
                <option value="office">Office</option>
                <option value="shop">Shop</option>
              </select>
            </div>

            <button
              onClick={onSearch}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center space-x-2 shadow-md hover:shadow-lg"
            >
              <Search className="w-5 h-5" />
              <span>Search Properties</span>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="relative">
              <select
                value={filters.bedrooms || ''}
                onChange={(e) => onFiltersChange({ ...filters, bedrooms: e.target.value ? parseInt(e.target.value) : undefined })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700 text-sm"
              >
                <option value="">Bedrooms</option>
                <option value="1">1 BHK</option>
                <option value="2">2 BHK</option>
                <option value="3">3 BHK</option>
                <option value="4">4+ BHK</option>
              </select>
            </div>

            <div className="relative">
              <select
                value={filters.furnishing || ''}
                onChange={(e) => onFiltersChange({ ...filters, furnishing: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700 text-sm"
              >
                <option value="">Furnishing</option>
                <option value="unfurnished">Unfurnished</option>
                <option value="semi-furnished">Semi-Furnished</option>
                <option value="fully-furnished">Fully-Furnished</option>
              </select>
            </div>

            <div className="relative">
              <input
                type="number"
                placeholder="Min Price"
                value={filters.minPrice || ''}
                onChange={(e) => onFiltersChange({ ...filters, minPrice: e.target.value ? parseInt(e.target.value) : undefined })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700 text-sm"
              />
            </div>

            <div className="relative">
              <input
                type="number"
                placeholder="Max Price"
                value={filters.maxPrice || ''}
                onChange={(e) => onFiltersChange({ ...filters, maxPrice: e.target.value ? parseInt(e.target.value) : undefined })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700 text-sm"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold">8 Lakh+</div>
            <div className="text-blue-100">Properties Listed</div>
          </div>
          <div>
            <div className="text-3xl font-bold">1 Crore+</div>
            <div className="text-blue-100">Happy Customers</div>
          </div>
          <div>
            <div className="text-3xl font-bold">₹1000 Cr+</div>
            <div className="text-blue-100">Brokerage Saved</div>
          </div>
          <div>
            <div className="text-3xl font-bold">50+</div>
            <div className="text-blue-100">Cities Covered</div>
          </div>
        </div>
      </div>
    </div>
  );
}
