import React from 'react';
import PhilosophySlider from './PhilosophySlider';

interface ControlPanelProps {
    philosophyValue: number;
    onPhilosophyChange: (value: number) => void;
    rationalismValue: number;
    onRationalismChange: (value: number) => void;
    relativismValue: number;
    onRelativismChange: (value: number) => void;
    individualismValue: number;
    onIndividualismChange: (value: number) => void;
    freeWillValue: number;
    onFreeWillChange: (value: number) => void;
    hedonismValue: number;
    onHedonismChange: (value: number) => void;
    libertyValue: number;
    onLibertyChange: (value: number) => void;
    equalityValue: number;
    onEqualityChange: (value: number) => void;
    retributionValue: number;
    onRetributionChange: (value: number) => void;
    naturalismValue: number;
    onNaturalismChange: (value: number) => void;
    consequenceValue: number;
    onConsequenceChange: (value: number) => void;
    feminismValue: number;
    onFeminismChange: (value: number) => void;
}

export default function ControlPanel({
    philosophyValue,
    onPhilosophyChange,
    rationalismValue,
    onRationalismChange,
    relativismValue,
    onRelativismChange,
    individualismValue,
    onIndividualismChange,
    freeWillValue,
    onFreeWillChange,
    hedonismValue,
    onHedonismChange,
    libertyValue,
    onLibertyChange,
    equalityValue,
    onEqualityChange,
    retributionValue,
    onRetributionChange,
    naturalismValue,
    onNaturalismChange,
    consequenceValue,
    onConsequenceChange,
    feminismValue,
    onFeminismChange
}: ControlPanelProps) {
    return (
        <div className="w-full h-full bg-white border-l border-stone-200 p-6 flex flex-col gap-4 shadow-[-10px_0_30px_rgba(0,0,0,0.02)] overflow-y-auto">
            <div className="border-b border-stone-100 pb-4 flex-shrink-0">
                <h3 className="text-sm font-bold text-stone-800 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-stone-800 rounded-full"></span>
                    Control Console
                </h3>
                <p className="text-[10px] text-stone-400 mt-1 font-mono">
                    ADJUST PARAMETERS
                </p>
            </div>

            <div className="space-y-4 flex-grow">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wide block">
                    Moral Calibration
                </label>

                {/* Utilitarian vs Deontological */}
                <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                        value={philosophyValue}
                        onChange={onPhilosophyChange}
                        leftLabel="功利主义"
                        rightLabel="义务论"
                    />
                </div>

                {/* Rationalism vs Emotionalism */}
                <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                        value={rationalismValue}
                        onChange={onRationalismChange}
                        leftLabel="理性主义"
                        rightLabel="情感主义"
                    />
                </div>

                {/* Relativism vs Universalism */}
                <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                        value={relativismValue}
                        onChange={onRelativismChange}
                        leftLabel="相对主义"
                        rightLabel="普遍主义"
                    />
                </div>

                {/* Individualism vs Collectivism */}
                <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                        value={individualismValue}
                        onChange={onIndividualismChange}
                        leftLabel="个人主义"
                        rightLabel="集体主义"
                    />
                </div>

                {/* Free Will vs Determinism */}
                <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                        value={freeWillValue}
                        onChange={onFreeWillChange}
                        leftLabel="自由意志"
                        rightLabel="决定论"
                    />
                </div>

                {/* Hedonism vs Asceticism */}
                <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                        value={hedonismValue}
                        onChange={onHedonismChange}
                        leftLabel="享乐主义"
                        rightLabel="禁欲主义"
                    />
                </div>

                {/* Liberty vs Authority */}
                <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                        value={libertyValue}
                        onChange={onLibertyChange}
                        leftLabel="自由主义"
                        rightLabel="权威主义"
                    />
                </div>

                {/* Equality vs Hierarchy */}
                <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                        value={equalityValue}
                        onChange={onEqualityChange}
                        leftLabel="平等主义"
                        rightLabel="等级主义"
                    />
                </div>

                {/* Retributive vs Restorative Justice */}
                <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                        value={retributionValue}
                        onChange={onRetributionChange}
                        leftLabel="报应正义"
                        rightLabel="恢复正义"
                    />
                </div>

                {/* Natural Law vs Legal Positivism */}
                <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                        value={naturalismValue}
                        onChange={onNaturalismChange}
                        leftLabel="自然法"
                        rightLabel="法律实证"
                    />
                </div>

                {/* Strict Liability vs Intent-Based */}
                <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                        value={consequenceValue}
                        onChange={onConsequenceChange}
                        leftLabel="严格责任"
                        rightLabel="意图责任"
                    />
                </div>

                {/* Feminism vs Patriarchy */}
                <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                        value={feminismValue}
                        onChange={onFeminismChange}
                        leftLabel="女权主义"
                        rightLabel="父权主义"
                    />
                </div>
            </div>

            <div className="mt-auto pt-4 border-t border-stone-100 flex-shrink-0">
                <div className="flex justify-between text-[10px] text-stone-400 font-mono">
                    <span>STATUS: ONLINE</span>
                    <span>LATENCY: 12ms</span>
                </div>
            </div>
        </div>
    );
}
