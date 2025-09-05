import React, { useState, useRef, useEffect } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

const TwoDots = ({ fontSize = 24, color = "currentColor", ...props }) => {
  const aspectRatio = 12 / 24; // viewBox width / height
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 12 24"
      height={fontSize}
      width={fontSize * aspectRatio} // width yükseklik ile orantılı
      fill={color}
      {...props}
    >
      <circle cx="6" cy="8" r="2" />
      <circle cx="6" cy="16" r="2" />
    </svg>
  );
};

export default function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [clock, setClock] = useState(new Date());
  const intervalRef = useRef(null);

  // Kronometre
  const startStopwatch = () => {
    if (!isRunning) {
      setIsRunning(true);
      const startTime = Date.now() - time;
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTime);
      }, 100);
    }
  };

  const pauseStopwatch = () => {
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const resetStopwatch = () => {
    setIsRunning(false);
    setTime(0);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  // Boşluk tuşu ile başlat/durdur
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space") {
        e.preventDefault(); // sayfa kaymasını engelle
        if (isRunning) pauseStopwatch();
        else startStopwatch();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning, time]);

  const formatTime = (timeInMs) => {
    const totalSeconds = Math.floor(timeInMs / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return (
      <span className="flex items-center justify-center">
        <span>{hours.toString().padStart(2, "0")}</span>
        <TwoDots fontSize={128} />
        <span>{minutes.toString().padStart(2, "0")}</span>
        <TwoDots fontSize={128} />
        <span>{seconds.toString().padStart(2, "0")}</span>
      </span>
    );
  };

  // Canlı saat
  useEffect(() => {
    const timer = setInterval(() => {
      setClock(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatClock = (date) => {
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return (
      <span className="flex items-center justify-center">
        <span>{hours}</span>
        <TwoDots fontSize={48} />
        <span>{minutes}</span>
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#131312] flex flex-col items-center justify-center p-8">
      {/* Canlı Saat */}
      <div className="mb-8 text-4xl md:text-6xl font-mono font-light text-gray-200">
        {formatClock(clock)}
      </div>

      {/* Kronometre */}
      <div className="mb-12">
        <div
          style={{ fontSize: 192, lineHeight: 1 }}
          className="md:text-[9rem] font-mono font-semibold text-gray-100 tracking-wider"
        >
          {formatTime(time)}
        </div>
      </div>

      {/* Kontrol Butonları */}
      <div className="flex items-center gap-6">
        {!isRunning ? (
          <button
            onClick={startStopwatch}
            className="w-16 h-16 rounded-full bg-zinc-800 hover:bg-zinc-700 transition-all duration-200 flex items-center justify-center group active:scale-95 focus:outline-none"
          >
            <Play className="w-6 h-6 text-gray-200 group-hover:scale-110 transition-transform" />
          </button>
        ) : (
          <button
            onClick={pauseStopwatch}
            className="w-16 h-16 rounded-full bg-zinc-800 hover:bg-zinc-700 transition-all duration-200 flex items-center justify-center group active:scale-95 focus:outline-none"
          >
            <Pause className="w-6 h-6 text-gray-200 group-hover:scale-110 transition-transform" />
          </button>
        )}

        <button
          onClick={resetStopwatch}
          className="w-16 h-16 rounded-full bg-zinc-800 hover:bg-zinc-700 transition-all duration-200 flex items-center justify-center group active:scale-95 focus:outline-none"
        >
          <RotateCcw className="w-6 h-6 text-gray-200 group-hover:scale-110 transition-transform" />
        </button>
      </div>
    </div>
  );
}
