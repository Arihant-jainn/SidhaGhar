import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PropertyCard from './components/PropertyCard';
import PropertyDetail from './components/PropertyDetail';
import Services from './components/Services';
import PostPropertyForm from './components/PostPropertyForm';
import LoginModal from './components/LoginModal';
import AIAssistant from './components/AIAssistant';
import { mockProperties } from './data/mockProperties';
import { Property, SearchFilters } from './types';
import { Building2 } from 'lucide-react';

function App() {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(mockProperties);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [savedProperties, setSavedProperties] = useState<string[]>([]);
  const [showPostForm, setShowPostForm] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [currentCity, setCurrentCity] = useState('Bangalore');
  const [filters, setFilters] = useState<SearchFilters>({
    city: 'Bangalore',
    listingType: 'rent'
  });

  useEffect(() => {
    filterProperties();
  }, [filters, properties, currentCity]);

  const filterProperties = () => {
    let filtered = properties.filter(p => p.city === currentCity);

    if (filters.listingType) {
      filtered = filtered.filter(p => p.listingType === filters.listingType);
    }

    if (filters.propertyType) {
      filtered = filtered.filter(p => p.propertyType === filters.propertyType);
    }

    if (filters.bedrooms) {
      filtered = filtered.filter(p => p.bedrooms === filters.bedrooms);
    }

    if (filters.furnishing) {
      filtered = filtered.filter(p => p.furnishing === filters.furnishing);
    }

    if (filters.locality) {
      filtered = filtered.filter(p => p.locality === filters.locality);
    }

    if (filters.minPrice) {
      filtered = filtered.filter(p => p.price >= filters.minPrice!);
    }

    if (filters.maxPrice) {
      filtered = filtered.filter(p => p.price <= filters.maxPrice!);
    }

    setFilteredProperties(filtered);
  };

  const handleSearch = () => {
    filterProperties();
    const resultsSection = document.getElementById('properties-section');
    if (resultsSection) {
      resultsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCityChange = (city: string) => {
    setCurrentCity(city);
    setFilters({ ...filters, city });
  };

  const handleSaveToggle = (propertyId: string) => {
    setSavedProperties(prev =>
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const handlePostProperty = (propertyData: Partial<Property>) => {
    const newProperty: Property = {
      id: (properties.length + 1).toString(),
      ...propertyData
    } as Property;

    setProperties([newProperty, ...properties]);
    setShowPostForm(false);
    alert('Property posted successfully!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-blue-950 transition-colors">
      <Header
        onLoginClick={() => setShowLoginModal(true)}
        onPostPropertyClick={() => setShowPostForm(true)}
        currentCity={currentCity}
        onCityChange={handleCityChange}
      />

      <Hero
        filters={filters}
        onFiltersChange={setFilters}
        onSearch={handleSearch}
      />

      <div id="properties-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Available Properties in {currentCity}
          </h2>
          <div className="text-gray-600 dark:text-gray-400">
            {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} found
          </div>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onPropertyClick={setSelectedProperty}
                onSaveToggle={handleSaveToggle}
                isSaved={savedProperties.includes(property.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Building2 className="w-24 h-24 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
              No properties found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Try adjusting your search filters to find more properties
            </p>
            <button
              onClick={() => {
                setFilters({ city: currentCity, listingType: 'rent' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <Services />

      <div className="bg-blue-600 dark:bg-blue-900 text-white py-12 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Dream Property?</h2>
          <p className="text-xl text-blue-100 dark:text-blue-200 mb-8">
            Join millions of users who trust NoBroker for their property needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors font-medium text-lg"
            >
              Search Properties
            </button>
            <button
              onClick={() => setShowPostForm(true)}
              className="bg-blue-700 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition-colors font-medium text-lg border-2 border-white"
            >
              Post Your Property
            </button>
          </div>
        </div>
      </div>

      <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Building2 className="w-8 h-8" />
                <span className="text-2xl font-bold">NoBroker</span>
              </div>
              <p className="text-gray-400">
                India's largest platform to buy, sell and rent properties without any brokerage.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Property Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Buy Properties</li>
                <li>Rent Properties</li>
                <li>Commercial Properties</li>
                <li>PG & Co-living</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Other Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Packers & Movers</li>
                <li>Rental Agreement</li>
                <li>Home Loans</li>
                <li>Home Services</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Contact Us</li>
                <li>Careers</li>
                <li>Terms & Conditions</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 NoBroker. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {selectedProperty && (
        <PropertyDetail
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          isSaved={savedProperties.includes(selectedProperty.id)}
          onSaveToggle={handleSaveToggle}
        />
      )}

      {showPostForm && (
        <PostPropertyForm
          onClose={() => setShowPostForm(false)}
          onSubmit={handlePostProperty}
        />
      )}

      {showLoginModal && (
        <LoginModal onClose={() => setShowLoginModal(false)} />
      )}

      <AIAssistant properties={properties} />
    </div>
  );
}

export default App;
