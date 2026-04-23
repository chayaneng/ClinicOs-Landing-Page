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

  const nextLanguageLabel = i18n.language === 'en' ? 'বাংলা' : 'English';

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-all duration-300 ${
        isScrolled ? 'border-gray-200 bg-[#f7fafc]' : 'border-gray-100 bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center space-x-2">
            <Stethoscope className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">{t('header.logo')}</span>
          </div>

          <div className="hidden items-center space-x-4 md:flex">
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 rounded-lg px-3 py-2 font-medium text-gray-600 transition-colors duration-200 hover:bg-gray-100 hover:text-blue-600"
              title={t('header.language')}
              type="button"
            >
              <Languages className="h-4 w-4" />
              <span className="text-sm">{nextLanguageLabel}</span>
            </button>

            <button className="font-medium text-gray-600 transition-colors duration-200 hover:text-blue-600" type="button">
              {t('header.signIn')}
            </button>
            <button className="rounded-lg bg-blue-600 px-6 py-4 font-medium text-white transition-colors duration-200 hover:bg-blue-700" type="button">
              {t('header.watchDemo')}
            </button>
          </div>

          <button
            className="rounded-md p-2 text-gray-600 transition-colors duration-200 hover:bg-gray-100 hover:text-blue-600 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            type="button"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className={`border-t py-4 md:hidden ${isScrolled ? 'border-gray-200' : 'border-gray-100'}`}>
            <nav className="flex flex-col space-y-4">
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-2 rounded-lg px-3 py-2 font-medium text-gray-600 transition-colors duration-200 hover:bg-gray-100 hover:text-blue-600"
                title={t('header.language')}
                type="button"
              >
                <Languages className="h-4 w-4" />
                <span>{nextLanguageLabel}</span>
              </button>

              <div className={`flex flex-col space-y-2 border-t pt-4 ${isScrolled ? 'border-gray-200' : 'border-gray-100'}`}>
                <button
                  className="px-2 py-1 text-left font-medium text-gray-600 transition-colors duration-200 hover:text-blue-600"
                  type="button"
                >
                  {t('header.signIn')}
                </button>
                <button className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors duration-200 hover:bg-blue-700" type="button">
                  {t('header.watchDemo')}
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
