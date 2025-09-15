import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import logoImage from '../assets/iconproyect.png';

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNosotrosOpen, setIsNosotrosOpen] = useState(false);

  return (
    <>
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3 group">
              <img 
                src={logoImage} 
                alt="HandCode Logo" 
                className="w-16 h-12 group-hover:scale-105 transition-transform duration-300"
              />
              <div>
                <span className="text-2xl font-bold text-gray-900">HandCode</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
                   <Link 
                     to="/" 
                     className={`relative font-medium transition-all duration-300 group ${
                       location.pathname === '/' 
                         ? 'text-[#A78D78]' 
                         : 'text-gray-700 hover:text-[#A78D78]'
                     }`}
                   >
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">Inicio</span>
              </span>
              {location.pathname === '/' && (
                <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#A78D78] rounded-full animate-pulse"></div>
              )}
            </Link>
            
             <Link 
               to="/nosotros" 
               onClick={(e) => { e.preventDefault(); setIsNosotrosOpen(true); }}
               className={`relative font-medium transition-all duration-300 group ${
                 (isNosotrosOpen || location.pathname === '/nosotros') 
                   ? 'text-[#A78D78]' 
                   : 'text-gray-700 hover:text-[#A78D78]'
               }`}
             >
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                </svg>
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">Nosotros</span>
              </span>
              {(isNosotrosOpen || location.pathname === '/nosotros') && (
                <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#A78D78] rounded-full animate-pulse"></div>
              )}
            </Link>
            
            
            <Link 
              to="/camera" 
              className={`relative font-medium transition-all duration-300 group ${
                location.pathname === '/camera' 
                  ? 'text-[#A78D78]' 
                  : 'text-gray-700 hover:text-[#A78D78]'
              }`}
            >
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">Cámara</span>
              </span>
              {location.pathname === '/camera' && (
                <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#A78D78] rounded-full animate-pulse"></div>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <svg className={`w-6 h-6 transition-transform duration-300 ${isMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200/50 animate-fadeIn">
            <div className="flex flex-col space-y-2">
              <Link 
                to="/" 
                className={`px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                  location.pathname === '/' 
                    ? 'bg-[#A78D78] text-white' 
                    : 'text-gray-700 hover:bg-[#A78D78] hover:text-white'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                  </svg>
                  Inicio
                </span>
              </Link>
              
               <Link 
                 to="/nosotros" 
                 className={`px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                   (isNosotrosOpen || location.pathname === '/nosotros') 
                     ? 'bg-[#A78D78] text-white' 
                     : 'text-gray-700 hover:bg-[#A78D78] hover:text-white'
                 }`}
                 onClick={(e) => { e.preventDefault(); setIsNosotrosOpen(true); setIsMenuOpen(false); }}
               >
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                  </svg>
                  Nosotros
                </span>
              </Link>
              
              
              <Link 
                to="/camera" 
                className={`px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                  location.pathname === '/camera' 
                    ? 'bg-[#A78D78] text-white' 
                    : 'text-gray-700 hover:bg-[#A78D78] hover:text-white'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                  Cámara
                </span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
    {isNosotrosOpen && (
      <div className="fixed inset-0 z-[60] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/50" onClick={() => setIsNosotrosOpen(false)}></div>
        <div className="relative bg-white rounded-2xl shadow-2xl w-11/12 max-w-4xl overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="px-6 py-4 bg-[#A78D78] text-white">
            <h3 className="text-2xl font-bold">Nuestro equipo</h3>
            <p className="text-sm opacity-90">Conoce a las personas detrás del proyecto</p>
            <button className="absolute top-3 right-3 p-2 rounded-lg bg-white/15 hover:bg-white/25" aria-label="Cerrar" onClick={() => setIsNosotrosOpen(false)}>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/></svg>
            </button>
          </div>
          {/* Body */}
          <div className="p-6 bg-gray-50">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { nombre: 'Sebastian Perez', rol: 'Backend, Frontend', img: 'https://images.weserv.nl/?url=https://i.pinimg.com/736x/b3/b4/36/b3b43608f842b0ce859a4dba14673b31.jpg' },
                { nombre: 'Naomi Sandobal', rol: 'Backend', img: 'https://images.weserv.nl/?url=https://i.pinimg.com/736x/90/f6/7b/90f67bfd7d481c6bf0846d08d959bc7c.jpg' },
                { nombre: 'Gabriel Saldivar', rol: 'Backend', img: 'https://images.weserv.nl/?url=https://i.pinimg.com/1200x/b6/74/9d/b6749da52399124f0c37c21e3efa3324.jpg' },
                { nombre: 'Valentino Chavez', rol: 'Backend', img: 'https://images.weserv.nl/?url=https://i.pinimg.com/736x/ed/d2/d6/edd2d600f2886bf294eac33cc35bab76.jpg' },
                { nombre: 'Angel Ramos', rol: 'Backend, Frontend', img: 'https://images.weserv.nl/?url=https://i.pinimg.com/736x/ff/69/0f/ff690f179b99f1d5521d34e8934a1d4d.jpg' },
                { nombre: 'Josue Acuña', rol: 'Backend', img: 'https://images.weserv.nl/?url=https://i.pinimg.com/1200x/85/1a/cf/851acfc242e03dbe748c4347272490b2.jpg' },
              ].map((m, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-xl hover:border-[#A78D78]/40 transition-all">
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#A78D78]/40">
                      <img src={m.img} alt={m.nombre} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">{m.nombre}</h4>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {m.rol.split(',').map((r, i) => (
                          <span key={i} className="px-2.5 py-0.5 text-xs rounded-full bg-[#A78D78]/10 text-[#A78D78] border border-[#A78D78]/20">{r.trim()}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <svg className="w-4 h-4 mr-2 text-[#A78D78]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M13 7a3 3 0 11-6 0 3 3 0 016 0zm-9 9a7 7 0 1112 0H4z" clipRule="evenodd"/></svg>
                    Colaborador destacado
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-[#A78D78]/30 bg-[#A78D78]/5 p-4 text-center text-gray-700">
              <span className="font-semibold text-[#A78D78]">¡Gracias por tu trabajo en equipo!</span> Este proyecto es posible por el esfuerzo de todos.
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  );
};

export default Navbar;
