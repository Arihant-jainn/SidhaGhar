import { Building2, User, Menu, X, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  onLoginClick: () => void;
  onPostPropertyClick: () => void;
  currentCity: string;
  onCityChange: (city: string) => void;
}

const cities = ['Bangalore', 'Mumbai', 'Delhi', 'Pune', 'Hyderabad', 'Chennai', 'Gurgaon', 'Noida'];

export default function Header({ onLoginClick, onPostPropertyClick, currentCity, onCityChange }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <Building2 className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900 dark:text-white">NoBroker</span>
            </div>

            <div className="hidden md:flex items-center space-x-2 relative">
              <button
                onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-3 py-2 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-800"
              >
                {currentCity} ▾
              </button>
              {isCityDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-lg shadow-lg py-2 w-48 z-50">
                  {cities.map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        onCityChange(city);
                        setIsCityDropdownOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 hover:bg-blue-50 dark:hover:bg-gray-700 ${
                        city === currentCity ? 'text-blue-600 font-medium' : 'text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-4 py-2 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-800">
              Pay Rent
            </button>
            <button
              onClick={onPostPropertyClick}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Post Your Property
            </button>
            <button
              onClick={toggleTheme}
              className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-3 py-2 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-800"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <button
              onClick={onLoginClick}
              className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-4 py-2 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-800"
            >
              <User className="w-5 h-5" />
              <span>Login</span>
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-700 dark:text-gray-300"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t dark:border-gray-700">
            <button
              onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
              className="block w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg"
            >
              {currentCity} ▾
            </button>
            {isCityDropdownOpen && (
              <div className="pl-4 space-y-1">
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => {
                      onCityChange(city);
                      setIsCityDropdownOpen(false);
                      setIsMenuOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2 rounded-lg ${
                      city === currentCity ? 'text-blue-600 font-medium bg-blue-50 dark:bg-gray-800' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            )}
            <button className="block w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg">
              Pay Rent
            </button>
            <button
              onClick={() => {
                onPostPropertyClick();
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-blue-600 font-medium hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg"
            >
              Post Your Property
            </button>
            <button
              onClick={() => {
                toggleTheme();
                setIsMenuOpen(false);
              }}
              className="flex items-center space-x-2 w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
            </button>
            <button
              onClick={() => {
                onLoginClick();
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg"
            >
              Login
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
