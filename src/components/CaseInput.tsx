import React from 'react';

interface CaseInputProps {
    value: string;
    onChange: (value: string) => void;
    isAnalyzing: boolean;
}

export default function CaseInput({ value, onChange, isAnalyzing }: CaseInputProps) {
    return (
        <div className="w-full relative group z-20">
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="输入您的道德困境..."
                className="w-full bg-white border border-stone-200 rounded-xl shadow-sm px-6 py-6 focus:outline-none focus:ring-2 focus:ring-stone-400/20 focus:border-stone-400 text-lg font-light tracking-wide text-stone-700 placeholder:text-stone-300 resize-none min-h-[120px]"
                disabled={isAnalyzing}
            />
        </div>
    );
}
