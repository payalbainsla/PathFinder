import { useState, useEffect, useRef } from "react";
import { useUser } from "../../context/UserContext";
import { mockQuestions } from "../../data/interviewData";
import { Trophy, Clock, ArrowRight, SkipForward, Send } from "lucide-react";

function MockInterview() {
  const { user } = useUser();
  const [screen, setScreen] = useState("setup");
  const [interviewType, setInterviewType] = useState("hr");
  const [qCount, setQCount] = useState(5);
  const [currentQuestions, setCurrentQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [scores, setScores] = useState([]);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => setSeconds(s => s + 1), 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  const formatTime = (s) => {
    const m = Math.floor(s / 60).toString().padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  };

  const getQuestions = () => {
    const fieldId = user.selectedRoadmap?.id || "java-backend";
    if (interviewType === "hr") return mockQuestions.hr.slice(0, qCount);
    if (interviewType === "technical") {
      const techQs = mockQuestions.technical[fieldId] || mockQuestions.technical["java-backend"];
      return techQs.slice(0, qCount);
    }
    const techQs = mockQuestions.technical[fieldId] || mockQuestions.technical["java-backend"];
    return [...mockQuestions.hr.slice(0, 3), ...techQs.slice(0, 2)].slice(0, qCount);
  };

  const startInterview = () => {
    const qs = getQuestions();
    setCurrentQuestions(qs);
    setCurrentIndex(0);
    setScores([]);
    setSeconds(0);
    setAnswer("");
    setFeedback(null);
    setIsRunning(true);
    setScreen("interview");
  };

  const submitAnswer = () => {
    if (!answer.trim()) return;
    const score = answer.length > 150 ? 4 : answer.length > 80 ? 3 : 2;
    const q = currentQuestions[currentIndex];
    const fb = answer.length > 150
      ? `Good detailed response! ${q.feedback[0]}. ${q.feedback[1]}.`
      : `Your answer could be more detailed. ${q.feedback[1]}. ${q.feedback[2]}.`;
    setScores(prev => [...prev, score]);
    setFeedback({ text: fb, score });
  };

  const nextQuestion = () => {
    if (currentIndex + 1 >= currentQuestions.length) {
      setIsRunning(false);
      clearInterval(timerRef.current);
      setScreen("result");
    } else {
      setCurrentIndex(prev => prev + 1);
      setAnswer("");
      setFeedback(null);
    }
  };

  const skipQuestion = () => {
    setScores(prev => [...prev, 0]);
    nextQuestion();
  };

  const resetInterview = () => {
    clearInterval(timerRef.current);
    setScreen("setup");
    setIsRunning(false);
    setSeconds(0);
    setScores([]);
    setFeedback(null);
    setAnswer("");
  };

  const avgScore = scores.length
    ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 25)
    : 0;

  // SETUP SCREEN
  if (screen === "setup") {
    return (
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#7F77DD]/15 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy size={28} color="#AFA9EC" />
          </div>
          <h2 className="text-white text-xl font-medium mb-2">Mock Interview</h2>
          <p className="text-gray-400 text-sm">
            Practice with AI — just like a real interview
          </p>
        </div>

        <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 mb-4">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-gray-400 text-xs block mb-2">Interview type</label>
              <select
                value={interviewType}
                onChange={(e) => setInterviewType(e.target.value)}
                className="w-full bg-[#0F0B1A] text-white border border-white/10 rounded-lg px-3 py-2 text-sm"
              >
                <option value="hr">HR Round</option>
                <option value="technical">Technical Round</option>
                <option value="mixed">Mixed (HR + Technical)</option>
              </select>
            </div>
            <div>
              <label className="text-gray-400 text-xs block mb-2">Questions</label>
              <select
                value={qCount}
                onChange={(e) => setQCount(Number(e.target.value))}
                className="w-full bg-[#0F0B1A] text-white border border-white/10 rounded-lg px-3 py-2 text-sm"
              >
                <option value={5}>5 questions (~10 min)</option>
                <option value={7}>7 questions (~15 min)</option>
              </select>
            </div>
          </div>

          {user.selectedRoadmap && (
            <div className="bg-[#7F77DD]/10 border border-[#7F77DD]/20 rounded-lg p-3 mb-4">
              <p className="text-[#AFA9EC] text-xs">
                ✨ Technical questions will be from your roadmap: <strong>{user.selectedRoadmap.title}</strong>
              </p>
            </div>
          )}

          <div className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-3 mb-4">
            <p className="text-gray-400 text-xs font-medium mb-2">How it works:</p>
            <div className="flex flex-col gap-1.5">
              {["AI asks questions one by one", "Type your answer and submit", "Get instant feedback on each answer", "See your overall score at the end"].map((tip, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-[#AFA9EC] text-xs">{i + 1}.</span>
                  <p className="text-gray-400 text-xs">{tip}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={startInterview}
            className="w-full bg-[#7F77DD] text-white py-3 rounded-lg font-medium"
          >
            Start Interview
          </button>
        </div>
      </div>
    );
  }

  // INTERVIEW SCREEN
  if (screen === "interview") {
    const currentQ = currentQuestions[currentIndex];
    const progress = ((currentIndex) / currentQuestions.length) * 100;

    return (
      <div className="max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-gray-400 text-xs">Live interview</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white/[0.05] border border-white/10 rounded-lg px-3 py-1.5 flex items-center gap-2">
              <Clock size={14} color="#6B7280" />
              <span className="text-white text-sm font-mono">{formatTime(seconds)}</span>
            </div>
            <span className="text-gray-400 text-sm">Q{currentIndex + 1} of {currentQuestions.length}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-white/10 rounded-full h-1.5 mb-6">
          <div className="bg-[#7F77DD] h-1.5 rounded-full transition-all" style={{ width: `${progress}%` }} />
        </div>

        {/* AI + Question */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-[#7F77DD]/15 rounded-full flex items-center justify-center mb-3">
              <span className="text-2xl">🤖</span>
            </div>
            <p className="text-white text-xs font-medium mb-1">PathFinder AI</p>
            <p className="text-gray-500 text-xs mb-3">Interviewer</p>
            <div className={`text-xs px-2 py-1 rounded-full ${feedback ? "bg-yellow-500/10 text-yellow-400" : "bg-green-500/10 text-green-400"}`}>
              {feedback ? "Reviewing..." : "Asking..."}
            </div>
          </div>

          <div className="col-span-2 bg-white/[0.03] border border-white/10 rounded-xl p-5">
            <p className="text-gray-500 text-xs mb-3">QUESTION</p>
            <p className="text-white text-sm leading-relaxed mb-4">{currentQ.q}</p>
            <div className="bg-[#7F77DD]/10 border border-[#7F77DD]/20 rounded-lg p-3">
              <p className="text-[#AFA9EC] text-xs font-medium mb-1">💡 Tip</p>
              <p className="text-gray-400 text-xs">{currentQ.tip}</p>
            </div>
          </div>
        </div>

        {/* Answer */}
        <div className="bg-white/[0.03] border border-white/10 rounded-xl p-5 mb-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-gray-400 text-xs">YOUR ANSWER</p>
            <span className="text-gray-600 text-xs">{answer.length}/500</span>
          </div>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            disabled={!!feedback}
            maxLength={500}
            rows={5}
            placeholder="Type your answer here... Take your time, think it through."
            className="w-full bg-[#0F0B1A] text-white border border-white/10 rounded-lg px-4 py-3 text-sm resize-none outline-none focus:border-[#7F77DD]/50 placeholder:text-gray-600 disabled:opacity-60"
          />
        </div>

        {/* Feedback */}
        {feedback && (
          <div className={`border rounded-xl p-4 mb-4 ${feedback.score >= 4 ? "bg-green-500/5 border-green-500/20" : feedback.score === 3 ? "bg-yellow-500/5 border-yellow-500/20" : "bg-red-500/5 border-red-500/20"}`}>
            <div className="flex items-center justify-between mb-2">
              <p className="text-white text-sm font-medium">
                {feedback.score >= 4 ? "✅ Excellent!" : feedback.score === 3 ? "👍 Good" : "💪 Needs improvement"}
              </p>
              <span className="text-xs text-gray-400">
                {"⭐".repeat(feedback.score)}
              </span>
            </div>
            <p className="text-gray-300 text-sm">{feedback.text}</p>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3">
          {!feedback ? (
            <>
              <button
                onClick={submitAnswer}
                disabled={!answer.trim()}
                className="flex-1 flex items-center justify-center gap-2 bg-[#7F77DD] text-white py-2.5 rounded-lg text-sm font-medium disabled:opacity-40"
              >
                <Send size={14} />
                Submit Answer
              </button>
              <button
                onClick={skipQuestion}
                className="flex items-center gap-2 border border-white/20 text-gray-400 px-4 py-2.5 rounded-lg text-sm"
              >
                <SkipForward size={14} />
                Skip
              </button>
            </>
          ) : (
            <button
              onClick={nextQuestion}
              className="flex-1 flex items-center justify-center gap-2 bg-[#7F77DD] text-white py-2.5 rounded-lg text-sm font-medium"
            >
              {currentIndex + 1 >= currentQuestions.length ? "See Results" : "Next Question"}
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    );
  }

  // RESULT SCREEN
  const answered = scores.filter(s => s > 0).length;

  return (
    <div className="max-w-xl mx-auto">
      <div className="text-center mb-6">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${avgScore >= 60 ? "bg-green-500/20" : "bg-red-500/20"}`}>
          <Trophy size={28} color={avgScore >= 60 ? "#4ade80" : "#f87171"} />
        </div>
        <h2 className="text-white text-xl font-medium mb-1">
          {avgScore >= 75 ? "Excellent performance! 🎉" : avgScore >= 50 ? "Good effort! 💪" : "Keep practicing! 📚"}
        </h2>
        <p className="text-gray-400 text-sm">Interview complete</p>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 text-center">
          <p className="text-2xl font-medium text-[#AFA9EC] mb-1">{avgScore}%</p>
          <p className="text-gray-500 text-xs">Score</p>
        </div>
        <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 text-center">
          <p className="text-2xl font-medium text-white mb-1">{answered}/{currentQuestions.length}</p>
          <p className="text-gray-500 text-xs">Answered</p>
        </div>
        <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 text-center">
          <p className="text-2xl font-medium text-white mb-1">{formatTime(seconds)}</p>
          <p className="text-gray-500 text-xs">Time</p>
        </div>
      </div>

      <div className="bg-white/[0.03] border border-white/10 rounded-xl p-5 mb-4">
        <p className="text-gray-500 text-xs tracking-wide mb-3">IMPROVEMENT TIPS</p>
        <div className="flex flex-col gap-3">
          {["Give more specific examples with measurable outcomes (numbers, percentages)", "Practice STAR method for behavioral questions (Situation, Task, Action, Result)", "Keep answers structured — opening, body, conclusion", "Research the company before interview — mention specific products"].map((tip, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-[#AFA9EC] text-xs mt-0.5">→</span>
              <p className="text-gray-400 text-sm">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={startInterview}
          className="flex-1 bg-[#7F77DD] text-white py-2.5 rounded-lg text-sm font-medium"
        >
          Try Again
        </button>
        <button
          onClick={resetInterview}
          className="border border-white/20 text-gray-400 px-5 py-2.5 rounded-lg text-sm"
        >
          Change Settings
        </button>
      </div>
    </div>
  );
}

export default MockInterview;