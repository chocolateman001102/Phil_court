import React from 'react';

interface VerdictDisplayProps {
    score: number | null;
    analysis: string | null;
    isVisible: boolean;
}

export default function VerdictDisplay({ score, analysis, isVisible }: VerdictDisplayProps) {
    if (!isVisible) return null;

    // Color logic: red < 50, yellow = 50, green > 50
    const isNeutral = score === 50;
    const isGuilty = score !== null && score < 50;
    const isJustified = score !== null && score > 50;

    let verdictColor = 'text-stone-600';
    let ringColor = 'text-stone-400';
    let dotColor = 'bg-stone-400';

    if (isNeutral) {
        verdictColor = 'text-amber-600';
        ringColor = 'text-amber-500';
        dotColor = 'bg-amber-500';
    } else if (isGuilty) {
        verdictColor = 'text-rose-600';
        ringColor = 'text-rose-500';
        dotColor = 'bg-rose-500';
    } else if (isJustified) {
        verdictColor = 'text-emerald-600';
        ringColor = 'text-emerald-500';
        dotColor = 'bg-emerald-500';
    }

    return (
        <div className="w-full p-8 bg-white border border-stone-100 rounded-2xl shadow-xl shadow-stone-200/50 mt-12 animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-forwards">
            <h2 className={`text-xl mb-8 ${verdictColor} font-bold uppercase tracking-widest flex items-center justify-between border-b border-stone-100 pb-4`}>
                <span className="flex items-center gap-3">
                    <span className={`w-2 h-2 rounded-full ${dotColor} animate-pulse`}></span>
                    最终判决
                </span>
                <span className="text-[10px] font-mono opacity-40 text-stone-400 tracking-normal">
                    CASE_ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
                </span>
            </h2>

            <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="relative w-32 h-32 flex-shrink-0">
                    <svg className="w-full h-full -rotate-90 relative z-10" viewBox="0 0 100 100">
                        <circle
                            className="text-stone-100"
                            strokeWidth="6"
                            stroke="currentColor"
                            fill="transparent"
                            r="42"
                            cx="50"
                            cy="50"
                        />
                        <circle
                            className={ringColor}
                            strokeWidth="6"
                            strokeDasharray={263.89}
                            strokeDashoffset={263.89 - (263.89 * (score || 0)) / 100}
                            stroke="currentColor"
                            fill="transparent"
                            r="42"
                            cx="50"
                            cy="50"
                            style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)' }}
                        />
                    </svg>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-20">
                        <div className={`text-2xl font-bold ${verdictColor} tracking-tighter`}>{score}%</div>
                        <div className="text-[8px] text-stone-400 uppercase tracking-widest mt-0.5">正当性</div>
                    </div>
                </div>

                <div className="flex-grow space-y-4">
                    <h3 className="text-stone-400 text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                        本庭分析
                    </h3>
                    <p className="text-stone-600 leading-loose font-light text-sm border-l-2 border-stone-200 pl-6 py-1">
                        {analysis}
                    </p>
                </div>
            </div>
        </div>
    );
}
