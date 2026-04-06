"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Pill, Stethoscope, Syringe, Bandage, Activity, RefreshCw, Trophy, Sparkles, HelpCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const icons = [
  { icon: Heart, name: "Hart", color: "#E53935" },
  { icon: Pill, name: "Medicijn", color: "#0F4C81" },
  { icon: Stethoscope, name: "Stethoscoop", color: "#00A7A5" },
  { icon: Syringe, name: "Injectie", color: "#6BC17E" },
  { icon: Bandage, name: "Verband", color: "#FF9800" },
  { icon: Activity, name: "Hartslag", color: "#9C27B0" },
];

const createInitialBoard = () => [
  [1, 0, 2, 0, 3, 0],
  [0, 3, 0, 1, 0, 2],
  [2, 0, 1, 0, 4, 0],
  [0, 4, 0, 3, 0, 1],
  [3, 0, 4, 0, 1, 0],
  [0, 1, 0, 2, 0, 4],
];

const solution = [
  [1, 4, 2, 5, 3, 6],
  [5, 3, 6, 1, 4, 2],
  [2, 5, 1, 6, 4, 3],
  [6, 4, 3, 5, 2, 1],
  [3, 6, 4, 2, 1, 5],
  [2, 1, 5, 3, 6, 4],
];

export function HealthcarePuzzle() {
  const [board, setBoard] = useState(createInitialBoard);
  const [selectedIcon, setSelectedIcon] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showTutorial, setShowTutorial] = useState(true);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const staticInitialBoard = useMemo(() => createInitialBoard(), []);

  useEffect(() => {
    if (isPlaying && !isComplete) {
      const interval = setInterval(() => setTime(t => t + 1), 1000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, isComplete]);

  const handleCellClick = (row: number, col: number) => {
    if (showTutorial) {
      setShowTutorial(false);
      setIsPlaying(true);
    }
    if (staticInitialBoard[row][col] !== 0) return;

    const newBoard = board.map(r => [...r]);
    newBoard[row][col] = selectedIcon + 1;
    setBoard(newBoard);
    setMoves(m => m + 1);

    if (checkComplete(newBoard)) {
      setIsComplete(true);
    }
  };

  const checkComplete = (b: number[][]) => b.every((row) => row.every((cell) => cell !== 0));

  const resetGame = () => {
    setBoard(createInitialBoard());
    setIsComplete(false);
    setMoves(0);
    setTime(0);
    setIsPlaying(false);
    setShowTutorial(true);
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <div className="relative">
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-[#2F3A40] flex items-center gap-2">
            <Activity className="h-5 w-5 text-[#00A7A5]" /> Healthcare Puzzle
          </h3>
          <div className="flex items-center gap-4">
            <div className="text-xl font-bold text-[#0F4C81]">{formatTime(time)}</div>
            <Button size="sm" variant="outline" onClick={resetGame}>
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {showTutorial && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-white/90 backdrop-blur-sm rounded-2xl z-20 flex items-center justify-center"
          >
            <div className="text-center p-6">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-16 h-16 mx-auto rounded-full hero-gradient flex items-center justify-center mb-4"
              >
                <HelpCircle className="h-8 w-8 text-white" />
              </motion.div>
              <h3 className="text-xl font-bold mb-2">Hoe te spelen?</h3>
              <p className="text-sm text-[#5a6872] mb-4">Selecteer een symbool en klik op een leeg vakje</p>
              <Button
                onClick={() => {
                  setShowTutorial(false);
                  setIsPlaying(true);
                }}
                className="btn-turquoise text-white"
              >
                Start
              </Button>
            </div>
          </motion.div>
        )}

        {isComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-white/95 backdrop-blur-sm rounded-2xl z-20 flex items-center justify-center"
          >
            <div className="text-center p-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-[#6BC17E] to-[#8ed49d] flex items-center justify-center mb-4"
              >
                <Trophy className="h-10 w-10 text-white" />
              </motion.div>
              <h3 className="text-xl font-bold mb-2">Gefeliciteerd! 🎉</h3>
              <p className="text-sm text-[#5a6872] mb-4">
                Tijd: {formatTime(time)} | Zetten: {moves}
              </p>
              <Button onClick={resetGame} className="btn-turquoise text-white">
                <RefreshCw className="mr-2 h-4 w-4" />
                Opnieuw
              </Button>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-6 gap-1 p-2 bg-[#F7FAFC] rounded-xl mb-4">
          {board.map((row, ri) =>
            row.map((cell, ci) => {
              const Icon = cell > 0 ? icons[cell - 1].icon : null;
              const isPreFilled = staticInitialBoard[ri][ci] !== 0;
              const isCorrect = cell > 0 && solution[ri][ci] === cell;
              const isWrong = cell > 0 && solution[ri][ci] !== cell && !isPreFilled;

              return (
                <motion.button
                  key={`${ri}-${ci}`}
                  onClick={() => handleCellClick(ri, ci)}
                  whileHover={{ scale: cell === 0 ? 1.05 : 1 }}
                  animate={isWrong ? { x: [0, -5, 5, 0] } : {}}
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center transition-all relative ${
                    isPreFilled
                      ? "bg-[#0F4C81]/10"
                      : isCorrect
                      ? "bg-[#6BC17E]/20 border-2 border-[#6BC17E]"
                      : isWrong
                      ? "bg-red-100 border-2 border-red-300"
                      : "bg-white hover:bg-[#F7FAFC] border-2 border-transparent"
                  }`}
                >
                  {Icon && <Icon className="h-5 w-5" style={{ color: icons[cell - 1].color }} />}
                  {isCorrect && (
                    <Check className="absolute -top-1 -right-1 w-3 h-3 bg-[#6BC17E] rounded-full text-white" />
                  )}
                </motion.button>
              );
            })
          )}
        </div>

        <div className="flex justify-center gap-2">
          {icons.map((item, i) => (
            <motion.button
              key={item.name}
              onClick={() => setSelectedIcon(i)}
              whileHover={{ scale: 1.1 }}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                selectedIcon === i ? "ring-2 ring-offset-2" : "bg-[#F7FAFC] border border-[#E6EEF3]"
              }`}
              style={{
                borderColor: selectedIcon === i ? item.color : undefined,
              }}
            >
              <item.icon className="h-5 w-5" style={{ color: item.color }} />
            </motion.button>
          ))}
        </div>
        <p className="text-center text-sm text-[#5a6872] mt-2">
          Geselecteerd: {icons[selectedIcon].name}
        </p>
      </div>
    </div>
  );
}
