import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Coffee } from "lucide-react";

const PRESET_TIMES = [15, 25, 45, 60];
const BREAK_INTERVAL = 45 * 60; // 45 min in seconds

function FocusTimer({ onSessionComplete }) {
  const [selectedMinutes, setSelectedMinutes] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [showBreakModal, setShowBreakModal] = useState(false);
  const [totalElapsed, setTotalElapsed] = useState(0);
  const intervalRef = useRef(null);

  const totalSeconds = selectedMinutes * 60;
  const progressPercent = ((totalSeconds - timeLeft) / totalSeconds) * 100;

  // Format time — 25:00 jaisa
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  // Timer logic
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            onSessionComplete && onSessionComplete(selectedMinutes);
            return 0;
          }
          return prev - 1;
        });

        setTotalElapsed((prev) => {
          const newElapsed = prev + 1;
          // Har 45 min baad break reminder
          if (newElapsed % BREAK_INTERVAL === 0) {
            setShowBreakModal(true);
            clearInterval(intervalRef.current);
            setIsRunning(false);
          }
          return newElapsed;
        });
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
  };

  const handleReset = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
    setTimeLeft(selectedMinutes * 60);
  };

  const handlePresetSelect = (minutes) => {
    if (!isRunning) {
      setSelectedMinutes(minutes);
      setTimeLeft(minutes * 60);
    }
  };

  const handleBreakDone = () => {
    setShowBreakModal(false);
    setIsRunning(true);
  };

  return (
    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 mb-6">

      {/* Break Reminder Modal */}
      {showBreakModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="bg-[#1A1525] border border-white/10 rounded-2xl p-8 max-w-sm w-full text-center">
            <p className="text-4xl mb-4">💧</p>
            <h2 className="text-white text-xl font-medium mb-2">
              Break Time!
            </h2>
            <p className="text-gray-400 text-sm mb-2">
              You've been studying for 45 minutes — great work!
            </p>
            <ul className="text-gray-300 text-sm mb-6 flex flex-col gap-2">
              <li>💧 Drink a glass of water</li>
              <li>👀 Look away from screen (20-20-20 rule)</li>
              <li>🧘 Stretch your back and shoulders</li>
            </ul>
            <button
              onClick={handleBreakDone}
              className="bg-[#7F77DD] text-white px-6 py-2.5 rounded-lg font-medium w-full"
            >
              I'm refreshed — Resume Study!
            </button>
          </div>
        </div>
      )}

      <h2 className="text-white font-medium mb-4">Focus Timer</h2>

      {/* Preset time buttons */}
      <div className="flex gap-2 mb-6">
        {PRESET_TIMES.map((min) => (
          <button
            key={min}
            onClick={() => handlePresetSelect(min)}
            disabled={isRunning}
            className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
              selectedMinutes === min
                ? "bg-[#7F77DD] text-white border-[#7F77DD]"
                : "bg-white/[0.03] text-gray-400 border-white/10"
            } ${isRunning ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {min} min
          </button>
        ))}
      </div>

      {/* Timer circle */}
      <div className="flex justify-center mb-6">
        <div className="relative">
          <svg width="180" height="180" viewBox="0 0 180 180">
            <circle
              cx="90" cy="90" r="75"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="10"
            />
            <circle
              cx="90" cy="90" r="75"
              fill="none"
              stroke={timeLeft === 0 ? "#4ade80" : "#7F77DD"}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 75}`}
              strokeDashoffset={`${2 * Math.PI * 75 * (1 - progressPercent / 100)}`}
              transform="rotate(-90 90 90)"
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-white text-4xl font-medium">
              {formatTime(timeLeft)}
            </p>
            <p className="text-gray-500 text-xs mt-1">
              {isRunning ? "Focus mode 🎯" : timeLeft === 0 ? "Complete! 🎉" : "Ready"}
            </p>
          </div>
        </div>
      </div>

      {/* Control buttons */}
      <div className="flex justify-center gap-4">
        <button
          onClick={handleReset}
          className="w-10 h-10 rounded-full bg-white/[0.05] flex items-center justify-center"
        >
          <RotateCcw size={16} color="#6B7280" />
        </button>

        <button
          onClick={isRunning ? handlePause : handleStart}
          className="w-14 h-14 rounded-full bg-[#7F77DD] flex items-center justify-center"
        >
          {isRunning
            ? <Pause size={20} color="white" />
            : <Play size={20} color="white" />
          }
        </button>

        <button
          onClick={() => setShowBreakModal(true)}
          className="w-10 h-10 rounded-full bg-white/[0.05] flex items-center justify-center"
        >
          <Coffee size={16} color="#6B7280" />
        </button>
      </div>

      {/* Total time today */}
      <p className="text-gray-500 text-xs text-center mt-4">
        Today: {Math.floor(totalElapsed / 60)} min studied
      </p>
    </div>
  );
}

export default FocusTimer;