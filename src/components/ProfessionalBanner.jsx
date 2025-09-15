import { useState, useEffect } from 'react';

const ProfessionalBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      id: 1,
      title: "HandCode te acompaña a aprender",
      subtitle: "Reconoce letras en tiempo real con tu cámara",
      description: "Activa la cámara, haz las señas del abecedario y mira la predicción al instante. Simple, rápido y pensado para practicar todos los días.",
      image: "https://images.weserv.nl/?url=https://i.pinimg.com/1200x/ed/24/d7/ed24d7c94edd609cba56b5a7d13788a8.jpg",
    },
    {
      id: 2,
      title: "Entrenado para el abecedario",
      subtitle: "Optimizado para letras claras y posiciones de mano",
      description: "Nuestro modelo se concentra en las letras del alfabeto en señas para darte resultados consistentes mientras aprendes.",
      image: "https://images.weserv.nl/?url=https://clinicadaaudicaods.com.br/wp-content/uploads/2023/10/lei-de-acessibilidade-para-surdos-1-clinica-da-audicao-aparelhos-auditivos-reabilitacao-auditiva-cpap-resound-araraquara-sao-carlos-matao-1024x576.jpg",
    },
    {
      id: 3,
      title: "Prueba, corrige y mejora",
      subtitle: "Feedback visual con landmarks de MediaPipe",
      description: "Ve líneas y puntos azules para entender la postura de tu mano y ajustar al instante cada seña.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&h=1080&fit=crop&crop=center",
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative h-[80vh] overflow-hidden pt-20">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl">
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              {slides[currentSlide].title}
            </h1>
            
            <h2 className="text-xl md:text-2xl text-[#A78D78] mb-6 font-semibold">
              {slides[currentSlide].subtitle}
            </h2>
            
            <p className="text-lg text-gray-200 mb-10 max-w-2xl leading-relaxed">
              {slides[currentSlide].description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="/camera"
                className="group relative px-8 py-4 bg-gradient-to-r from-[#A78D78] to-[#8B7355] text-white font-semibold rounded-lg hover:from-[#8B7355] hover:to-[#6B5B47] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <span className="flex items-center">
                  <svg className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                  Empezar
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </span>
              </a>

            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        onTouchEnd={goToPrevious}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 active:bg-white/40 transition-all duration-300 border border-white/30 hover:border-white/50 group hidden md:flex cursor-pointer z-20"
        style={{ touchAction: 'manipulation' }}
      >
        <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      </button>

      <button
        onClick={goToNext}
        onTouchEnd={goToNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 active:bg-white/40 transition-all duration-300 border border-white/30 hover:border-white/50 group hidden md:flex cursor-pointer z-20"
        style={{ touchAction: 'manipulation' }}
      >
        <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
        </svg>
      </button>

      {/* Navigation Dots and Mobile Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-4">
        {/* Mobile Navigation Buttons */}
        <div className="flex md:hidden space-x-4">
          <button
            onClick={goToPrevious}
            onTouchEnd={goToPrevious}
            className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 active:bg-white/40 transition-all duration-300 border border-white/30 cursor-pointer z-20"
            style={{ touchAction: 'manipulation' }}
          >
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>
          <button
            onClick={goToNext}
            onTouchEnd={goToNext}
            className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 active:bg-white/40 transition-all duration-300 border border-white/30 cursor-pointer z-20"
            style={{ touchAction: 'manipulation' }}
          >
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
        
        {/* Dots Navigation */}
        <div className="flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              onTouchEnd={() => goToSlide(index)}
              className={`w-4 h-4 rounded-full transition-all duration-300 cursor-pointer z-20 ${
                index === currentSlide
                  ? 'bg-white scale-125 shadow-lg'
                  : 'bg-white/50 hover:bg-white/75 active:bg-white/90'
              }`}
              style={{ touchAction: 'manipulation' }}
            />
          ))}
        </div>
      </div>

    </div>
  );
};

export default ProfessionalBanner;
