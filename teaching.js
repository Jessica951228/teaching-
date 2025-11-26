import React, { useState, useEffect } from 'react';
import { Home, BookOpen, Gamepad2, Sparkles, RefreshCw, Trophy, Volume2, CheckCircle } from 'lucide-react';

const wordData = [
  { id: 1, singular: 'apple', plural: 'apples', suffix: 's', emoji: '🍎', color: 'bg-red-100' },
  { id: 2, singular: 'orange', plural: 'oranges', suffix: 's', emoji: '🍊', color: 'bg-orange-100' },
  { id: 3, singular: 'pen', plural: 'pens', suffix: 's', emoji: '🖊️', color: 'bg-blue-100' },
  { id: 4, singular: 'eraser', plural: 'erasers', suffix: 's', emoji: '🧼', color: 'bg-pink-100' },
  { id: 5, singular: 'lion', plural: 'lions', suffix: 's', emoji: '🦁', color: 'bg-yellow-100' },
  { id: 6, singular: 'sandwich', plural: 'sandwiches', suffix: 'es', emoji: '🥪', color: 'bg-green-100' },
  { id: 7, singular: 'pencil', plural: 'pencils', suffix: 's', emoji: '✏️', color: 'bg-yellow-50' },
  { id: 8, singular: 'horse', plural: 'horses', suffix: 's', emoji: '🐎', color: 'bg-amber-100' },
];

// Shuffle function for the game
const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export default function App() {
  const [view, setView] = useState('menu'); // menu, learn, game

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 font-sans text-slate-800 p-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-4xl bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden min-h-[600px] flex flex-col relative">
        
        {/* Header Navigation */}
        <div className="bg-slate-100 p-4 flex justify-between items-center border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Sparkles className="text-yellow-500 fill-yellow-500" />
            <h1 className="text-xl font-bold text-indigo-700">快樂學單字 (Plural Fun)</h1>
          </div>
          {view !== 'menu' && (
            <button 
              onClick={() => setView('menu')}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 rounded-full transition-all text-sm font-semibold"
            >
              <Home size={18} /> 回主選單
            </button>
          )}
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 overflow-y-auto">
          {view === 'menu' && <MainMenu setView={setView} />}
          {view === 'learn' && <LearnMode />}
          {view === 'game' && <MemoryGame />}
        </div>
      </div>
    </div>
  );
}

// --- Subcomponents ---

function MainMenu({ setView }) {
  return (
    <div className="h-full flex flex-col items-center justify-center gap-8 animate-fade-in">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-black text-slate-800 tracking-tight">準備好學習了嗎？</h2>
        <p className="text-slate-500 text-lg">選擇一個模式開始吧！</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-lg">
        <button 
          onClick={() => setView('learn')}
          className="group relative overflow-hidden bg-sky-400 hover:bg-sky-500 text-white rounded-2xl p-8 transition-all transform hover:scale-105 shadow-lg flex flex-col items-center text-center"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <BookOpen size={100} />
          </div>
          <BookOpen size={48} className="mb-4" />
          <h3 className="text-2xl font-bold mb-2">單字變身卡</h3>
          <p className="opacity-90">看看單字怎麼從單數變複數！</p>
        </button>

        <button 
          onClick={() => setView('game')}
          className="group relative overflow-hidden bg-rose-400 hover:bg-rose-500 text-white rounded-2xl p-8 transition-all transform hover:scale-105 shadow-lg flex flex-col items-center text-center"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Gamepad2 size={100} />
          </div>
          <Gamepad2 size={48} className="mb-4" />
          <h3 className="text-2xl font-bold mb-2">記憶對對碰</h3>
          <p className="opacity-90">挑戰你的記憶力，配對圖片和單字！</p>
        </button>
      </div>
    </div>
  );
}

function LearnMode() {
  const [index, setIndex] = useState(0);
  const [isPlural, setIsPlural] = useState(false);
  const currentWord = wordData[index];

  const nextCard = () => {
    setIsPlural(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % wordData.length);
    }, 200);
  };

  const prevCard = () => {
    setIsPlural(false);
    setTimeout(() => {
      setIndex((prev) => (prev === 0 ? wordData.length - 1 : prev - 1));
    }, 200);
  };

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const getStem = (wordObj) => {
    if (!wordObj.plural.endsWith(wordObj.suffix)) return wordObj.singular;
    return wordObj.plural.slice(0, -wordObj.suffix.length);
  };

  return (
    <div className="h-full flex flex-col items-center justify-center max-w-2xl mx-auto">
      
      {/* Progress Bar */}
      <div className="w-full flex justify-between items-center text-slate-400 mb-6 px-4">
        <span>Word {index + 1} of {wordData.length}</span>
        <div className="flex gap-1">
          {wordData.map((_, i) => (
            <div key={i} className={`h-2 w-2 rounded-full ${i === index ? 'bg-indigo-500' : 'bg-slate-200'}`} />
          ))}
        </div>
      </div>

      {/* Card */}
      <div 
        className={`w-full aspect-[4/3] md:aspect-[16/9] ${currentWord.color} rounded-3xl shadow-xl flex flex-col items-center justify-center relative cursor-pointer transition-all duration-500 transform hover:shadow-2xl overflow-hidden`}
        onClick={() => {
          setIsPlural(!isPlural);
          if (!isPlural) speak(currentWord.plural);
          else speak(currentWord.singular);
        }}
      >
        {/* Visual Content Area */}
        <div className="h-48 md:h-64 w-full flex items-center justify-center mb-4 relative">
          {!isPlural ? (
            // Singular View
            <div className="text-9xl md:text-[10rem] drop-shadow-sm select-none transition-transform duration-500 transform hover:scale-110">
              {currentWord.emoji}
            </div>
          ) : (
            // Plural View (Multiple Emojis)
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="text-7xl md:text-8xl absolute -translate-x-10 -translate-y-4 rotate-[-12deg] drop-shadow-sm select-none transition-all duration-500 scale-100 opacity-100 z-10">
                {currentWord.emoji}
              </div>
              <div className="text-7xl md:text-8xl absolute translate-x-10 -translate-y-4 rotate-[12deg] drop-shadow-sm select-none transition-all duration-500 scale-100 opacity-100 z-10">
                {currentWord.emoji}
              </div>
              <div className="text-7xl md:text-8xl absolute translate-y-8 rotate-[0deg] drop-shadow-sm select-none transition-all duration-500 scale-100 opacity-100 z-20">
                {currentWord.emoji}
              </div>
              
              {/* Sparkles */}
              <span className="absolute -top-4 -right-8 md:right-12 text-yellow-400 opacity-80 text-5xl animate-pulse">✨</span>
              <span className="absolute bottom-0 -left-8 md:left-12 text-yellow-400 opacity-80 text-5xl animate-pulse delay-75">✨</span>
            </div>
          )}
        </div>
        
        {/* Text Area */}
        <div className="text-5xl md:text-7xl font-black text-slate-800 tracking-wide flex items-baseline gap-1 bg-white/50 px-8 py-4 rounded-2xl backdrop-blur-sm z-30 shadow-sm">
           {!isPlural ? (
             <span>{currentWord.singular}</span>
           ) : (
             <span className="flex">
                {getStem(currentWord)}
                <span className="text-red-600 animate-bounce inline-block font-extrabold ml-0.5 filter drop-shadow-sm">
                  {currentWord.suffix}
                </span>
             </span>
           )}
        </div>
        
        <div className="absolute bottom-4 right-4 text-slate-500 flex items-center gap-2 text-sm bg-white/60 px-3 py-1 rounded-full z-30">
          <Volume2 size={16} /> 點擊切換
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-8 w-full justify-center">
        <button onClick={prevCard} className="p-4 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 transition-colors">
          Prev
        </button>
        <button 
          onClick={() => {
            setIsPlural(!isPlural);
            speak(isPlural ? currentWord.singular : currentWord.plural);
          }}
          className="px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-lg transition-transform active:scale-95 flex items-center gap-2 text-xl"
        >
          {isPlural ? '變回單數' : '變複數 (Make Plural!)'}
        </button>
        <button onClick={nextCard} className="p-4 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 transition-colors">
          Next
        </button>
      </div>
    </div>
  );
}

function MemoryGame() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [clearedCards, setClearedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const selectedWords = shuffleArray(wordData).slice(0, 6);
    const gameCards = selectedWords.flatMap(word => [
      { id: `emoji-${word.id}`, wordId: word.id, content: word.emoji, type: 'emoji', color: word.color },
      { id: `text-${word.id}`, wordId: word.id, content: word.plural, type: 'text', color: 'bg-white', suffix: word.suffix }
    ]);

    setCards(shuffleArray(gameCards));
    setFlipped([]);
    setMatched([]);
    setClearedCards([]);
    setMoves(0);
    setGameWon(false);
    setIsProcessing(false);
  };

  const handleCardClick = (id) => {
    if (isProcessing || clearedCards.includes(id) || matched.includes(id) || flipped.includes(id)) return;
    if (flipped.length >= 2) return;

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      setIsProcessing(true);

      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      if (firstCard.wordId === secondCard.wordId) {
        setMatched([...matched, firstId, secondId]);
        setTimeout(() => {
            setClearedCards(prev => [...prev, firstId, secondId]);
            setFlipped([]);
            setIsProcessing(false);
        }, 800); 
      } else {
        setTimeout(() => {
          setFlipped([]);
          setIsProcessing(false);
        }, 1000);
      }
    }
  };

  useEffect(() => {
    if (clearedCards.length > 0 && clearedCards.length === cards.length) {
      setGameWon(true);
    }
  }, [clearedCards, cards]);

  return (
    <div className="h-full flex flex-col items-center">
      <div className="flex justify-between w-full max-w-3xl mb-6 items-center px-4">
        <div className="text-slate-600 font-semibold bg-slate-100 px-4 py-2 rounded-lg">
          Moves: {moves}
        </div>
        <button 
          onClick={initializeGame}
          className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-bold bg-indigo-50 px-4 py-2 rounded-lg transition-colors"
        >
          <RefreshCw size={20} /> 重來
        </button>
      </div>

      {!gameWon ? (
        <div className="grid grid-cols-3 md:grid-cols-4 gap-3 md:gap-4 w-full max-w-3xl">
          {cards.map(card => {
            const isFlipped = flipped.includes(card.id) || matched.includes(card.id);
            const isMatched = matched.includes(card.id);
            const isCleared = clearedCards.includes(card.id);
            
            return (
              <div 
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                className={`aspect-square relative cursor-pointer perspective-1000 ${isCleared ? 'invisible pointer-events-none' : ''}`}
              >
                <div className={`w-full h-full transition-all duration-500 transform style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                  {/* Front (Hidden - Back of card) */}
                  <div className={`absolute w-full h-full bg-indigo-500 rounded-xl shadow-md backface-hidden flex items-center justify-center border-4 border-white`}>
                    <Sparkles className="text-white/30" size={32} />
                  </div>
                  
                  {/* Back (Revealed - Content) */}
                  <div 
                    className={`absolute w-full h-full ${isMatched ? 'bg-green-100 border-green-500' : card.color} rounded-xl shadow-lg border-4 ${isMatched ? 'border-green-500' : 'border-white'} rotate-y-180 backface-hidden flex items-center justify-center transition-colors duration-300`}
                  >
                     <div className="flex flex-col items-center p-2 text-center w-full relative">
                        {isMatched ? (
                            <div className="animate-bounce-in">
                                <CheckCircle size={48} className="text-green-500 drop-shadow-sm" />
                            </div>
                        ) : (
                            <div className="flex items-center justify-center">
                                {/* Special handling for emoji cards in game mode: Show multiple emojis if it is a PLURAL concept? 
                                    Actually, usually matching game matches "Word" to "Image". 
                                    Let's keep the image single for clarity in small cards, or make it double?
                                    Since the user asked for plural visualization, let's keep the game simple:
                                    Image (Single Item) <-> Word (Plural Text).
                                    Wait, strictly speaking "Apples" should match "Multiple Apples".
                                    But for icon clarity in small grid, keeping it simple is often better.
                                    However, to be consistent with the user's request, let's make the emoji card in the game show 2 items if the user assumes these represent the plural words.
                                    But currently the data structure maps Singular Emoji to Plural Word.
                                    Let's stick to the single large emoji for clear recognition in the small grid, 
                                    unless the user specifically asked for Game Mode changes too.
                                    User said "複數的那一塊...變成複數個", likely referring to the Learn Mode logic we just discussed.
                                    I will leave Game Mode cards as single distinctive icons to prevent visual clutter in the grid.
                                */}
                                <span className={`${card.type === 'emoji' ? 'text-4xl md:text-6xl' : 'text-lg md:text-2xl font-bold text-slate-700'}`}>
                                {card.type === 'text' ? (
                                    <span>
                                    {card.content.slice(0, -card.suffix.length)}
                                    <span className="text-red-500">{card.suffix}</span>
                                    </span>
                                ) : card.content}
                                </span>
                            </div>
                        )}
                     </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-full animate-bounce-in">
          <Trophy size={80} className="text-yellow-400 mb-4 drop-shadow-lg" />
          <h2 className="text-3xl font-bold text-slate-800 mb-2">太棒了！全部完成！</h2>
          <p className="text-slate-500 mb-6">你總共用了 {moves} 步。</p>
          <button 
            onClick={initializeGame}
            className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-indigo-700 transition-all transform hover:scale-105"
          >
            再玩一次
          </button>
        </div>
      )}
    </div>
  );
}