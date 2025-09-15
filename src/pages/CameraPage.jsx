import { useState, useRef, useEffect } from 'react';
import headerImage from '../assets/manos.png';
import abecedarioImg from '../assets/abecedariosenas.jpg';
import { Link } from 'react-router-dom';
import { Hands } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';
import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils';

const CameraPage = () => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [error, setError] = useState(null);
  const [recognizedLetter, setRecognizedLetter] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recognitionHistory, setRecognitionHistory] = useState([]);
  const [confidence, setConfidence] = useState(0);
  const [isMediaPipeWorking, setIsMediaPipeWorking] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const handsRef = useRef(null);
  const cameraRef = useRef(null);
  const lastSendRef = useRef(0);
  const [isSignsOpen, setIsSignsOpen] = useState(false);
  const [signsZoom, setSignsZoom] = useState(1);
  const signsContainerRef = useRef(null);
  const [isPanning, setIsPanning] = useState(false);
  const panStartRef = useRef({ x: 0, y: 0, ox: 0, oy: 0 });
  const [signsOffset, setSignsOffset] = useState({ x: 0, y: 0 });

  const clampZoom = (z) => Math.min(2, Math.max(0.5, +z.toFixed(2)));
  const handleWheelZoom = (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.1 : 0.9;
    setSignsZoom((z) => clampZoom(z * factor));
  };
  const handleMouseDown = (e) => {
    setIsPanning(true);
    panStartRef.current = { x: e.clientX, y: e.clientY, ox: signsOffset.x, oy: signsOffset.y };
  };
  const handleMouseMove = (e) => {
    if (!isPanning) return;
    const dx = e.clientX - panStartRef.current.x;
    const dy = e.clientY - panStartRef.current.y;
    setSignsOffset({ x: panStartRef.current.ox + dx, y: panStartRef.current.oy + dy });
  };
  const endPan = () => setIsPanning(false);
  const handleTouchStart = (e) => {
    const t = e.touches[0];
    panStartRef.current = { x: t.clientX, y: t.clientY, ox: signsOffset.x, oy: signsOffset.y };
  };
  const handleTouchMove = (e) => {
    const t = e.touches[0];
    const dx = t.clientX - panStartRef.current.x;
    const dy = t.clientY - panStartRef.current.y;
    setSignsOffset({ x: panStartRef.current.ox + dx, y: panStartRef.current.oy + dy });
  };

  // Configuración del backend
  const BACKEND_URL = "https://asl-recognition-2-j4n7.onrender.com/predict";
  const SEND_INTERVAL = 500; // ms entre peticiones al backend (aumentado para mayor precisión)

  // Definir conexiones de la mano manualmente
  const HAND_CONNECTIONS = [
    [0, 1], [1, 2], [2, 3], [3, 4], // Pulgar
    [0, 5], [5, 6], [6, 7], [7, 8], // Índice
    [0, 9], [9, 10], [10, 11], [11, 12], // Medio
    [0, 13], [13, 14], [14, 15], [15, 16], // Anular
    [0, 17], [17, 18], [18, 19], [19, 20], // Meñique
    [5, 9], [9, 13], [13, 17] // Conexiones entre dedos
  ];

  // Función para enviar landmarks al backend
  const sendToBackend = async (landmarks) => {
    try {
      // Validar que tenemos landmarks
      if (!landmarks || landmarks.length === 0) {
        console.log('No hay landmarks para enviar');
        return;
      }

      console.log('Landmarks recibidos:', landmarks.length);

      // Convertir landmarks a array de floats [x,y,z, x,y,z, ...]
      const arr = [];
      for (const p of landmarks) {
        arr.push(p.x, p.y, p.z);
      }

      console.log('Array enviado al backend:', arr.length, 'elementos');

      // Petición al backend con timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 segundos timeout

      const response = await fetch(BACKEND_URL, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ landmarks: arr }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        console.log('Respuesta del backend:', data);
        
        if (data.prediction) {
          const prediction = data.prediction.toUpperCase();
          console.log('Predicción recibida:', prediction);
          
          setRecognizedLetter(prediction);
          
          // Establecer confianza (si el backend la proporciona)
          if (data.confidence) {
            setConfidence(Math.round(data.confidence * 100));
          } else {
            setConfidence(85); // Confianza por defecto
          }
          
          // Agregar al historial solo si es diferente a la anterior
          setRecognitionHistory(prev => {
            if (prev.length === 0 || prev[0].letter !== prediction) {
              return [
                { letter: prediction, timestamp: new Date().toLocaleTimeString() },
                ...prev.slice(0, 4) // Mantener solo los últimos 5
              ];
            }
            return prev;
          });
        } else {
          console.log('No se recibió predicción del backend');
        }
      } else {
        console.error('Error del servidor:', response.status, response.statusText);
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        console.error("Timeout al predecir - servidor muy lento");
      } else {
        console.error("Error al predecir:", err);
      }
    }
  };

  const startCamera = async () => {
    try {
      setError(null);
      setIsLoading(true);
      
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: 640, 
          height: 480,
          facingMode: 'user'
        } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsCameraActive(true);
        
        // Inicializar MediaPipe Hands
        initializeMediaPipe();
      }
      setIsLoading(false);
    } catch (err) {
      setError('No se pudo acceder a la cámara. Por favor, verifica los permisos.');
      setIsLoading(false);
      console.error('Error accessing camera:', err);
    }
  };

  const initializeMediaPipe = () => {
    if (!videoRef.current || !canvasRef.current) return;

           // Configurar MediaPipe Hands con mayor precisión
           const hands = new Hands({
             locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
           });

           hands.setOptions({
             maxNumHands: 1,
             modelComplexity: 1, // Modelo más complejo para mayor precisión
             minDetectionConfidence: 0.5, // Reducido para detectar más fácilmente
             minTrackingConfidence: 0.5, // Reducido para tracking más permisivo
             selfieMode: true // Optimizado para selfie/cámara frontal
           });

    handsRef.current = hands;

    // Función para procesar resultados
    hands.onResults(onResults);

    // Configurar cámara
    const camera = new Camera(videoRef.current, {
      onFrame: async () => {
        if (videoRef.current && handsRef.current) {
          await handsRef.current.send({ image: videoRef.current });
        }
      },
      width: 640,
      height: 480
    });

    cameraRef.current = camera;
    camera.start();
  };

  const onResults = (results) => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Limpiar canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Dibujar imagen del video
    ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);

    // Indicar que MediaPipe está funcionando
    setIsMediaPipeWorking(true);

    // Debug: Log de resultados
    console.log('MediaPipe Results:', {
      hasImage: !!results.image,
      multiHandLandmarks: results.multiHandLandmarks?.length || 0,
      multiHandedness: results.multiHandedness?.length || 0
    });

    // Si se detectan manos, dibujar landmarks
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
      const landmarks = results.multiHandLandmarks[0];
      console.log('Landmarks detectados:', landmarks.length);
      
      // Dibujar conexiones de la mano manualmente
      HAND_CONNECTIONS.forEach(([start, end]) => {
        const startPoint = landmarks[start];
        const endPoint = landmarks[end];
        
        if (startPoint && endPoint) {
          const startX = startPoint.x * canvas.width;
          const startY = startPoint.y * canvas.height;
          const endX = endPoint.x * canvas.width;
          const endY = endPoint.y * canvas.height;
          
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(endX, endY);
          ctx.strokeStyle = '#00BFFF';
          ctx.lineWidth = 4;
          ctx.stroke();
        }
      });
      
      // Dibujar círculos alrededor de cada landmark
      landmarks.forEach((landmark, index) => {
        const x = landmark.x * canvas.width;
        const y = landmark.y * canvas.height;
        
        // Círculo exterior (más grande)
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, 2 * Math.PI);
        ctx.strokeStyle = '#00BFFF';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // Círculo interior (punto central)
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 2 * Math.PI);
        ctx.fillStyle = '#87CEEB';
        ctx.fill();
      });

      // Enviar al backend cada SEND_INTERVAL ms
      const now = Date.now();
      if (now - lastSendRef.current > SEND_INTERVAL) {
        console.log('Enviando landmarks al backend...');
        lastSendRef.current = now;
        sendToBackend(landmarks);
      }
    } else {
      // No se detecta mano, limpiar predicción
      setRecognizedLetter('');
      setConfidence(0);
    }
  };

  const stopCamera = () => {
    // Detener MediaPipe
    if (cameraRef.current) {
      cameraRef.current.stop();
      cameraRef.current = null;
    }
    if (handsRef.current) {
      handsRef.current.close();
      handsRef.current = null;
    }

    // Detener stream de cámara
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    // Limpiar canvas
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }

           setIsCameraActive(false);
           setRecognizedLetter('');
           setConfidence(0);
  };



  // Limpiar MediaPipe al desmontar el componente
  useEffect(() => {
    return () => {
      if (cameraRef.current) {
        cameraRef.current.stop();
      }
      if (handsRef.current) {
        handsRef.current.close();
      }
    };
  }, []);

  return (
    <>
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Professional Header */}
        <div className="text-center mb-12">
          <img src={headerImage} alt="Manos" className="w-36 h-20 object-contain mx-auto mb-6 select-none" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            HandCode
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Reconocimiento inteligente del lenguaje de señas
          </p>
        </div>


        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="font-medium">Error:</p>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Camera and Recognition Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Video Feed */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
                Vista de la Cámara
              </h2>
                     <div className="flex items-center gap-2">
                       <div className={`flex items-center gap-2 px-2 py-1 rounded-full text-xs font-medium ${
                         isCameraActive 
                           ? 'bg-green-100 text-green-700' 
                           : 'bg-gray-100 text-gray-600'
                       }`}>
                         <div className={`w-2 h-2 rounded-full ${isCameraActive ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                         {isCameraActive ? 'Activa' : 'Inactiva'}
                       </div>
                       {isCameraActive && (
                         <div className={`flex items-center gap-2 px-2 py-1 rounded-full text-xs font-medium ${
                           isMediaPipeWorking 
                             ? 'bg-blue-100 text-blue-700' 
                             : 'bg-yellow-100 text-yellow-700'
                         }`}>
                           <div className={`w-2 h-2 rounded-full ${isMediaPipeWorking ? 'bg-blue-500' : 'bg-yellow-500'}`}></div>
                           {isMediaPipeWorking ? 'MediaPipe OK' : 'Iniciando...'}
                         </div>
                       )}
                     </div>
            </div>
            <div className="relative bg-gray-900 rounded-lg overflow-hidden shadow-md">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-80 object-cover"
                style={{ transform: 'scaleX(-1)' }}
              />
              <canvas
                ref={canvasRef}
                className="absolute top-0 left-0 w-full h-full object-cover"
                style={{ transform: 'scaleX(-1)' }}
                width="640"
                height="480"
              />
              {!isCameraActive && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
                  <div className="text-center text-white">
                    <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-lg font-medium mb-1">Cámara Inactiva</p>
                    <p className="text-gray-400 text-sm">Haz clic en "Activar Cámara" para comenzar</p>
                  </div>
                </div>
              )}
            </div>
            
            {/* Camera Control Button */}
            <div className="mt-4 flex justify-center gap-3">
              {!isCameraActive ? (
                <button
                  onClick={startCamera}
                  disabled={isLoading}
                  className="bg-[#A78D78] hover:brightness-95 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                    </svg>
                  )}
                  {isLoading ? 'Iniciando...' : 'Activar Cámara'}
                </button>
              ) : (
                <button
                  onClick={stopCamera}
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2 active:scale-95"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
                  </svg>
                  Detener Cámara
                </button>
              )}
              <button
                onClick={() => setIsSignsOpen(true)}
                className="px-6 py-2 rounded-lg font-medium border border-gray-300 text-gray-700 hover:bg-gray-100 transition-all duration-200 active:scale-95"
              >
                Señas
              </button>
            </div>
          </div>

          {/* Recognition Results */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
                Reconocimiento de señas
              </h2>
              <div className="flex items-center gap-2 px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Analizando</span>
              </div>
            </div>
            
            <div className="text-center">
              {recognizedLetter ? (
                <div className="bg-green-50 rounded-xl p-8 border-2 border-green-200">
                  <div className="text-8xl font-bold text-green-600 mb-4">
                    {recognizedLetter}
                  </div>
                         <div className="bg-green-100 rounded-lg p-3">
                           <p className="text-lg text-green-800 font-semibold mb-1">
                             ¡Seña Detectada!
                           </p>
                           <p className="text-green-700 text-sm mb-2">
                             Reconocimiento exitoso
                           </p>
                           <div className="flex items-center justify-between">
                             <span className="text-xs text-green-600">Confianza:</span>
                             <div className="flex items-center space-x-2">
                               <div className="w-16 h-2 bg-green-200 rounded-full overflow-hidden">
                                 <div 
                                   className="h-full bg-green-500 transition-all duration-300"
                                   style={{ width: `${confidence}%` }}
                                 ></div>
                               </div>
                               <span className="text-xs font-medium text-green-700">{confidence}%</span>
                             </div>
                           </div>
                         </div>
                </div>
              ) : (
                <div className="bg-gray-50 rounded-xl p-8 border-2 border-gray-200">
                  <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3">
                    <p className="text-lg text-gray-800 font-semibold mb-1">
                      {isCameraActive ? 'Realiza una seña...' : 'Activa la cámara para comenzar'}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {isCameraActive ? 'El sistema está analizando tu mano' : 'Presiona el botón para iniciar'}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Historial de reconocimiento */}
            {recognitionHistory.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center justify-between">
                  <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  Historial Reciente
                  </span>
                  <button
                    onClick={() => setRecognitionHistory([])}
                    className="px-3 py-1 rounded-lg text-xs font-medium border border-gray-300 text-gray-700 hover:bg-gray-100 active:scale-95 transition"
                    aria-label="Limpiar historial"
                  >
                    Limpiar
                  </button>
                </h3>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {recognitionHistory.map((item, index) => (
                    <div key={index} className="flex-shrink-0 bg-gray-100 rounded-lg p-2 min-w-[60px] text-center">
                      <div className="text-xl font-bold text-gray-800 mb-1">{item.letter}</div>
                      <div className="text-xs text-gray-500">{item.timestamp}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>

    {/* Modal Señas */}
    {isSignsOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/50 animate-fadeIn" onClick={() => setIsSignsOpen(false)}></div>
        <div className="relative bg-white rounded-2xl shadow-2xl w-11/12 max-w-3xl overflow-hidden animate-fadeIn transform transition-transform duration-300">
          <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Lenguaje de señas - Abecedario</h3>
            <button className="p-2 rounded-lg hover:bg-gray-100 active:scale-95 transition-transform" aria-label="Cerrar" onClick={() => setIsSignsOpen(false)}>
              <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/></svg>
            </button>
          </div>
          <div className="p-4 bg-gray-50 max-h-[80vh] flex flex-col items-center">
            <div className="flex items-center gap-2 mb-3">
              <button
                className="px-3 py-1.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 active:scale-95"
                onClick={() => setSignsZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(2)))}
              >
                -
              </button>
              <button
                className="px-3 py-1.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 active:scale-95"
                onClick={() => setSignsZoom((z) => Math.min(2, +(z + 0.1).toFixed(2)))}
              >
                +
              </button>
              <button
                className="px-3 py-1.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 active:scale-95"
                onClick={() => { setSignsZoom(1); setSignsOffset({ x: 0, y: 0 }); }}
              >
                Reset
              </button>
              <span className="text-xs text-gray-500 ml-1">{Math.round(signsZoom * 100)}%</span>
            </div>
            <div
              ref={signsContainerRef}
              onWheel={handleWheelZoom}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={endPan}
              onMouseLeave={endPan}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              className={`w-full max-h-[65vh] overflow-hidden rounded-xl shadow-md bg-white flex items-center justify-center select-none ${isPanning ? 'cursor-grabbing' : 'cursor-grab'}`}
            >
              <img 
                src={abecedarioImg}
                alt="Abecedario en lenguaje de señas" 
                className="select-none pointer-events-none"
                style={{ transform: `translate(${signsOffset.x}px, ${signsOffset.y}px) scale(${signsZoom})`, transformOrigin: 'center center', transition: 'transform 120ms ease' }}
              />
            </div>
            <p className="mt-3 text-xs text-gray-500">Referencia visual del abecedario en lenguaje de señas.</p>
          </div>
        </div>
      </div>
    )}
    </>
  );
};

export default CameraPage;
