import React from 'react';
import { FaClock, FaMousePointer, FaCheck, FaSyncAlt, FaRedo } from 'react-icons/fa';

function ScoreBoards({moves, matchedCount, totalPairs,time, onReset}) {
    const isGameComplete = matchedCount === totalPairs;
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    const formattedTime = `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;

    return (
        <div className="text-center mb-6">
            <div className="flex justify-center gap-8 mb-4">
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <p className="text-sm text-indigo-200 flex items-center justify-center gap-1">
                        <FaClock className="text-indigo-300" /> Waktu
                    </p>
                    <p className="text-2xl font-bold text-white">{formattedTime}</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <p className= "text-sm text-indigo-200 flex items-center justify-center gap-1">
                        <FaMousePointer className="text-indigo-300" /> Percobaan
                    </p>
                    <p className = 'text-2xl font-bold text-white'>{moves}</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <p className="text-sm text-indigo-200 flex items-center justify-center gap-1">
                        <FaCheck className="text-indigo-300" /> Ditemukan
                    </p>
                    <p className="text-2xl font-bold text-white">{matchedCount} / {totalPairs}</p>
                </div>
            </div>
            
        

            {isGameComplete && (
                <p className="text-yellow-300 font-bold text-lg mb-2 animate-pulse">
                    Selamat! Kamu menang dalam {moves} percobaan! 
                </p>
            )}

            <button 
                onClick={onReset}
                className="px-8 py-2.5 bg-gradient-to-r from-yellow-400 to-amber-400 text-indigo-950 font-bold rounded-full transition-all duration-200 shadow-lg shadow-yellow-500/25 hover:shadow-xl hover:shadow-yellow-400/30 hover:scale-105 active:scale-95 flex items-center gap-2 mx-auto"
            >
                {isGameComplete ? <FaRedo/> : <FaSyncAlt/>}
                {isGameComplete ? 'Main Lagi' : 'Acak Ulang '}
            </button>
        </div>  
    );
}

export default ScoreBoards;