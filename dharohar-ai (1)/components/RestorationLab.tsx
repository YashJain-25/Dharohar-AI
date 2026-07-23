import React, { useState, useRef, useEffect } from 'react';
import { Loader2, History, Wand2, Info, CloudUpload, Camera, X, RotateCcw } from 'lucide-react';
import BeforeAfterSlider from './BeforeAfterSlider';
import HistorySection from './HistorySection';
import { AppState, RestorationResult } from '../types';
import { analyzeAndRestore, generateRestoredImage } from '../services/geminiService';
import { api } from '../services/backend';

const RestorationLab: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [result, setResult] = useState<RestorationResult | null>(null);
  const [history, setHistory] = useState<RestorationResult[]>([]);
  const [statusText, setStatusText] = useState("");
  const [isCameraActive, setIsCameraActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fetchHistory = async () => {
      const userHistory = await api.restorations.getHistory('guest-user');
      setHistory(userHistory);
    };
    fetchHistory();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Could not access camera. Please ensure you have granted permissions.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg');
      const base64 = dataUrl.split(',')[1];
      
      stopCamera();
      processImage(base64, dataUrl);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64 = (e.target?.result as string).split(',')[1];
      const previewUrl = e.target?.result as string;
      processImage(base64, previewUrl);
    };
    reader.readAsDataURL(file);
  };

  const processImage = async (base64: string, previewUrl: string) => {
    setState(AppState.UPLOADING);
    setStatusText("Uploading and prepping image...");

    try {
      setState(AppState.PROCESSING);
      setStatusText("AI Agent analyzing architectural style...");
      
      const analysis = await analyzeAndRestore(base64);
      setStatusText("Reconstructing 3D textures and lighting...");
      
      const restoredImageUrl = await generateRestoredImage(base64, analysis.style);

      const newResult: RestorationResult = {
        id: Date.now().toString(),
        originalUrl: previewUrl,
        restoredUrl: restoredImageUrl,
        history: analysis.history,
        architecturalStyle: analysis.style,
        era: analysis.era,
        timestamp: Date.now()
      };

      setStatusText("Syncing with historical vault...");
      const savedResult = await api.restorations.save('guest-user', newResult);

      setResult(savedResult);
      
      const updatedHistory = await api.restorations.getHistory('guest-user');
      setHistory(updatedHistory);
      
      setState(AppState.RESULT);
    } catch (error) {
      console.error(error);
      setState(AppState.ERROR);
    }
  };

  const reset = () => {
    setState(AppState.IDLE);
    setResult(null);
    setIsCameraActive(false);
  };

  const selectFromHistory = (item: RestorationResult) => {
    setResult(item);
    setState(AppState.RESULT);
    window.scrollTo({ top: document.getElementById('lab-content')?.offsetTop || 0, behavior: 'smooth' });
  };

  return (
    <section id="lab" className="py-24 px-6 max-w-6xl mx-auto scroll-mt-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Start Restoration</h2>
        <p className="text-slate-400 font-normal">Our AI engine is ready. Upload or snap a photo of an ancient site.</p>
      </div>

      <div id="lab-content" className="glass rounded-[2rem] p-8 md:p-12 border border-white/10 shadow-2xl relative min-h-[500px]">
        {state === AppState.IDLE && (
          <div className="space-y-8 animate-in fade-in duration-500">
            {!isCameraActive ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Upload Option */}
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-white/10 hover:border-amber-500/60 rounded-3xl p-12 flex flex-col items-center justify-center gap-6 cursor-pointer transition-all bg-white/5 group h-full"
                >
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <CloudUpload className="w-8 h-8 text-slate-400 group-hover:text-amber-500 transition-colors" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold mb-1">Upload Image</h3>
                    <p className="text-slate-500 text-sm font-normal">JPG, PNG or HEIC</p>
                  </div>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleFileUpload}
                  />
                </div>

                {/* Camera Option */}
                <div 
                  onClick={startCamera}
                  className="border-2 border-dashed border-amber-500/20 hover:border-amber-500/60 rounded-3xl p-12 flex flex-col items-center justify-center gap-6 cursor-pointer transition-all bg-amber-500/5 group h-full"
                >
                  <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Camera className="w-8 h-8 text-amber-500" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold mb-1">Take Photo</h3>
                    <p className="text-slate-500 text-sm font-normal">Use your device camera</p>
                  </div>
                </div>
              </div>
            ) : (
              /* Camera Viewfinder */
              <div className="relative rounded-3xl overflow-hidden aspect-video bg-black border border-amber-500/30 shadow-2xl animate-in zoom-in duration-300">
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  className="w-full h-full object-cover"
                />
                <canvas ref={canvasRef} className="hidden" />
                
                <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1 bg-black/60 backdrop-blur rounded-full">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white">Live Lens</span>
                </div>

                <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center gap-6">
                  <button 
                    onClick={stopCamera}
                    className="p-4 bg-white/10 hover:bg-white/20 backdrop-blur rounded-full text-white transition-all border border-white/20"
                  >
                    <X className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={capturePhoto}
                    className="w-20 h-20 bg-amber-500 hover:bg-amber-400 rounded-full flex items-center justify-center text-slate-900 shadow-2xl hover:scale-105 active:scale-95 transition-all border-8 border-white/20"
                  >
                    <Camera className="w-8 h-8" />
                  </button>
                  <button 
                    className="p-4 bg-white/10 hover:bg-white/20 backdrop-blur rounded-full text-white transition-all border border-white/20 opacity-50 cursor-not-allowed"
                    disabled
                  >
                    <RotateCcw className="w-6 h-6" />
                  </button>
                </div>
              </div>
            )}
            
            <HistorySection history={history} onSelect={selectFromHistory} />
          </div>
        )}

        {(state === AppState.UPLOADING || state === AppState.PROCESSING) && (
          <div className="flex flex-col items-center justify-center py-20 gap-8 animate-in zoom-in duration-300">
            <div className="relative">
              <Loader2 className="w-24 h-24 text-amber-500 animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Wand2 className="w-8 h-8 text-amber-500" />
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-2 animate-pulse text-amber-500 font-normal">{statusText}</h3>
              <p className="text-slate-400 italic font-normal text-sm">Processing with Dharohar AI Neural Engine...</p>
            </div>
          </div>
        )}

        {state === AppState.RESULT && result && (
          <div className="space-y-12 animate-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <BeforeAfterSlider 
                  before={result.originalUrl} 
                  after={result.restoredUrl} 
                />
              </div>
              
              <div className="space-y-6">
                <div className="glass rounded-2xl p-6 border border-amber-500/20 shadow-lg">
                  <div className="flex items-center gap-2 mb-4 text-amber-500">
                    <Info className="w-5 h-5" />
                    <span className="font-bold uppercase tracking-wider text-xs">AI Heritage Data</span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs text-slate-500 uppercase font-bold mb-1">Architectural Style</label>
                      <p className="text-lg font-semibold text-slate-200">{result.architecturalStyle}</p>
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 uppercase font-bold mb-1">Estimated Era</label>
                      <p className="text-lg font-semibold text-slate-200">{result.era}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <button className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-xl gold-glow">
                    Save to Local Vault
                  </button>
                  <button 
                    onClick={reset}
                    className="w-full py-4 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold border border-white/10 transition-all"
                  >
                    Restore Another Photo
                  </button>
                </div>
              </div>
            </div>

            <div className="glass rounded-3xl p-8 border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <History className="w-32 h-32 text-amber-500" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
                    <History className="w-6 h-6 text-amber-500" />
                  </div>
                  <h3 className="text-3xl font-bold serif">Historical Context</h3>
                </div>
                <div className="prose prose-invert max-w-none">
                  <p className="text-xl leading-relaxed text-slate-300 italic font-normal">
                    "{result.history}"
                  </p>
                </div>
              </div>
            </div>
            
            <HistorySection history={history} onSelect={selectFromHistory} />
          </div>
        )}
      </div>
    </section>
  );
};

export default RestorationLab;