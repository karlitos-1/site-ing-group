import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Search, FileText } from 'lucide-react';
import { NAV_ITEMS, SERVICES, PROJECTS, CAREERS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState(window.location.hash || '#home');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{ type: 'service' | 'project' | 'career', title: string, id: string, subtitle?: string }[]>([]);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const handleHashChange = () => {
      setActiveHash(window.location.hash || '#home');
      setIsOpen(false);
      setIsSearchOpen(false);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 150);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setSearchQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (searchQuery.length < 2) {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();

    const serviceResults = SERVICES.filter(s =>
      s.title.toLowerCase().includes(query) || s.description.toLowerCase().includes(query)
    ).map(s => ({ type: 'service' as const, title: s.title, id: s.id }));

    const projectResults = PROJECTS.filter(p =>
      p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
    ).map(p => ({ type: 'project' as const, title: p.title, id: p.id, subtitle: p.category }));

    const careerResults = CAREERS.filter(c =>
      c.title.toLowerCase().includes(query) || c.department.toLowerCase().includes(query)
    ).map(c => ({ type: 'career' as const, title: c.title, id: c.id, subtitle: c.department }));

    setSearchResults([...serviceResults, ...projectResults, ...careerResults]);
  }, [searchQuery]);

  const isHome = activeHash === '#home';

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled || !isHome 
            ? 'bg-white shadow-lg py-2' 
            : 'bg-gradient-to-b from-black/40 via-black/20 to-transparent backdrop-blur-sm py-4'
        }`}
        role="navigation"
        aria-label="Menu principal"
      >
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center gap-8">
            {/* LOGO - ÉNORME ET IMPOSANT */}
            <a
              href="#home"
              className="flex items-center group outline-none transition-all duration-300 hover:scale-105 active:scale-95"
              aria-label="ING-GROUP Congo - Accueil"
            >
              <img
                src="INGLOGO.jpg"
                alt="ING-GROUPE Logo"
                className={`object-contain transition-all duration-300 ${
                  scrolled || !isHome 
                    ? 'h-16 md:h-20 lg:h-24' 
                    : 'h-16 md:h-20 lg:h-24'
                }`}
              />
            </a>

            {/* Desktop Navigation - Design Moderne */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeHash === `#${item.view}`;
                return (
                  <a
                    key={item.label}
                    href={`#${item.view}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-all duration-300 rounded-lg ${
                      isActive
                        ? 'text-white'
                        : (scrolled || !isHome)
                        ? 'text-slate-700 hover:text-orange-600'
                        : 'text-white hover:text-orange-400'
                    }`}
                    style={isActive ? {backgroundColor: '#F97316'} : {}}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            {/* Actions Desktop */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={() => setIsSearchOpen(true)}
                className={`p-2.5 rounded-lg transition-all duration-300 ${
                  (scrolled || !isHome) 
                    ? 'text-slate-700 hover:bg-slate-100' 
                    : 'text-white hover:bg-white/20'
                }`}
                aria-label="Rechercher"
              >
                <Search size={22} />
              </button>
              <a
                href="#quote"
                className="px-6 py-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
                style={{backgroundColor: '#F97316', color: 'white'}}
              >
                Demander un Devis
              </a>
            </div>

            {/* Mobile toggle */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={() => setIsSearchOpen(true)}
                className={`p-3 rounded-lg transition-all ${
                  (scrolled || !isHome) 
                    ? 'text-slate-700 hover:bg-slate-100' 
                    : 'text-white hover:bg-white/20'
                }`}
                aria-label="Rechercher"
              >
                <Search size={22} />
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-3 rounded-lg transition-all ${
                  (scrolled || !isHome) 
                    ? 'text-slate-900 hover:bg-slate-100' 
                    : 'text-white hover:bg-white/20'
                }`}
                aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-2xl transition-all duration-500 transform border-t border-slate-100 ${
            isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
          }`}
        >
          <div className="p-6 space-y-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHash === `#${item.view}`;
              return (
                <a
                  key={item.label}
                  href={`#${item.view}`}
                  className={`block px-6 py-4 rounded-xl text-base font-bold uppercase tracking-wide transition-all ${
                    isActive 
                      ? 'text-white shadow-lg' 
                      : 'text-slate-700 bg-slate-50 hover:bg-slate-100'
                  }`}
                  style={isActive ? {backgroundColor: '#F97316'} : {}}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-4">
              <a
                href="#quote"
                className="w-full text-white py-5 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center gap-3 shadow-xl transition-all"
                style={{backgroundColor: '#F97316'}}
              >
                Demander un Devis <FileText size={20} />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Search Modal */}
      {isSearchOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-[200] flex items-start justify-center pt-32 px-4 animate-in fade-in duration-300"
          onClick={() => setIsSearchOpen(false)}
        >
          <div 
            className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in slide-in-from-top-4 duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <Search size={24} style={{color: '#F97316'}} />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Rechercher services, projets, carrières..."
                  className="flex-grow text-xl outline-none"
                  style={{color: '#0F172A'}}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                  aria-label="Fermer"
                >
                  <X size={24} style={{color: '#0F172A'}} />
                </button>
              </div>

              {searchResults.length > 0 && (
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {searchResults.map((result, idx) => (
                    <a
                      key={idx}
                      href={result.type === 'service' ? `#service-${result.id}` : result.type === 'project' ? `#project-${result.id}` : '#careers'}
                      className="block p-4 rounded-xl hover:bg-slate-50 transition-all group"
                      onClick={() => setIsSearchOpen(false)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-bold group-hover:text-orange-600 transition-colors" style={{color: '#0F172A'}}>{result.title}</p>
                          {result.subtitle && (
                            <p className="text-sm text-slate-500 mt-1">{result.subtitle}</p>
                          )}
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 text-slate-600">
                          {result.type === 'service' ? 'Service' : result.type === 'project' ? 'Projet' : 'Carrière'}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              )}

              {searchQuery.length >= 2 && searchResults.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-slate-400">Aucun résultat trouvé pour "{searchQuery}"</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
