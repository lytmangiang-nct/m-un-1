/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  Trophy, 
  RotateCcw, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  Timer,
  BookOpen,
  Layout,
  Cpu,
  Star,
  Medal,
  User,
  History,
  Award,
  Download,
  Share2
} from 'lucide-react';
import { QUESTIONS } from './constants';
import { GameState, Score, LeaderboardEntry } from './types';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('START');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState<Score>({ points: 0, totalQuestions: QUESTIONS.length, timeSpent: 0 });
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timer, setTimer] = useState(0);
  
  // Lucky Star states
  const [hasLuckyStar, setHasLuckyStar] = useState(true);
  const [isLuckyStarActive, setIsLuckyStarActive] = useState(false);

  // Leaderboard states
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [playerName, setPlayerName] = useState('');
  const [playerClass, setPlayerClass] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [playerRank, setPlayerRank] = useState<number | null>(null);

  useEffect(() => {
    const savedLeaderboard = localStorage.getItem('html_css_leaderboard');
    if (savedLeaderboard) {
      setLeaderboard(JSON.parse(savedLeaderboard));
    }
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (gameState === 'QUIZ') {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState]);

  const startGame = () => {
    setGameState('QUIZ');
    setCurrentQuestionIndex(0);
    setScore({ points: 0, totalQuestions: QUESTIONS.length, timeSpent: 0 });
    setSelectedOption(null);
    setIsAnswered(false);
    setTimer(0);
    setHasLuckyStar(true);
    setIsLuckyStarActive(false);
    setIsSaved(false);
    // We don't reset playerName and playerClass here if we want them to persist for the session
    setShowLeaderboard(false);
    setShowCertificate(false);
    setPlayerRank(null);
  };

  const activateLuckyStar = () => {
    if (hasLuckyStar && !isAnswered) {
      setIsLuckyStarActive(true);
      setHasLuckyStar(false);
    }
  };

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === QUESTIONS[currentQuestionIndex].correctAnswer) {
      const pointsToAdd = isLuckyStarActive ? 4 : 1;
      setScore((prev) => ({ ...prev, points: prev.points + pointsToAdd }));
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setIsLuckyStarActive(false);
    } else {
      setScore((prev) => ({ ...prev, timeSpent: timer }));
      setGameState('RESULT');
    }
  };

  const saveToLeaderboard = () => {
    if (!playerName.trim() || !playerClass.trim()) return;

    const newEntry: LeaderboardEntry = {
      name: playerName.trim(),
      className: playerClass.trim(),
      points: score.points,
      timeSpent: score.timeSpent,
      date: new Date().toLocaleDateString('vi-VN')
    };

    const updatedLeaderboard = [...leaderboard, newEntry]
      .sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        return a.timeSpent - b.timeSpent;
      })
      .slice(0, 5);

    const rank = updatedLeaderboard.findIndex(e => 
      e.name === newEntry.name && 
      e.className === newEntry.className && 
      e.points === newEntry.points && 
      e.timeSpent === newEntry.timeSpent
    );

    if (rank !== -1) {
      setPlayerRank(rank + 1);
    }

    setLeaderboard(updatedLeaderboard);
    localStorage.setItem('html_css_leaderboard', JSON.stringify(updatedLeaderboard));
    setIsSaved(true);
    setShowLeaderboard(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4 md:p-8">
      <AnimatePresence mode="wait">
        {gameState === 'START' && (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-2xl w-full text-center space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center p-4 bg-blue-600 rounded-3xl shadow-lg shadow-blue-200 mb-4">
                <Code2 className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
                HTML & CSS <span className="text-blue-600 italic">Master</span>
              </h1>
              <p className="text-lg text-slate-500 max-w-md mx-auto">
                Thử thách kiến thức lập trình web Tin học lớp 12. Bạn đã sẵn sàng trở thành chuyên gia?
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-2">
                <Layout className="w-6 h-6 text-blue-500" />
                <h3 className="font-semibold">HTML5</h3>
                <p className="text-sm text-slate-400">Cấu trúc và thẻ ngữ nghĩa</p>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-2">
                <Cpu className="w-6 h-6 text-purple-500" />
                <h3 className="font-semibold">CSS3</h3>
                <p className="text-sm text-slate-400">Định dạng và bố cục hiện đại</p>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-2">
                <BookOpen className="w-6 h-6 text-emerald-500" />
                <h3 className="font-semibold">Lớp 12</h3>
                <p className="text-sm text-slate-400">Bám sát chương trình học</p>
              </div>
            </div>

            <div className="max-w-md mx-auto w-full space-y-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="space-y-1 text-left">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Thông tin người chơi</label>
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="flex-1 relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Họ và tên..."
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 text-sm transition-all"
                      maxLength={20}
                    />
                  </div>
                  <div className="w-full md:w-32 relative">
                    <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Lớp..."
                      value={playerClass}
                      onChange={(e) => setPlayerClass(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 text-sm transition-all"
                      maxLength={10}
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={startGame}
                disabled={!playerName.trim() || !playerClass.trim()}
                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-blue-600 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-200 w-full disabled:opacity-50 disabled:shadow-none"
              >
                Bắt đầu ngay
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-12 space-y-4 w-full max-w-md mx-auto"
            >
              <div className="flex items-center justify-center gap-2 text-slate-400 uppercase tracking-widest text-xs font-bold">
                <div className="h-px bg-slate-200 flex-1" />
                <Trophy className="w-4 h-4 text-yellow-500" />
                <span>Bảng Xếp Hạng</span>
                <div className="h-px bg-slate-200 flex-1" />
              </div>
              
              <div className="space-y-2">
                {leaderboard.length > 0 ? (
                  leaderboard.map((entry, index) => (
                    <div 
                      key={index} 
                      className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-6 h-6 flex items-center justify-center rounded-full text-[10px] font-black ${
                          index === 0 ? 'bg-amber-500 text-white' : 
                          index === 1 ? 'bg-slate-400 text-white' :
                          index === 2 ? 'bg-orange-400 text-white' :
                          'bg-slate-100 text-slate-500'
                        }`}>
                          {index + 1}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-700 text-sm">{entry.name}</span>
                          <span className="text-[10px] text-slate-400 font-medium">Lớp: {entry.className}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-black text-blue-600 text-sm">{entry.points} đ</span>
                        <div className="flex items-center gap-1 text-[10px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">
                          <Timer className="w-3 h-3" />
                          {formatTime(entry.timeSpent)}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 bg-white/50 rounded-2xl border border-dashed border-slate-200 text-slate-400 text-sm italic">
                    Chưa có thành tích nào. Hãy là người đầu tiên!
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}

        {gameState === 'QUIZ' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-3xl w-full space-y-6"
          >
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-4">
                <div className="text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-100">
                  Câu {currentQuestionIndex + 1} / {QUESTIONS.length}
                </div>
                <div className="flex items-center gap-1.5 text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-100">
                  <Timer className="w-4 h-4" />
                  {formatTime(timer)}
                </div>
              </div>
              <div className="flex items-center gap-3">
                {hasLuckyStar && !isAnswered && (
                  <button
                    onClick={activateLuckyStar}
                    className="flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200 hover:bg-amber-100 transition-colors animate-pulse"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    Ngôi sao may mắn (x4)
                  </button>
                )}
                {isLuckyStarActive && (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white bg-amber-500 px-3 py-1.5 rounded-full shadow-sm shadow-amber-200">
                    <Star className="w-3.5 h-3.5 fill-white" />
                    Đang kích hoạt x4
                  </div>
                )}
                <div className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                  Điểm: {score.points}
                </div>
              </div>
            </div>

            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <motion.div 
                className="bg-blue-600 h-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>

            <div className="glass-card p-8 space-y-8 relative">
              {isLuckyStarActive && !isAnswered && (
                <div className="absolute top-0 right-0 p-4">
                   <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                   >
                     <Star className="w-12 h-12 text-amber-400/20 fill-amber-400/10" />
                   </motion.div>
                </div>
              )}

              <h2 className="text-2xl font-bold text-slate-800 leading-tight">
                {currentQuestion.text}
              </h2>

              <div className="grid grid-cols-1 gap-4">
                {currentQuestion.options.map((option, index) => {
                  let statusClass = "border-slate-200 hover:border-blue-300 hover:bg-blue-50";
                  if (isAnswered) {
                    if (index === currentQuestion.correctAnswer) {
                      statusClass = "border-emerald-500 bg-emerald-50 text-emerald-700";
                    } else if (index === selectedOption) {
                      statusClass = "border-rose-500 bg-rose-50 text-rose-700";
                    } else {
                      statusClass = "border-slate-100 opacity-50";
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleOptionSelect(index)}
                      disabled={isAnswered}
                      className={`w-full p-5 text-left rounded-xl border-2 transition-all duration-200 flex items-center justify-between group ${statusClass}`}
                    >
                      <span className="font-medium">{option}</span>
                      {isAnswered && index === currentQuestion.correctAnswer && (
                        <div className="flex items-center gap-2">
                          {isLuckyStarActive && selectedOption === index && (
                            <span className="text-xs font-black text-amber-600 bg-amber-100 px-2 py-1 rounded">+4 ĐIỂM</span>
                          )}
                          <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                        </div>
                      )}
                      {isAnswered && index === selectedOption && index !== currentQuestion.correctAnswer && (
                        <XCircle className="w-6 h-6 text-rose-500" />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {isAnswered && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="pt-6 border-t border-slate-100"
                  >
                    <div className="bg-slate-50 p-4 rounded-xl space-y-2">
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Giải thích</p>
                      <p className="text-slate-600 leading-relaxed">{currentQuestion.explanation}</p>
                    </div>
                    <button
                      onClick={nextQuestion}
                      className="mt-6 w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
                    >
                      {currentQuestionIndex === QUESTIONS.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'}
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {gameState === 'RESULT' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl w-full text-center space-y-8"
          >
            <div className="glass-card p-10 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-blue-600" />
              
              {!showLeaderboard && !showCertificate ? (
                <>
                  <div className="flex justify-center">
                    <div className="relative">
                      <Trophy className="w-20 h-20 text-yellow-500" />
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: 'spring' }}
                        className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full"
                      >
                        HOÀN THÀNH
                      </motion.div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-3xl font-bold text-slate-900">Kết quả của bạn</h2>
                    <p className="text-slate-500">Bạn đã hoàn thành bài trắc nghiệm!</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-6">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-sm text-slate-400 font-medium uppercase tracking-tight">Tổng điểm</p>
                      <p className="text-3xl font-bold text-blue-600">{score.points}</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-sm text-slate-400 font-medium uppercase tracking-tight">Thời gian</p>
                      <p className="text-3xl font-bold text-slate-700">{formatTime(score.timeSpent)}</p>
                    </div>
                  </div>

                  {!isSaved && score.points > 0 && (
                    <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 space-y-4">
                      <div className="flex items-center justify-center gap-3 text-blue-800">
                        <Medal className="w-6 h-6" />
                        <div className="text-left">
                          <p className="text-sm font-bold">Xác nhận lưu thành tích</p>
                          <p className="text-xs opacity-80">{playerName} - Lớp {playerClass}</p>
                        </div>
                      </div>
                      <button
                        onClick={saveToLeaderboard}
                        className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-md shadow-blue-100"
                      >
                        Lưu vào bảng xếp hạng
                      </button>
                    </div>
                  )}

                  {isSaved && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 space-y-4"
                    >
                      <div className="flex items-center justify-center gap-3 text-emerald-800">
                        <Award className="w-8 h-8 text-emerald-600" />
                        <div className="text-left">
                          <p className="text-sm font-bold">
                            {playerRank !== null ? `Chúc mừng! Bạn đạt Top ${playerRank}` : 'Hoàn thành xuất sắc!'}
                          </p>
                          <p className="text-xs opacity-80">Bạn đã nhận được giấy chứng nhận vinh danh.</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setShowCertificate(true)}
                        className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-md shadow-emerald-100 flex items-center justify-center gap-2"
                      >
                        <Award className="w-5 h-5" />
                        Xem Giấy Chứng Nhận
                      </button>
                    </motion.div>
                  )}

                  <div className="flex gap-3">
                    <button
                      onClick={startGame}
                      className="flex-1 py-4 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-5 h-5" />
                      Chơi lại
                    </button>
                    <button
                      onClick={() => setShowLeaderboard(true)}
                      className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
                    >
                      <Medal className="w-5 h-5" />
                      Bảng xếp hạng
                    </button>
                  </div>
                </>
              ) : showCertificate ? (
                <div className="space-y-8 py-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <Award className="w-6 h-6 text-emerald-600" />
                      Giấy Chứng Nhận
                    </h2>
                    <button 
                      onClick={() => setShowCertificate(false)}
                      className="text-sm font-bold text-blue-600 hover:underline"
                    >
                      Quay lại
                    </button>
                  </div>

                  {/* Certificate Design */}
                  <div id="certificate-to-print" className="relative bg-[#fffdf5] border-[12px] border-double border-amber-200 p-8 rounded-sm shadow-2xl overflow-hidden min-h-[450px] flex flex-col items-center justify-center text-slate-800 font-serif">
                    {/* Decorative corners */}
                    <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-amber-400 opacity-30" />
                    <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-amber-400 opacity-30" />
                    <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-amber-400 opacity-30" />
                    <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-amber-400 opacity-30" />
                    
                    {/* Watermark/Background Pattern */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                      <Code2 className="w-96 h-96 rotate-12" />
                    </div>

                    <div className="relative z-10 space-y-6 w-full">
                      <div className="space-y-2">
                        <h3 className="text-amber-600 text-sm font-bold tracking-[0.2em] uppercase">Chứng Nhận Vinh Danh</h3>
                        <div className="h-0.5 w-24 bg-amber-400 mx-auto" />
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs italic text-slate-500">Trân trọng trao tặng cho</p>
                        <h4 className="text-3xl font-bold text-slate-900 tracking-tight">{playerName}</h4>
                        <p className="text-sm font-medium text-slate-600">Học sinh lớp: {playerClass}</p>
                      </div>

                      <div className="py-4 space-y-3">
                        <p className="text-sm leading-relaxed max-w-xs mx-auto">
                          Đã xuất sắc hoàn thành thử thách kiến thức 
                          <span className="font-bold block text-blue-700 mt-1">HTML & CSS MASTER - TIN HỌC 12</span>
                        </p>
                        <div className="flex items-center justify-center gap-4 py-2">
                          <div className="text-center">
                            <p className="text-[10px] uppercase text-slate-400">Thứ hạng</p>
                            <p className="text-xl font-black text-amber-600">
                              {playerRank !== null ? `TOP ${playerRank}` : 'HOÀN THÀNH'}
                            </p>
                          </div>
                          <div className="w-px h-8 bg-slate-200" />
                          <div className="text-center">
                            <p className="text-[10px] uppercase text-slate-400">Điểm số</p>
                            <p className="text-xl font-black text-blue-600">{score.points} đ</p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-6 flex justify-between items-end px-4">
                        <div className="text-left space-y-1">
                          <p className="text-[10px] text-slate-400">Ngày cấp</p>
                          <p className="text-xs font-bold">{new Date().toLocaleDateString('vi-VN')}</p>
                        </div>
                        <div className="relative">
                          <div className="w-16 h-16 rounded-full border-4 border-amber-100 flex items-center justify-center">
                            <Trophy className="w-8 h-8 text-amber-400 opacity-50" />
                          </div>
                          <div className="absolute -bottom-1 -right-1 bg-amber-500 text-white p-1 rounded-full shadow-lg">
                            <CheckCircle2 className="w-3 h-3" />
                          </div>
                        </div>
                        <div className="text-right space-y-1">
                          <p className="text-[10px] text-slate-400">Xác nhận bởi</p>
                          <p className="text-xs font-bold italic font-sans">HTML Master AI</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => window.print()}
                      className="flex-1 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                    >
                      <Download className="w-5 h-5" />
                      Tải xuống (In)
                    </button>
                    <button
                      onClick={() => {
                        const shareData = {
                          title: 'Chứng nhận HTML & CSS Master',
                          text: `Tôi vừa đạt Top ${playerRank} trong thử thách HTML & CSS Master!`,
                          url: window.location.href
                        };

                        if (navigator.share) {
                          navigator.share(shareData).catch(err => {
                            console.error('Lỗi khi chia sẻ:', err);
                          });
                        } else {
                          // Fallback: Copy to clipboard
                          navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`)
                            .then(() => alert('Đã sao chép liên kết vào bộ nhớ tạm!'))
                            .catch(() => alert('Không thể sao chép liên kết.'));
                        }
                      }}
                      className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                    >
                      <Share2 className="w-5 h-5" />
                      Chia sẻ
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                      <Trophy className="w-6 h-6 text-yellow-500" />
                      Top 5 Cao Thủ
                    </h2>
                    <button 
                      onClick={() => setShowLeaderboard(false)}
                      className="text-sm font-bold text-blue-600 hover:underline"
                    >
                      Quay lại
                    </button>
                  </div>

                  <div className="space-y-3">
                    {leaderboard.length > 0 ? (
                      leaderboard.map((entry, index) => (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          key={index}
                          className={`flex items-center justify-between p-4 rounded-2xl border ${
                            index === 0 ? 'bg-amber-50 border-amber-200' : 
                            index === 1 ? 'bg-slate-50 border-slate-200' :
                            index === 2 ? 'bg-orange-50 border-orange-200' :
                            'bg-white border-slate-100'
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                              index === 0 ? 'bg-amber-500 text-white' : 
                              index === 1 ? 'bg-slate-400 text-white' :
                              index === 2 ? 'bg-orange-400 text-white' :
                              'bg-slate-100 text-slate-500'
                            }`}>
                              {index + 1}
                            </div>
                            <div className="text-left">
                              <p className="font-bold text-slate-800 flex items-center gap-1.5">
                                <User className="w-3.5 h-3.5 text-slate-400" />
                                {entry.name}
                              </p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                                  {entry.className}
                                </span>
                                <span className="text-[10px] text-slate-400">{entry.date}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-black text-blue-600">{entry.points} đ</p>
                            <p className="text-xs font-medium text-slate-400 flex items-center justify-end gap-1">
                              <Timer className="w-3 h-3" />
                              {formatTime(entry.timeSpent)}
                            </p>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <div className="py-12 text-slate-400 italic">Chưa có thành tích nào được lưu.</div>
                    )}
                  </div>

                  <button
                    onClick={startGame}
                    className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-5 h-5" />
                    Chơi lại
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="mt-12 text-slate-400 text-sm font-medium flex items-center gap-2">
        <Code2 className="w-4 h-4" />
        <span>Tin học 12 • HTML & CSS Quiz</span>
      </footer>
    </div>
  );
}
