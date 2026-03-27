import React from 'react';

interface PhilosophySliderProps {
    value: number;
    onChange: (value: number) => void;
    leftLabel?: string;
    rightLabel?: string;
}

export default function PhilosophySlider({ value, onChange, leftLabel = "功利主义", rightLabel = "义务论" }: PhilosophySliderProps) {
    return (
        <div className="w-full flex items-center gap-2 text-[10px] font-sans text-stone-400">
            <div className={`transition-colors duration-300 w-16 text-right ${value < 50 ? 'text-stone-600 font-bold' : ''}`}>{leftLabel}</div>

            <div className="flex-grow relative flex items-center">
                <div className="w-full h-1.5 bg-stone-200 rounded-full relative">
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={value}
                        onChange={(e) => onChange(Number(e.target.value))}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div
                        className="absolute top-0 left-0 h-full bg-stone-400 rounded-full transition-all duration-100"
                        style={{ width: `${value}%` }}
                    ></div>
                    <div
                        className="absolute w-2.5 h-2.5 bg-white border-2 border-stone-400 rounded-full shadow-sm transition-all duration-100 pointer-events-none"
                        style={{ left: `calc(${value}% - 5px)`, top: '50%', marginTop: '-5px' }}
                    ></div>
                </div>
            </div>

            <div className={`transition-colors duration-300 w-16 text-left ${value > 50 ? 'text-stone-600 font-bold' : ''}`}>{rightLabel}</div>
        </div>
    );
}
