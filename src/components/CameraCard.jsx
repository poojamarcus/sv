import React, { useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Volume2, RotateCcw, AlertTriangle } from 'lucide-react';

export default function CameraCard({ 
  onGestureDetected, 
  onNoHandDetected, 
  onReset, 
  onSpeakAgain, 
  isHandDetected 
}) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isCameraRunning, setIsCameraRunning] = useState(false);
  const [error, setError] = useState('');
  
  const handsRef = useRef(null);
  const cameraInstanceRef = useRef(null);

  // Initialize MediaPipe Hands on component mount
  useEffect(() => {
    if (typeof window === 'undefined' || !window.Hands) {
      setError('MediaPipe Hands library failed to load. Please check your internet connection.');
      return;
    }

    try {
      const hands = new window.Hands({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
      });

      hands.setOptions({
        maxNumHands: 1, // Only process the first detected hand
        modelComplexity: 1,
        minDetectionConfidence: 0.6,
        minTrackingConfidence: 0.6
      });

      hands.onResults((results) => {
        const canvasElement = canvasRef.current;
        if (!canvasElement) return;
        const canvasCtx = canvasElement.getContext('2d');
        if (!canvasCtx) return;

        canvasCtx.save();
        canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

        // Draw camera image inside canvas
        canvasCtx.drawImage(results.image, 0, 0, canvasElement.width, canvasElement.height);

        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
          const landmarks = results.multiHandLandmarks[0];

          // Draw hand skeleton links and connectors
          if (window.drawConnectors && window.HAND_CONNECTIONS) {
            window.drawConnectors(canvasCtx, landmarks, window.HAND_CONNECTIONS, {
              color: '#ea580c', // Theme accent orange for skeleton lines
              lineWidth: 3
            });
          }

          // Draw joint nodes
          if (window.drawLandmarks) {
            window.drawLandmarks(canvasCtx, landmarks, {
              color: '#1e3a8a', // Dark blue for joint nodes
              lineWidth: 1,
              radius: 4
            });
          }

          // Call parent handler
          onGestureDetected(landmarks);
        } else {
          // No hand in coordinate region
          onNoHandDetected();
        }
        canvasCtx.restore();
      });

      handsRef.current = hands;
    } catch (e) {
      console.error('Failed to initialize MediaPipe Hands', e);
      setError('Could not initialize gesture modules.');
    }

    // Cleanup on unmount
    return () => {
      cleanupCamera();
    };
  }, []);

  // Request webcam stream and start MediaPipe tracking looping
  const startCamera = async () => {
    setError('');
    
    if (!handsRef.current) {
      setError('Gesture recognition system is not ready yet.');
      return;
    }

    try {
      // First explicitly query permission and obtain stream
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 }
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }

      setIsCameraRunning(true);

      // Start MediaPipe camera wrapper loop
      if (window.Camera && videoRef.current) {
        const camera = new window.Camera(videoRef.current, {
          onFrame: async () => {
            if (videoRef.current && videoRef.current.srcObject) {
              await handsRef.current.send({ image: videoRef.current });
            }
          },
          width: 640,
          height: 480
        });
        
        cameraInstanceRef.current = camera;
        camera.start();
      } else {
        setError('Camera services failed to initialize.');
      }
    } catch (err) {
      console.error('Camera Access Error:', err);
      setIsCameraRunning(false);
      setError('Camera permission is required to use Silent Voice.');
    }
  };

  // Halt camera, stop active media tracks, reset states
  const cleanupCamera = () => {
    setIsCameraRunning(false);
    
    if (cameraInstanceRef.current) {
      try {
        cameraInstanceRef.current.stop();
      } catch (e) {
        console.warn('Error stopping camera instance:', e);
      }
      cameraInstanceRef.current = null;
    }

    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }

    // Erase canvas
    const canvasElement = canvasRef.current;
    if (canvasElement) {
      const ctx = canvasElement.getContext('2d');
      ctx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    }

    onReset();
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft flex flex-col space-y-6">
      
      {/* Visual Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="text-sm font-bold text-primary flex items-center">
          <Camera size={16} className="mr-1.5 text-accent" />
          Live Industrial Camera Feed
        </h3>
        
        {/* Status Indicator */}
        <div className="flex items-center space-x-1.5">
          <span className={`h-2.5 w-2.5 rounded-full ${
            isCameraRunning 
              ? isHandDetected 
                ? 'bg-green-500 animate-ping' 
                : 'bg-green-500' 
              : 'bg-slate-300'
          }`}></span>
          <span className="text-xs font-semibold text-slate-500">
            {isCameraRunning ? (isHandDetected ? 'Hand Detected' : 'No Hand') : 'Offline'}
          </span>
        </div>
      </div>

      {/* Frame / Error Output Overlay Container */}
      <div className="relative aspect-video w-full max-w-2xl mx-auto overflow-hidden bg-slate-900 rounded-xl border border-slate-700 shadow-inner flex items-center justify-center">
        {/* Hidden HTML Video element to seed frames into MediaPipe */}
        <video 
          ref={videoRef} 
          className="hidden" 
          muted 
          playsInline
        />

        {/* Canvas that renders the camera feed with overlaid skeleton coordinates */}
        <canvas 
          ref={canvasRef} 
          width="640" 
          height="480" 
          className="w-full h-full object-cover"
        />

        {/* Overlay for Offlines */}
        {!isCameraRunning && !error && (
          <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center text-slate-400 p-4">
            <CameraOff size={48} className="text-slate-600 mb-2 stroke-[1.5]" />
            <p className="font-bold text-sm tracking-tight text-slate-200">Camera Feed is Offline</p>
            <p className="text-xs text-slate-500 mt-1 max-w-xs text-center leading-relaxed">
              Click the "Start Camera" action below to request device camera permission.
            </p>
          </div>
        )}

        {/* Overlay for Permission Errors */}
        {error && (
          <div className="absolute inset-0 bg-red-950/90 flex flex-col items-center justify-center text-red-200 p-6 text-center animate-fade-in">
            <AlertTriangle size={48} className="text-rose-500 mb-2.5 animate-bounce" />
            <p className="font-extrabold text-sm tracking-tight text-white mb-2">Camera Access Failure</p>
            <p className="text-xs text-rose-300 max-w-sm leading-relaxed">
              {error}
            </p>
            <button 
              onClick={startCamera}
              className="mt-4 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-lg transition-colors shadow-sm"
            >
              Request Access Again
            </button>
          </div>
        )}
      </div>

      {/* Industrial Button Controls Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto w-full pt-2">
        {/* Start button */}
        <button
          onClick={startCamera}
          disabled={isCameraRunning}
          className={`flex items-center justify-center space-x-1.5 font-sans font-bold text-sm text-white px-4 py-2.5 rounded-lg shadow-sm transition-all duration-200 ${
            isCameraRunning
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
              : 'bg-accent hover:bg-accent-hover text-white shadow-soft active:scale-[0.98]'
          }`}
        >
          <Camera size={16} />
          <span>Start Camera</span>
        </button>

        {/* Stop button */}
        <button
          onClick={cleanupCamera}
          disabled={!isCameraRunning}
          className={`flex items-center justify-center space-x-1.5 font-sans font-bold text-sm px-4 py-2.5 rounded-lg border transition-all duration-200 ${
            !isCameraRunning
              ? 'bg-slate-50 border-slate-200 text-slate-300 cursor-not-allowed'
              : 'bg-white border-rose-300 text-rose-600 hover:bg-rose-50 hover:border-rose-400 shadow-sm active:scale-[0.98]'
          }`}
        >
          <CameraOff size={16} />
          <span>Stop Camera</span>
        </button>

        {/* Speak Again button */}
        <button
          onClick={onSpeakAgain}
          className="flex items-center justify-center space-x-1.5 font-sans font-bold text-sm bg-primary hover:bg-primary-dark text-white px-4 py-2.5 rounded-lg shadow-soft transition-all duration-200 active:scale-[0.98]"
        >
          <Volume2 size={16} />
          <span>Speak Again</span>
        </button>

        {/* Reset button */}
        <button
          onClick={onReset}
          className="flex items-center justify-center space-x-1.5 font-sans font-bold text-sm bg-white border border-slate-350 text-slate-700 hover:bg-slate-50 px-4 py-2.5 rounded-lg shadow-sm transition-all duration-200 active:scale-[0.98]"
        >
          <RotateCcw size={16} />
          <span>Reset</span>
        </button>
      </div>

    </div>
  );
}
