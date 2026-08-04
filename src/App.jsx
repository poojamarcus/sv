import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CameraCard from './components/CameraCard';
import CommandCard from './components/CommandCard';
import HistoryCard from './components/HistoryCard';
import SupportedGestures from './components/SupportedGestures';
import Footer from './components/Footer';
import { recognizeGesture } from './utils/gestureRecognizer';
import { speak, stopSpeaking } from './utils/tts';
import { Play, Hand, Volume2, Shield } from 'lucide-react';

export default function App() {
  const [mode, setMode] = useState('home'); // 'home' | 'camera'
  
  // Real-time camera states
  const [currentGesture, setCurrentGesture] = useState('Waiting...');
  const [confidence, setConfidence] = useState(0);
  const [isHandDetected, setIsHandDetected] = useState(false);
  
  // Historical session states synced to Local Storage
  const [lastCommand, setLastCommand] = useState('');
  const [lastTime, setLastTime] = useState('');

  // Load from local storage on mount
  useEffect(() => {
    const savedCommand = localStorage.getItem('silent_voice_last_command');
    const savedTime = localStorage.getItem('silent_voice_last_time');
    if (savedCommand) setLastCommand(savedCommand);
    if (savedTime) setLastTime(savedTime);
  }, []);

  // When a hand coordinates frame is analyzed by MediaPipe
  const handleGestureDetected = (landmarks) => {
    setIsHandDetected(true);
    const { gesture, confidence: score } = recognizeGesture(landmarks);
    
    // Update live state
    setCurrentGesture(gesture);
    setConfidence(score);

    // If a valid command has been detected (other than Waiting) and is DIFFERENT from last detected
    if (gesture !== 'Waiting...' && gesture !== lastCommand) {
      const now = new Date();
      const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      setLastCommand(gesture);
      setLastTime(timeString);
      
      // Save state to Local Storage
      localStorage.setItem('silent_voice_last_command', gesture);
      localStorage.setItem('silent_voice_last_time', timeString);
      
      // Convert gesture command to Speech output
      speak(gesture);
    }
  };

  // Called when no hand is in camera range
  const handleNoHandDetected = () => {
    setIsHandDetected(false);
    setCurrentGesture('Waiting...');
    setConfidence(0);
  };

  // Reset current commands
  const handleReset = () => {
    setCurrentGesture('Waiting...');
    setConfidence(0);
    stopSpeaking();
  };

  // Speaks the last command cached
  const handleSpeakAgain = () => {
    if (lastCommand) {
      speak(lastCommand);
    }
  };

  if (mode === 'home') {
    return (
      <div className="min-h-screen bg-white flex flex-col justify-between font-sans">
        {/* Decorative Grid Top Bar */}
        <div className="h-2 bg-gradient-to-r from-primary to-accent"></div>
        
        <main className="flex-grow flex items-center justify-center p-4">
          <div className="max-w-xl w-full text-center space-y-8 animate-fade-in">
            {/* Logo and Icon Graphic */}
            <div className="flex justify-center">
              <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10 shadow-soft flex items-center justify-center relative">
                <div className="absolute -top-1.5 -right-1.5 h-3.5 w-3.5 bg-green-500 rounded-full border-2 border-white animate-ping"></div>
                <div className="absolute -top-1.5 -right-1.5 h-3.5 w-3.5 bg-green-500 rounded-full border-2 border-white"></div>
                <Hand size={56} className="text-primary stroke-[2.5]" />
              </div>
            </div>

            {/* Typography Section */}
            <div className="space-y-3">
              <h1 className="text-5xl font-sans font-extrabold tracking-tight text-primary">
                Silent Voice
              </h1>
              <p className="text-lg font-bold text-slate-500 uppercase tracking-widest text-[14px]">
                Communicate Using Hand Gestures
              </p>
            </div>

            {/* Start Button */}
            <div className="flex justify-center">
              <button 
                onClick={() => setMode('camera')}
                className="group flex items-center space-x-2 bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-xl shadow-soft font-bold text-base transition-all duration-300 transform active:scale-95"
              >
                <span>Start Communication</span>
                <Play size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Application Info Footer */}
            <div className="max-w-md mx-auto pt-6 border-t border-slate-100">
              <div className="flex items-center justify-center space-x-2 text-slate-400 mb-2">
                <Shield size={16} className="text-primary" />
                <span className="text-xs uppercase font-extrabold tracking-wider">Prototype Statement</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed font-medium">
                Silent Voice helps workers communicate safely in noisy industrial environments using real-time hand gesture recognition.
              </p>
            </div>
          </div>
        </main>

        <footer className="py-6 text-center text-xs text-slate-400 font-medium">
          Silent Voice Industrial Prototype &bull; Internship Project
        </footer>
      </div>
    );
  }

  // Camera Page View
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      <div>
        <Navbar />
        
        <main className="max-w-6xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
          {/* Main workspace layout grid: Camera preview on left, command outputs on right */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* 2/3 Width - Camera feed component */}
            <div className="lg:col-span-2">
              <CameraCard 
                onGestureDetected={handleGestureDetected}
                onNoHandDetected={handleNoHandDetected}
                onReset={handleReset}
                onSpeakAgain={handleSpeakAgain}
                isHandDetected={isHandDetected}
              />
            </div>
            
            {/* 1/3 Width - Real-time statistics + log history cards */}
            <div className="space-y-6 flex flex-col justify-between h-full">
              <CommandCard 
                command={currentGesture}
                confidence={confidence}
              />
              
              <HistoryCard 
                lastCommand={lastCommand}
                lastTime={lastTime}
              />

              {/* Home Return Button */}
              <button
                onClick={() => {
                  stopSpeaking();
                  setMode('home');
                }}
                className="w-full text-center py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition-colors border border-slate-200"
              >
                Return to Home Screen
              </button>
            </div>
          </div>

          {/* Reference panel of five cards details */}
          <SupportedGestures />
        </main>
      </div>

      <Footer />
    </div>
  );
}
