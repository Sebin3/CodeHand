import { Link } from 'react-router-dom';
import ProfessionalBanner from '../components/ProfessionalBanner';
import fondosenas from '../assets/fondosenas.png';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Professional Banner */}
      <section>
        <ProfessionalBanner />
      </section>
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 overflow-hidden">
                <img 
                  src="https://images.weserv.nl/?url=https://www.hetah.net/assets/img/icons/mano.jpg" 
                  alt="Innovación" 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Misión</h3>
              <p className="text-gray-600">
                Acercar el aprendizaje del abecedario en lenguaje de señas a todas las personas, 
                con una experiencia simple, clara y accesible desde cualquier dispositivo.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 overflow-hidden">
                <img 
                  src="https://images.weserv.nl/?url=https://www.hetah.net/assets/img/icons/abrazo.jpeg" 
                  alt="Inclusión" 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Visión</h3>
              <p className="text-gray-600">
                Ser la herramienta de referencia para practicar y reconocer el alfabeto en señas, 
                impulsando la inclusión y la comunicación entre personas oyentes y sordas.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 overflow-hidden">
                <img 
                  src="https://images.weserv.nl/?url=https://www.hetah.net/assets/img/icons/principios.jpeg" 
                  alt="Calidad" 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Principios</h3>
              <p className="text-gray-600">
                Simplicidad, respeto e innovación constante. Construimos con empatía y mejoramos
                continuamente para ofrecer una práctica útil, confiable y agradable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Columna izquierda: pasos */}
          <div>
            <div className="inline-flex items-center px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-6">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
              Guía rápida
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">¿Cómo funciona?</h2>
            <p className="text-lg text-gray-600 mb-8">Comienza en segundos siguiendo estos pasos sencillos.</p>

            <ol className="space-y-5">
              <li className="flex items-start p-4 rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all">
                <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-[#A78D78] text-white flex items-center justify-center text-lg font-bold mr-4">1</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Activar cámara</h3>
                  <p className="text-gray-600">Inicia el sistema con un clic para comenzar el reconocimiento.</p>
                </div>
              </li>
              <li className="flex items-start p-4 rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all">
                <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-[#A78D78] text-white flex items-center justify-center text-lg font-bold mr-4">2</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Permite el acceso</h3>
                  <p className="text-gray-600">Autoriza el uso de tu cámara para el análisis visual seguro.</p>
                </div>
              </li>
              <li className="flex items-start p-4 rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all">
                <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-[#A78D78] text-white flex items-center justify-center text-lg font-bold mr-4">3</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Realiza las señas</h3>
                  <p className="text-gray-600">Muestra las letras del abecedario frente a la cámara.</p>
                </div>
              </li>
              <li className="flex items-start p-4 rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all">
                <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-[#A78D78] text-white flex items-center justify-center text-lg font-bold mr-4">4</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Observa los resultados</h3>
                  <p className="text-gray-600">Visualiza el reconocimiento en tiempo real con alta precisión.</p>
                </div>
              </li>
            </ol>

            <div className="mt-10">
              <Link to="/camera" className="inline-flex items-center px-7 py-3 bg-[#A78D78] text-white rounded-xl shadow-lg hover:shadow-xl transition-shadow hover:brightness-95">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" /></svg>
                Empezar
              </Link>
            </div>
          </div>

          {/* Columna derecha: placeholder para imagen */}
          <div className="mt-6 md:mt-10">
            <img src={fondosenas}	 alt="Fondo señas" className="w-full md:w-full lg:w-10/12 mx-auto aspect-video object-cover" />
          </div>
        </div>
      </section>      
    </div>
  );
};

export default HomePage;
