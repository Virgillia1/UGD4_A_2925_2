'use client'

import React, { useState, useEffect } from 'react'
import GameBoard from '../components/GameBoard'
import ScoreBoards from '../components/ScoreBoards'
import { GiCardJoker } from 'react-icons/gi'
import {FaAppleAlt,FaLemon,FaHeart,FaStar,FaGem,FaLeaf,FaBolt,FaMoon,FaSmile,FaMeh,FaSkull} from 'react-icons/fa'

const ALL_ICONS = [
  { icon: FaAppleAlt, color: '#ef4444' },
  { icon: FaLemon, color: '#eab308' },
  { icon: FaHeart, color: '#ec4899' },
  { icon: FaStar, color: '#f97316' },
  { icon: FaGem, color: '#06b6d4' },
  { icon: FaLeaf, color: '#22c55e' },
  { icon: FaBolt, color: '#facc15' },
  { icon: FaMoon, color: '#6366f1' }
]

const shuffleArray = (array) => {
  const shuffled = [...array]

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  return shuffled
}

const createCards = (pairs) => {
  const icons = ALL_ICONS.slice(0, pairs)

  const paired = icons.flatMap((item, index) => [
    { id: index * 2, icon: item.icon, color: item.color, pairId: index },
    { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index }
  ])

  return shuffleArray(paired)
}

export default function Home() {

  const [difficulty, setDifficulty] = useState(4)
  const [cards, setCards] = useState([])
  const [flippedCards, setFlippedCards] = useState([])
  const [matchedCards, setMatchedCards] = useState([])
  const [moves, setMoves] = useState(0)
  const [time, setTime] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
  if (!mounted) return
    setCards(createCards(difficulty))
    setFlippedCards([])
    setMatchedCards([])
    setMoves(0)
    setTime(0)
  }, [difficulty, mounted])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    
    const interval = setInterval(() => {
      setTime(prev=> prev + 1)
      }, 1000);

      return() => clearInterval(interval)

  }, [mounted])

  useEffect(() => {

    if (flippedCards.length === 2) {

      const [firstId, secondId] = flippedCards

      const firstCard = cards.find(c => c.id === firstId)
      const secondCard = cards.find(c => c.id === secondId)

      setMoves(prev => prev + 1)

      if (firstCard.pairId === secondCard.pairId) {
        setMatchedCards(prev => [...prev, firstId, secondId])
        setFlippedCards([])
      } 
      else {

        const timer = setTimeout(() => {
          setFlippedCards([])
        }, 800)

        return () => clearTimeout(timer)
      }
    }

  }, [flippedCards, cards])

  const handleCardFlip = (id) => {

    if (flippedCards.length < 2 && !flippedCards.includes(id)) {
      setFlippedCards(prev => [...prev, id])
    }

  }

  const resetGame = () => {
    setCards(createCards(difficulty))
    setFlippedCards([])
    setMatchedCards([])
    setMoves(0)
    setTime(0)

  }

  return (

    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 p-4 relative overflow-hidden">

      {/* background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute top-10 right-1/3 w-40 h-40 bg-pink-600/10 rounded-full blur-2xl" />

      </div>

      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-5xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-pink-300 to-purple-300 animate-gradient-text animate-float flex items-center gap-3">

            <GiCardJoker className="text-yellow-300 text-5xl drop-shadow-lg" />

            Memory Card

          </h1>

        {/* Difficulty Selector */}

        <div className="flex gap-3 mb-5">
          <button
            onClick={() => setDifficulty(4)}
            className={`px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 transition-all duration-200
            ${difficulty === 4? "bg-gradient-to-r from-yellow-400 to-amber-400 text-indigo-950 shadow-lg scale-105": "bg-white/10 text-white/80 border border-white/10 hover:bg-white/20 hover:text-white hover:scale-105"}`}>
            <FaSmile />
            Easy (4)
          </button>

          <button
            onClick={() => setDifficulty(6)}
            className={`px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 transition-all duration-200
            ${difficulty === 6? "bg-gradient-to-r from-yellow-400 to-amber-400 text-indigo-950 shadow-lg scale-105": "bg-white/10 text-white/80 border border-white/10 hover:bg-white/20 hover:text-white hover:scale-105"}`}>
            <FaMeh />
            Medium (6)
          </button>

          <button
            onClick={() => setDifficulty(8)}
            className={`px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 transition-all duration-200
            ${difficulty === 8? "bg-gradient-to-r from-yellow-400 to-amber-400 text-indigo-950 shadow-lg scale-105": "bg-white/10 text-white/80 border border-white/10 hover:bg-white/20 hover:text-white hover:scale-105"}`}>
            <FaSkull />
            Hard (8)
          </button>

        </div>

        <ScoreBoards
          moves={moves}
          time={time}
          matchedCount={matchedCards.length / 2}
          totalPairs={difficulty}
          onReset={resetGame}
        />

        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl shadow-2xl shadow-purple-900/30">

          <GameBoard
            cards={cards}
            flippedCards={flippedCards}
            matchedCards={matchedCards}
            onFlip={handleCardFlip}
          />

        </div>

      </div>

    </div>

  )

}