import { useState, useEffect } from 'react';
import { Menu, X, Stethoscope, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { i18n, t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'bn' : 'en';
    i18n.changeLanguage(newLang);
  };


  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-[#f7fafc] border-gray-200' : 'bg-transparent border-gray-100'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Stethoscope className={`w-8 h-8 ${isScrolled ? 'text-blue-600' : 'text-blue-600'}`} />
            <span className={`text-xl font-bold ${isScrolled ? 'text-gray-900' : 'text-gray-900'}`}>ClinicOS</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors duration-200 font-medium ${
                isScrolled
                  ? 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
              }`}
              title={t('header.language')}
            >
              <Languages className="w-4 h-4" />
              <span className="text-sm">{i18n.language === 'en' ? 'বাংলা' : 'English'}</span>
            </button>

            <button className={`transition-colors duration-200 font-medium ${isScrolled
              ? 'text-gray-600 hover:text-blue-600'
              : 'text-gray-600 hover:text-blue-600'
              }`}>
              {t('header.signIn')}
            </button>
            <button className="bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
              {t('header.watchDemo')}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 rounded-md transition-colors duration-200 ${isScrolled
              ? 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
              : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
              }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={`md:hidden border-t py-4 ${isScrolled ? 'border-gray-200' : 'border-gray-100'
            }`}>
            <nav className="flex flex-col space-y-4">
              <div className={`flex flex-col space-y-2 pt-4 border-t ${isScrolled ? 'border-gray-200' : 'border-gray-100'
                }`}>
                <button className={`transition-colors duration-200 font-medium text-left px-2 py-1 ${isScrolled
                  ? 'text-gray-600 hover:text-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
                  }`}>
                  Sign In
                </button>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
                  Watch 2-min Demo
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}