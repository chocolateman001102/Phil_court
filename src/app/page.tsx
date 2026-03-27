'use client';

import React, { useState } from 'react';
import CourtLayout from '@/components/CourtLayout';
import CaseInput from '@/components/CaseInput';
import VerdictDisplay from '@/components/VerdictDisplay';
import ControlPanel from '@/components/ControlPanel';
import PhilosophySlider from '@/components/PhilosophySlider';

export default function Home() {
  // Moral Philosophy
  const [philosophyValue, setPhilosophyValue] = useState(50); // Utilitarian vs Deontological
  const [rationalismValue, setRationalismValue] = useState(50); // Rationalism vs Emotionalism
  const [relativismValue, setRelativismValue] = useState(50); // Relativism vs Universalism
  const [individualismValue, setIndividualismValue] = useState(50); // Individualism vs Collectivism
  const [freeWillValue, setFreeWillValue] = useState(50); // Free Will vs Determinism
  const [hedonismValue, setHedonismValue] = useState(50); // Hedonism vs Asceticism

  // Social & Legal Philosophy
  const [libertyValue, setLibertyValue] = useState(50); // Liberty vs Authority
  const [equalityValue, setEqualityValue] = useState(50); // Equality vs Hierarchy
  const [retributionValue, setRetributionValue] = useState(50); // Retributive vs Restorative Justice
  const [naturalismValue, setNaturalismValue] = useState(50); // Natural Law vs Legal Positivism
  const [consequenceValue, setConsequenceValue] = useState(50); // Strict Liability vs Intent-Based
  const [feminismValue, setFeminismValue] = useState(50); // Feminism vs Patriarchy

  const [caseDescription, setCaseDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [verdict, setVerdict] = useState<{ score: number; analysis: string } | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleJudge = async () => {
    if (!caseDescription.trim()) return;

    setIsAnalyzing(true);
    setVerdict(null);
    setHasSearched(true);

    try {
      const response = await fetch('/api/judge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caseDescription,
          philosophyValue,
          rationalismValue,
          relativismValue,
          individualismValue,
          freeWillValue,
          hedonismValue,
          libertyValue,
          equalityValue,
          retributionValue,
          naturalismValue,
          consequenceValue,
          feminismValue,
        }),
      });

      const data = await response.json();

      setTimeout(() => {
        setVerdict({
          score: data.score,
          analysis: data.analysis,
        });
        setIsAnalyzing(false);
      }, 1500);

    } catch (error) {
      console.error('Judgment failed:', error);
      setIsAnalyzing(false);
    }
  };

  return (
    <CourtLayout>
      <div className={`w-full transition-all duration-700 ease-in-out flex ${hasSearched ? 'flex-row h-[80vh]' : 'flex-col items-center mt-[5vh]'}`}>

        {/* Left Column (Main Content) */}
        <div className={`transition-all duration-700 ${hasSearched ? 'w-2/3 pr-8 flex flex-col' : 'w-full max-w-2xl flex flex-col items-center'}`}>

          {/* Title */}
          <div className={`transition-all duration-700 ${hasSearched ? 'mb-4 text-left' : 'mb-12 text-center'}`}>
            <h2 className={`${hasSearched ? 'text-2xl' : 'text-5xl'} font-bold text-stone-800 tracking-tight mb-2 font-serif`}>
              哲学法庭
            </h2>
            <p className="text-stone-400 uppercase tracking-[0.3em] text-[10px] font-sans">
              PHILOSOPHY COURT
            </p>
          </div>

          {/* Input Area */}
          <div className={`w-full relative z-20 mb-8 ${hasSearched ? 'flex-shrink-0' : ''}`}>
            <CaseInput
              value={caseDescription}
              onChange={setCaseDescription}
              isAnalyzing={isAnalyzing}
            />
          </div>

          {/* Results Area */}
          {hasSearched && (
            <div className="w-full flex-grow overflow-y-auto pr-2">
              <VerdictDisplay
                score={verdict?.score ?? null}
                analysis={verdict?.analysis ?? null}
                isVisible={!!verdict}
              />
            </div>
          )}

          {/* Philosophy Sliders - Only visible in initial state */}
          {!hasSearched && (
            <div className="w-full max-w-5xl space-y-3 mb-6">
              <h3 className="text-[10px] font-bold text-stone-500 uppercase tracking-wide text-center">
                Moral Calibration
              </h3>

              {/* Two columns - 5 sliders each */}
              <div className="grid grid-cols-2 gap-4">
                {/* Left Column - 5 sliders */}
                <div className="space-y-3">
                  <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                      value={philosophyValue}
                      onChange={setPhilosophyValue}
                      leftLabel="功利主义"
                      rightLabel="义务论"
                    />
                  </div>

                  <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                      value={rationalismValue}
                      onChange={setRationalismValue}
                      leftLabel="理性主义"
                      rightLabel="情感主义"
                    />
                  </div>

                  <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                      value={relativismValue}
                      onChange={setRelativismValue}
                      leftLabel="相对主义"
                      rightLabel="普遍主义"
                    />
                  </div>

                  <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                      value={individualismValue}
                      onChange={setIndividualismValue}
                      leftLabel="个人主义"
                      rightLabel="集体主义"
                    />
                  </div>

                  <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                      value={freeWillValue}
                      onChange={setFreeWillValue}
                      leftLabel="自由意志"
                      rightLabel="决定论"
                    />
                  </div>

                  <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                      value={hedonismValue}
                      onChange={setHedonismValue}
                      leftLabel="享乐主义"
                      rightLabel="禁欲主义"
                    />
                  </div>
                </div>

                {/* Right Column - 5 sliders */}
                <div className="space-y-3">
                  <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                      value={libertyValue}
                      onChange={setLibertyValue}
                      leftLabel="自由主义"
                      rightLabel="权威主义"
                    />
                  </div>

                  <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                      value={equalityValue}
                      onChange={setEqualityValue}
                      leftLabel="平等主义"
                      rightLabel="等级主义"
                    />
                  </div>

                  <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                      value={retributionValue}
                      onChange={setRetributionValue}
                      leftLabel="报应正义"
                      rightLabel="恢复正义"
                    />
                  </div>

                  <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                      value={naturalismValue}
                      onChange={setNaturalismValue}
                      leftLabel="自然法"
                      rightLabel="法律实证"
                    />
                  </div>

                  <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                      value={consequenceValue}
                      onChange={setConsequenceValue}
                      leftLabel="严格责任"
                      rightLabel="意图责任"
                    />
                  </div>

                  <div className="p-3 bg-stone-50 rounded-lg border border-stone-100">
                    <PhilosophySlider
                      value={feminismValue}
                      onChange={setFeminismValue}
                      leftLabel="女权主义"
                      rightLabel="父权主义"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Button (Only visible in initial state or moved?) 
                User said "button at the bottom". In split view, maybe it stays at the bottom of the left column?
            */}
          <div className={`${hasSearched ? 'mt-4' : 'mb-12'}`}>
            <button
              onClick={handleJudge}
              disabled={!caseDescription.trim() || isAnalyzing}
              className={`
                    px-10 py-3 rounded-full font-medium tracking-widest text-sm shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0
                    ${!caseDescription.trim() || isAnalyzing
                  ? 'bg-stone-200 text-stone-400 cursor-not-allowed shadow-none'
                  : 'bg-stone-800 text-stone-50 hover:bg-stone-700 shadow-stone-300'
                }
                    `}
            >
              {isAnalyzing ? '审判中...' : '提交审判'}
            </button>
          </div>
        </div>

        {/* Right Column (Console) */}
        {hasSearched && (
          <div className="w-1/3 h-full animate-in fade-in slide-in-from-right-8 duration-700">
            <ControlPanel
              philosophyValue={philosophyValue}
              onPhilosophyChange={setPhilosophyValue}
              rationalismValue={rationalismValue}
              onRationalismChange={setRationalismValue}
              relativismValue={relativismValue}
              onRelativismChange={setRelativismValue}
              individualismValue={individualismValue}
              onIndividualismChange={setIndividualismValue}
              freeWillValue={freeWillValue}
              onFreeWillChange={setFreeWillValue}
              hedonismValue={hedonismValue}
              onHedonismChange={setHedonismValue}
              libertyValue={libertyValue}
              onLibertyChange={setLibertyValue}
              equalityValue={equalityValue}
              onEqualityChange={setEqualityValue}
              retributionValue={retributionValue}
              onRetributionChange={setRetributionValue}
              naturalismValue={naturalismValue}
              onNaturalismChange={setNaturalismValue}
              consequenceValue={consequenceValue}
              onConsequenceChange={setConsequenceValue}
              feminismValue={feminismValue}
              onFeminismChange={setFeminismValue}
            />
          </div>
        )}

      </div>
    </CourtLayout>
  );
}
