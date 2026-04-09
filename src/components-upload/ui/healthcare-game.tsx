"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, Pill, Stethoscope, Syringe, Bandage, Activity, Brain, 
  Trophy, Sparkles, Star, Clock, Target, Zap, Award, Lock, 
  CheckCircle2, XCircle, RefreshCw, ChevronRight, Lightbulb,
  HeartPulse, Microscope, Thermometer, ClipboardList
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

// Healthcare Quiz Questions - Educational & Fun
const quizQuestions = [
  {
    id: 1,
    question: "Wat is de belangrijkste functie van een decubitus kussen?",
    options: ["Temperatuur regulatie", "Drukverdeling om doorliggen te voorkomen", "Comfort verhogen", "Geluidsisolatie"],
    correct: 1,
    explanation: "Een decubitus kussen verdeelt de druk gelijkmatig om doorliggen (decubitus) te voorkomen bij bedlegerige patiënten.",
    category: "Preventie",
    difficulty: 1,
    icon: Heart,
  },
  {
    id: 2,
    question: "Hoe vaak moet een bedhekhoes idealiter worden vervangen bij normaal gebruik?",
    options: ["Elke week", "Elke maand", "Na 50 wasbeurten of bij slijtage", "Eens per jaar"],
    correct: 2,
    explanation: "Een kwaliteit bedhekhoes gaat lang mee maar moet worden vervangen na ongeveer 50 wasbeurten of bij zichtbare slijtage.",
    category: "Onderhoud",
    difficulty: 2,
    icon: ClipboardList,
  },
  {
    id: 3,
    question: "Wat betekent 'AD' in AD-matrassenkast?",
    options: ["Algemeen Dagelijks", "Anti Decubitus", "Automatische Deur", "Adapteerbaar Design"],
    correct: 1,
    explanation: "AD staat voor Anti Decubitus - deze kasten zijn speciaal ontworpen voor het hygiënisch opslaan van anti-decubitus matrassen.",
    category: "Producten",
    difficulty: 1,
    icon: Pill,
  },
  {
    id: 4,
    question: "Welke textielsoort is het meest geschikt voor ziekenhuisgebruik?",
    options: ["100% Katoen", "Polyester-katoen mix", "Zuiver polyester", "Wol"],
    correct: 1,
    explanation: "Een polyester-katoen mix combineert de duurzaamheid van polyester met het comfort van katoen en is gemakkelijk te steriliseren.",
    category: "Materialen",
    difficulty: 2,
    icon: Stethoscope,
  },
  {
    id: 5,
    question: "Wat is het doel van positioneringskussens?",
    options: ["Decoratie", "Ondersteuning van juiste lichaamshouding", "Temperatuurregeling", "Geluidsabsorptie"],
    correct: 1,
    explanation: "Positioneringskussens helpen patiënten in de juiste houding te liggen voor comfort, preventie van complicaties en betere zorg.",
    category: "Zorg",
    difficulty: 1,
    icon: Activity,
  },
  {
    id: 6,
    question: "Wat is de juiste temperatuur voor het wassen van medische textiel?",
    options: ["30°C", "40°C", "60°C of hoger", "Koud"],
    correct: 2,
    explanation: "Medische textiel moet op minimaal 60°C worden gewassen om bacteriën en virussen effectief te doden.",
    category: "Hygiëne",
    difficulty: 2,
    icon: Thermometer,
  },
  {
    id: 7,
    question: "Welke eigenschap is NIET belangrijk bij zorgtextiel?",
    options: ["Ademend vermogen", "Vlamvertragend", "Glanzend oppervlak", "Vochtregulerend"],
    correct: 2,
    explanation: "Een glanzend oppervlak is esthetisch maar niet functioneel voor zorgtextiel. Ademend, vlamvertragend en vochtregulerend zijn essentieel.",
    category: "Kwaliteit",
    difficulty: 3,
    icon: Microscope,
  },
  {
    id: 8,
    question: "Hoeveel graden kan een Evario bedhek kantelen?",
    options: ["90 graden", "180 graden", "270 graden", "360 graden"],
    correct: 2,
    explanation: "De Evario bedhek kan 270 graden kantelen, wat zorgt voor maximale flexibiliteit en toegang voor zorgverleners.",
    category: "Producten",
    difficulty: 3,
    icon: HeartPulse,
  },
];

// Memory Game Cards
const memoryCards = [
  { id: 1, type: "heart", icon: Heart, name: "Hart", matched: false },
  { id: 2, type: "pill", icon: Pill, name: "Medicijn", matched: false },
  { id: 3, type: "stethoscope", icon: Stethoscope, name: "Stethoscoop", matched: false },
  { id: 4, type: "syringe", icon: Syringe, name: "Injectie", matched: false },
  { id: 5, type: "bandage", icon: Bandage, name: "Verband", matched: false },
  { id: 6, type: "activity", icon: Activity, name: "Hartslag", matched: false },
  { id: 7, type: "brain", icon: Brain, name: "Brein", matched: false },
  { id: 8, type: "thermometer", icon: Thermometer, name: "Thermometer", matched: false },
];

type GameMode = "menu" | "quiz" | "memory" | "speed";

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  unlocked: boolean;
  color: string;
}

export function HealthcareGame() {
  const [gameMode, setGameMode] = useState<GameMode>("menu");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // Quiz State
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);

  // Memory State
  const [memoryCardsState, setMemoryCardsState] = useState<typeof memoryCards>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [memoryMoves, setMemoryMoves] = useState(0);
  const [memoryComplete, setMemoryComplete] = useState(false);
  const [memoryTime, setMemoryTime] = useState(0);

  // Speed Round State
  const [speedQuestion, setSpeedQuestion] = useState<typeof quizQuestions[0] | null>(null);
  const [speedScore, setSpeedScore] = useState(0);
  const [speedRound, setSpeedRound] = useState(0);
  const [speedTime, setSpeedTime] = useState(5);

  // Achievements
  const [achievements, setAchievements] = useState<Achievement[]>([
    { id: "first-quiz", name: "Eerste Stap", description: "Voltooi je eerste quiz", icon: Star, unlocked: false, color: "#00A8E8" },
    { id: "perfect-quiz", name: "Perfecte Score", description: "Alle quizvragen goed", icon: Trophy, unlocked: false, color: "#FFD700" },
    { id: "memory-master", name: "Geheugenmeester", description: "Memory in onder 20 zetten", icon: Brain, unlocked: false, color: "#4CAF50" },
    { id: "speed-demon", name: "Snelheid Duivel", description: "5 speed vragen op rij", icon: Zap, unlocked: false, color: "#0D47A1" },
    { id: "streak-5", name: "Op Dreef", description: "5 goede antwoorden op rij", icon: Target, unlocked: false, color: "#E91E63" },
    { id: "knowledge-seeker", name: "Kenniszoeker", description: "Alle categorieën gespeeld", icon: Lightbulb, unlocked: false, color: "#9C27B0" },
  ]);

  // Initialize shuffled questions - start with unshuffled for SSR consistency
  const [shuffledQuestions, setShuffledQuestions] = useState<typeof quizQuestions>(quizQuestions);
  
  // Load high score from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("veenmediq-highscore");
    if (saved) {
      // Use setTimeout to avoid cascading render warning
      const timeout = setTimeout(() => setHighScore(parseInt(saved)), 0);
      return () => clearTimeout(timeout);
    }
  }, []);

  // Define functions BEFORE they are used in useEffect
  const unlockAchievement = useCallback((id: string) => {
    setAchievements(prev =>
      prev.map(a => a.id === id ? { ...a, unlocked: true } : a)
    );
  }, []);

  const handleAnswer = useCallback((answerIndex: number) => {
    if (showExplanation) return;
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    const isCorrect = answerIndex === shuffledQuestions[currentQuestion].correct;
    
    if (isCorrect) {
      const timeBonus = timeLeft * 10;
      setScore(s => s + 100 + timeBonus + streak * 50);
      setStreak(s => s + 1);
      setCorrectAnswers(c => c + 1);
      
      if (streak >= 4) {
        unlockAchievement("streak-5");
      }
    } else {
      setStreak(0);
    }
  }, [showExplanation, shuffledQuestions, currentQuestion, timeLeft, streak, unlockAchievement]);

  const nextSpeedQuestion = useCallback((first: boolean = false) => {
    const randomQ = quizQuestions[Math.floor(Math.random() * quizQuestions.length)];
    setSpeedQuestion(randomQ);
    setSpeedTime(5);
    if (!first) {
      setSpeedRound(r => r + 1);
    }
  }, []);

  // Timer for quiz
  useEffect(() => {
    if (gameMode === "quiz" && !showExplanation && !quizComplete && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [gameMode, timeLeft, showExplanation, quizComplete]);

  // Handle time up - show explanation when timer expires
  useEffect(() => {
    if (timeLeft === 0 && !showExplanation && gameMode === "quiz" && !quizComplete) {
      // Time's up - use timeout to avoid cascading render
      const timeout = setTimeout(() => setShowExplanation(true), 0);
      return () => clearTimeout(timeout);
    }
  }, [timeLeft, showExplanation, gameMode, quizComplete]);

  // Timer for memory
  useEffect(() => {
    if (gameMode === "memory" && !memoryComplete) {
      const timer = setInterval(() => setMemoryTime(t => t + 1), 1000);
      return () => clearInterval(timer);
    }
  }, [gameMode, memoryComplete]);

  // Timer for speed round
  useEffect(() => {
    if (gameMode === "speed" && speedTime > 0 && speedQuestion) {
      const timer = setInterval(() => setSpeedTime(t => t - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [gameMode, speedTime, speedQuestion]);

  // Handle speed time up - move to next question when timer expires
  useEffect(() => {
    if (speedTime === 0 && speedQuestion && gameMode === "speed") {
      // Time's up - use timeout to avoid cascading render
      const timeout = setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * quizQuestions.length);
        setSpeedQuestion(quizQuestions[randomIndex]);
        setSpeedTime(5);
        setSpeedRound(r => r + 1);
      }, 0);
      return () => clearTimeout(timeout);
    }
  }, [speedTime, speedQuestion, gameMode]);

  const nextQuestion = () => {
    if (currentQuestion >= shuffledQuestions.length - 1) {
      setQuizComplete(true);
      unlockAchievement("first-quiz");
      if (correctAnswers === shuffledQuestions.length) {
        unlockAchievement("perfect-quiz");
      }
      if (score > highScore) {
        setHighScore(score);
        localStorage.setItem("veenmediq-highscore", score.toString());
      }
    } else {
      setCurrentQuestion(c => c + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setTimeLeft(15);
    }
  };

  const startQuiz = () => {
    setShuffledQuestions([...quizQuestions].sort(() => Math.random() - 0.5));
    setCurrentQuestion(0);
    setScore(0);
    setStreak(0);
    setCorrectAnswers(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setQuizComplete(false);
    setTimeLeft(15);
    setGameMode("quiz");
  };

  const startMemory = () => {
    const doubled = [...memoryCards, ...memoryCards].map((card, i) => ({
      ...card,
      id: i,
      matched: false,
    })).sort(() => Math.random() - 0.5);
    setMemoryCardsState(doubled);
    setFlippedCards([]);
    setMatchedPairs(0);
    setMemoryMoves(0);
    setMemoryTime(0);
    setMemoryComplete(false);
    setGameMode("memory");
  };

  const handleMemoryClick = (cardId: number) => {
    if (flippedCards.length === 2) return;
    if (flippedCards.includes(cardId)) return;
    if (memoryCardsState[cardId].matched) return;

    const newFlipped = [...flippedCards, cardId];
    setFlippedCards(newFlipped);
    setMemoryMoves(m => m + 1);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      const card1 = memoryCardsState[first];
      const card2 = memoryCardsState[second];

      if (card1.type === card2.type) {
        setTimeout(() => {
          setMemoryCardsState(cards =>
            cards.map((card, i) =>
              i === first || i === second ? { ...card, matched: true } : card
            )
          );
          setMatchedPairs(p => p + 1);
          setFlippedCards([]);
          
          if (matchedPairs + 1 >= memoryCards.length) {
            setMemoryComplete(true);
            if (memoryMoves < 20) {
              unlockAchievement("memory-master");
            }
          }
        }, 500);
      } else {
        setTimeout(() => setFlippedCards([]), 1000);
      }
    }
  };

  const startSpeed = () => {
    setSpeedScore(0);
    setSpeedRound(0);
    nextSpeedQuestion(true);
    setGameMode("speed");
  };

  const handleSpeedAnswer = (index: number) => {
    if (speedQuestion && index === speedQuestion.correct) {
      setSpeedScore(s => s + 100 + speedTime * 20);
      if (speedRound >= 4) {
        unlockAchievement("speed-demon");
      }
    }
    nextSpeedQuestion();
  };

  const resetGame = () => {
    setGameMode("menu");
    setScore(0);
    setStreak(0);
  };

  // Menu Screen
  if (gameMode === "menu") {
    return (
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="hero-gradient p-8 text-white text-center">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-20 h-20 mx-auto bg-white/20 rounded-2xl flex items-center justify-center mb-4"
          >
            <Brain className="w-10 h-10" />
          </motion.div>
          <h2 className="text-2xl font-bold mb-2">VeenMediq Healthcare Challenge</h2>
          <p className="text-white/80">Test je kennis en word een zorgexpert!</p>
          <div className="flex justify-center items-center gap-4 mt-4">
            <div className="bg-white/20 rounded-xl px-4 py-2">
              <Trophy className="w-5 h-5 inline mr-2" />
              High Score: {highScore}
            </div>
          </div>
        </div>

        {/* Game Modes */}
        <div className="p-6 space-y-4">
          <motion.button
            whileHover={{ scale: 1.02, x: 10 }}
            whileTap={{ scale: 0.98 }}
            onClick={startQuiz}
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-[#00A8E8] to-[#4FC3F7] text-white"
          >
            <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
              <ClipboardList className="w-7 h-7" />
            </div>
            <div className="text-left flex-1">
              <h3 className="font-bold text-lg">Kennis Quiz</h3>
              <p className="text-sm text-white/80">8 vragen over zorgproducten</p>
            </div>
            <ChevronRight className="w-6 h-6" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02, x: 10 }}
            whileTap={{ scale: 0.98 }}
            onClick={startMemory}
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-[#4CAF50] to-[#66BB6A] text-white"
          >
            <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
              <Brain className="w-7 h-7" />
            </div>
            <div className="text-left flex-1">
              <h3 className="font-bold text-lg">Memory Spel</h3>
              <p className="text-sm text-white/80">Vind de paren healthcare symbolen</p>
            </div>
            <ChevronRight className="w-6 h-6" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02, x: 10 }}
            whileTap={{ scale: 0.98 }}
            onClick={startSpeed}
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-[#0D47A1] to-[#1565C0] text-white"
          >
            <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
              <Zap className="w-7 h-7" />
            </div>
            <div className="text-left flex-1">
              <h3 className="font-bold text-lg">Speed Ronde</h3>
              <p className="text-sm text-white/80">5 seconden per vraag!</p>
            </div>
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        </div>

        {/* Achievements */}
        <div className="p-6 border-t border-[#E6EEF3]">
          <h3 className="font-bold text-[#2F3A40] mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#00A8E8]" />
            Prestaties
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {achievements.map((achievement) => (
              <motion.div
                key={achievement.id}
                whileHover={{ scale: 1.05 }}
                className={`p-3 rounded-xl text-center ${
                  achievement.unlocked 
                    ? "bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200" 
                    : "bg-gray-100 opacity-50"
                }`}
              >
                <achievement.icon 
                  className={`w-6 h-6 mx-auto mb-1 ${achievement.unlocked ? "" : "grayscale"}`}
                  style={{ color: achievement.unlocked ? achievement.color : "#999" }}
                />
                <p className="text-xs font-medium text-[#2F3A40]">{achievement.name}</p>
                {achievement.unlocked && (
                  <CheckCircle2 className="w-3 h-3 text-green-500 mx-auto mt-1" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Quiz Mode
  if (gameMode === "quiz") {
    const question = shuffledQuestions[currentQuestion];

    if (quizComplete) {
      const percentage = Math.round((correctAnswers / shuffledQuestions.length) * 100);
      return (
        <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-[#00A8E8] to-[#4CAF50] flex items-center justify-center mb-6"
          >
            <Trophy className="w-12 h-12 text-white" />
          </motion.div>
          
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-2">Quiz Voltooid!</h2>
          <p className="text-[#5a6872] mb-6">Je hebt {correctAnswers} van de {shuffledQuestions.length} vragen goed</p>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-[#F7FAFC] rounded-xl p-4">
              <div className="text-3xl font-bold text-[#00A8E8]">{percentage}%</div>
              <div className="text-sm text-[#5a6872]">Score</div>
            </div>
            <div className="bg-[#F7FAFC] rounded-xl p-4">
              <div className="text-3xl font-bold text-[#4CAF50]">{score}</div>
              <div className="text-sm text-[#5a6872]">Punten</div>
            </div>
            <div className="bg-[#F7FAFC] rounded-xl p-4">
              <div className="text-3xl font-bold text-[#0D47A1]">{streak}</div>
              <div className="text-sm text-[#5a6872]">Beste Streak</div>
            </div>
          </div>

          {percentage === 100 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl p-4 mb-6 flex items-center gap-3"
            >
              <Sparkles className="w-8 h-8 text-yellow-500" />
              <div className="text-left">
                <p className="font-bold text-yellow-800">Perfecte Score! 🎉</p>
                <p className="text-sm text-yellow-600">Je bent een echte zorgexpert!</p>
              </div>
            </motion.div>
          )}

          <div className="flex gap-3">
            <Button onClick={startQuiz} className="flex-1 btn-primary text-white">
              <RefreshCw className="w-4 h-4 mr-2" />
              Opnieuw
            </Button>
            <Button onClick={resetGame} variant="outline" className="flex-1">
              Menu
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Progress Header */}
        <div className="bg-[#F7FAFC] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-[#5a6872]">
              Vraag {currentQuestion + 1} van {shuffledQuestions.length}
            </span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-[#00A8E8] font-bold">
                <Star className="w-4 h-4" />
                {score}
              </div>
              <div className={`flex items-center gap-1 ${timeLeft <= 5 ? "text-red-500" : "text-[#4CAF50]"}`}>
                <Clock className="w-4 h-4" />
                {timeLeft}s
              </div>
            </div>
          </div>
          <Progress value={(currentQuestion / shuffledQuestions.length) * 100} className="h-2" />
          {streak > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="mt-2 flex items-center gap-1 text-sm text-[#0D47A1]"
            >
              <Zap className="w-4 h-4" />
              {streak}x Streak! +{streak * 50} bonus
            </motion.div>
          )}
        </div>

        {/* Question */}
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full bg-[#00A8E8]/10 text-[#00A8E8] text-xs font-medium">
              {question.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#4CAF50]/10 text-[#4CAF50] text-xs font-medium">
              Level {question.difficulty}
            </span>
          </div>
          
          <h3 className="text-xl font-bold text-[#2F3A40] mb-6">{question.question}</h3>

          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === question.correct;
              const showResult = showExplanation;

              return (
                <motion.button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={showExplanation}
                  whileHover={!showExplanation ? { scale: 1.01 } : {}}
                  whileTap={!showExplanation ? { scale: 0.99 } : {}}
                  className={`w-full p-4 rounded-xl text-left transition-all border-2 ${
                    showResult
                      ? isCorrect
                        ? "bg-green-50 border-green-500"
                        : isSelected
                        ? "bg-red-50 border-red-500"
                        : "bg-gray-50 border-gray-200"
                      : "bg-white border-[#B8E6F5] hover:border-[#00A8E8]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      showResult
                        ? isCorrect
                          ? "bg-green-500 text-white"
                          : isSelected
                          ? "bg-red-500 text-white"
                          : "bg-gray-200 text-gray-600"
                        : "bg-[#F7FAFC] text-[#5a6872]"
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="text-[#2F3A40]">{option}</span>
                    {showResult && isCorrect && <CheckCircle2 className="w-5 h-5 text-green-500 ml-auto" />}
                    {showResult && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-500 ml-auto" />}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Explanation */}
        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-[#E6EEF3]"
            >
              <div className={`p-6 ${selectedAnswer === question.correct ? "bg-green-50" : "bg-orange-50"}`}>
                <div className="flex items-start gap-3">
                  <Lightbulb className={`w-5 h-5 mt-0.5 ${selectedAnswer === question.correct ? "text-green-600" : "text-orange-600"}`} />
                  <div>
                    <p className="font-medium text-[#2F3A40] mb-1">
                      {selectedAnswer === question.correct ? "Goed gedaan! 👏" : "Helaas! 😕"}
                    </p>
                    <p className="text-sm text-[#5a6872]">{question.explanation}</p>
                  </div>
                </div>
                <Button onClick={nextQuestion} className="w-full mt-4 btn-primary text-white">
                  {currentQuestion >= shuffledQuestions.length - 1 ? "Resultaten" : "Volgende Vraag"}
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Memory Mode
  if (gameMode === "memory") {
    if (memoryComplete) {
      return (
        <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-[#4CAF50] to-[#66BB6A] flex items-center justify-center mb-6"
          >
            <Brain className="w-12 h-12 text-white" />
          </motion.div>
          
          <h2 className="text-2xl font-bold text-[#2F3A40] mb-2">Geweldig Geheugen!</h2>
          <p className="text-[#5a6872] mb-6">Je hebt alle paren gevonden!</p>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-[#F7FAFC] rounded-xl p-4">
              <div className="text-3xl font-bold text-[#00A8E8]">{memoryMoves}</div>
              <div className="text-sm text-[#5a6872]">Zetten</div>
            </div>
            <div className="bg-[#F7FAFC] rounded-xl p-4">
              <div className="text-3xl font-bold text-[#4CAF50]">{Math.floor(memoryTime / 60)}:{(memoryTime % 60).toString().padStart(2, "0")}</div>
              <div className="text-sm text-[#5a6872]">Tijd</div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button onClick={startMemory} className="flex-1 btn-secondary text-white">
              <RefreshCw className="w-4 h-4 mr-2" />
              Opnieuw
            </Button>
            <Button onClick={resetGame} variant="outline" className="flex-1">
              Menu
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#4CAF50] to-[#66BB6A] p-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Brain className="w-6 h-6" />
              <span className="font-bold">Memory Spel</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Target className="w-4 h-4" />
                {matchedPairs}/{memoryCards.length}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {Math.floor(memoryTime / 60)}:{(memoryTime % 60).toString().padStart(2, "0")}
              </div>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="p-4">
          <div className="grid grid-cols-4 gap-2">
            {memoryCardsState.map((card, index) => {
              const isFlipped = flippedCards.includes(index) || card.matched;
              
              return (
                <motion.button
                  key={index}
                  onClick={() => handleMemoryClick(index)}
                  whileHover={{ scale: isFlipped ? 1 : 1.05 }}
                  whileTap={{ scale: isFlipped ? 1 : 0.95 }}
                  className={`aspect-square rounded-xl flex items-center justify-center transition-all ${
                    isFlipped
                      ? card.matched
                        ? "bg-gradient-to-br from-[#4CAF50] to-[#66BB6A]"
                        : "bg-[#00A8E8]"
                      : "bg-gradient-to-br from-[#00A8E8] to-[#4FC3F7] shadow-lg"
                  }`}
                  style={{ perspective: 1000 }}
                >
                  <AnimatePresence mode="wait">
                    {isFlipped ? (
                      <motion.div
                        key="front"
                        initial={{ rotateY: 180, opacity: 0 }}
                        animate={{ rotateY: 0, opacity: 1 }}
                        exit={{ rotateY: -180, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <card.icon className={`w-8 h-8 ${card.matched ? "text-white" : "text-white"}`} />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="back"
                        initial={{ rotateY: -180, opacity: 0 }}
                        animate={{ rotateY: 0, opacity: 1 }}
                        exit={{ rotateY: 180, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Heart className="w-6 h-6 text-white/50" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
          
          <div className="mt-4 text-center">
            <span className="text-sm text-[#5a6872]">Zetten: {memoryMoves}</span>
          </div>
        </div>
      </div>
    );
  }

  // Speed Mode
  if (gameMode === "speed" && speedQuestion) {
    return (
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0D47A1] to-[#1565C0] p-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6" />
              <span className="font-bold">Speed Ronde</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-bold">{speedScore} pts</span>
              <span className="text-sm opacity-80">Ronde {speedRound + 1}</span>
            </div>
          </div>
        </div>

        {/* Timer Circle */}
        <div className="p-6 text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="36"
                fill="none"
                stroke="#E6EEF3"
                strokeWidth="8"
              />
              <motion.circle
                cx="40"
                cy="40"
                r="36"
                fill="none"
                stroke={speedTime <= 2 ? "#EF4444" : "#4CAF50"}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(speedTime / 5) * 226} 226`}
                animate={{ strokeDasharray: [`${(speedTime / 5) * 226} 226`] }}
                transition={{ duration: 0.2 }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-2xl font-bold ${speedTime <= 2 ? "text-red-500" : "text-[#2F3A40]"}`}>
                {speedTime}
              </span>
            </div>
          </div>

          <h3 className="text-lg font-bold text-[#2F3A40] mb-4">{speedQuestion.question}</h3>

          <div className="grid grid-cols-2 gap-2">
            {speedQuestion.options.map((option, index) => (
              <motion.button
                key={index}
                onClick={() => handleSpeedAnswer(index)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="p-3 rounded-xl bg-[#F7FAFC] border-2 border-[#B8E6F5] hover:border-[#4CAF50] transition-colors text-sm font-medium text-[#2F3A40]"
              >
                {option}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-[#E6EEF3]">
          <Button onClick={resetGame} variant="outline" className="w-full">
            Stoppen
          </Button>
        </div>
      </div>
    );
  }

  return null;
}
