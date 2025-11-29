import { Phone, Mail, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="bg-blue-900 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-6">
              <a href="tel:+905551234567" className="flex items-center gap-2 hover:text-blue-200 transition-colors">
                <Phone className="w-4 h-4" />
                <span className="text-sm">0555 123 45 67</span>
              </a>
              <a href="mailto:info@dermantesisat.com" className="hidden sm:flex items-center gap-2 hover:text-blue-200 transition-colors">
                <Mail className="w-4 h-4" />
                <span className="text-sm">info@dermantesisat.com</span>
              </a>
            </div>
            <div className="text-sm">
              7/24 Hizmet
            </div>
          </div>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-blue-900 text-2xl">Derman Tesisat</h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('hero')} className="text-gray-700 hover:text-blue-900 transition-colors">
              Anasayfa
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-900 transition-colors">
              Hizmetlerimiz
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-900 transition-colors">
              Hakkımızda
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-900 transition-colors">
              İletişim
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Teklif Al
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <button onClick={() => scrollToSection('hero')} className="text-gray-700 hover:text-blue-900 transition-colors text-left">
              Anasayfa
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-900 transition-colors text-left">
              Hizmetlerimiz
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-900 transition-colors text-left">
              Hakkımızda
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-900 transition-colors text-left">
              İletişim
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors text-left"
            >
              Teklif Al
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
