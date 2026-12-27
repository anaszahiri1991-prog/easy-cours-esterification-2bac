/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FlaskConical, Beaker, ArrowRight, ArrowLeft, RefreshCw, Info, Settings2, Activity, Droplets } from 'lucide-react';
import { ACIDS, ALCOHOLS } from './constants';
import { MoleculeRenderer } from './components/MoleculeRenderer';
import { createEster, WATER } from './utils';

type ReactionMode = 'esterification' | 'hydrolysis';

export default function App() {
  const [selectedAcid, setSelectedAcid] = useState(ACIDS[0]);
  const [selectedAlcohol, setSelectedAlcohol] = useState(ALCOHOLS[0]);
  const [mode, setMode] = useState<ReactionMode>('esterification');
  const [isReacting, setIsReacting] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [reactionProgress, setReactionProgress] = useState(0);

  const currentEster = useMemo(() => createEster(selectedAcid, selectedAlcohol), [selectedAcid, selectedAlcohol]);

  const handleStartReaction = () => {
    setIsReacting(true);
    setReactionProgress(0);
    
    const duration = 2000;
    const interval = 20;
    const step = 100 / (duration / interval);
    
    const timer = setInterval(() => {
      setReactionProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + step;
      });
    }, interval);

    setTimeout(() => {
      setIsReacting(false);
      setShowResult(true);
      setReactionProgress(0);
    }, duration);
  };

  const handleReset = () => {
    setShowResult(false);
    setIsReacting(false);
    setReactionProgress(0);
  };

  return (
    <div className="min-h-screen bg-bg-dark text-slate-200 font-sans flex flex-col overflow-hidden">
      {/* Top Nav */}
      <nav className="border-b border-white/10 px-3 sm:px-8 py-4 flex flex-wrap gap-3 justify-between items-center bg-black/40 backdrop-blur-md z-50">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 rounded-full border border-amber-500/50 flex items-center justify-center text-amber-500 font-serif italic">
            C
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-slate-500">
            Simulateur de Cinétique Chimique v2.4
          </span>
        </div>
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex bg-white/5 rounded-full border border-white/10 p-1">
            <button
              onClick={() => { setMode('esterification'); handleReset(); }}
              className={`px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all ${mode === 'esterification' ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Estérification
            </button>
            <button
              onClick={() => { setMode('hydrolysis'); handleReset(); }}
              className={`px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all ${mode === 'hydrolysis' ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Hydrolyse
            </button>
          </div>
          <span className="text-[11px] uppercase tracking-widest text-amber-200/40">ID: 882-ORG-CHEM</span>
        </div>
      </nav>

      <main className="flex-1 grid grid-cols-12 gap-0 overflow-auto md:overflow-hidden">
        {/* Main Simulation Area */}
        <section className="col-span-12 lg:col-span-8 border-r border-white/10 p-6 md:p-10 flex flex-col relative">
          <div className="mb-10 relative z-10">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-serif italic text-white mb-2 leading-tight tracking-tight"
            >
              Équilibre {mode === 'esterification' ? 'd\'estérification' : 'd\'hydrolyse'}
            </motion.h1>
            <p className="text-slate-400 font-light max-w-xl text-sm italic">
              {mode === 'esterification' 
                ? "Formation d'un ester et d'eau à partir d'un acide carboxylique et d'un alcool."
                : "Décomposition d'un ester par l'eau pour régénérer l'acide et l'alcool."}
            </p>
          </div>

          <div className="flex-1 flex flex-col justify-center items-center relative py-12">
            {/* Reaction stage with background elements */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <div className="w-[60%] h-[60%] border border-white/20 rounded-full animate-[spin_20s_linear_infinite]" />
              <div className="absolute w-[40%] h-[40%] border border-white/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            </div>

            <div className="w-full relative z-10 flex flex-col items-center">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={showResult ? 'products' : 'reactants'}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-wrap items-center justify-center gap-6 md:gap-12"
                >
                  {/* Molecule 1 */}
                  <div className="flex flex-col items-center gap-4 group">
                    <div className="relative">
                      <div className="absolute inset-0 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all duration-700" />
                      <div className="bg-white/[0.03] rounded-3xl p-6 border border-white/5 backdrop-blur-sm h-48 w-48 flex items-center justify-center relative overflow-hidden">
                        <MoleculeRenderer 
                          molecule={showResult 
                            ? (mode === 'esterification' ? currentEster : selectedAcid)
                            : (mode === 'esterification' ? selectedAcid : currentEster)
                          } 
                          scale={2.5} 
                        />
                        {isReacting && (
                          <motion.div 
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: [0, 1.5, 2], opacity: [0, 0.5, 0] }}
                            transition={{ repeat: Infinity, duration: 1 }}
                            className="absolute inset-0 bg-amber-500/20 rounded-full"
                          />
                        )}
                      </div>
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-sans font-bold">
                      {showResult 
                        ? (mode === 'esterification' ? 'Ester' : 'Acide')
                        : (mode === 'esterification' ? 'Acide' : 'Ester')}
                    </div>
                  </div>

                  <div className="text-2xl text-slate-700 font-serif">+</div>

                  {/* Molecule 2 */}
                  <div className="flex flex-col items-center gap-4 group">
                    <div className="relative">
                       <div className="absolute inset-0 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-all duration-700" />
                      <div className="bg-white/[0.03] rounded-3xl p-6 border border-white/5 backdrop-blur-sm h-48 w-48 flex items-center justify-center relative overflow-hidden">
                        <MoleculeRenderer 
                          molecule={showResult 
                            ? (mode === 'esterification' ? WATER : selectedAlcohol)
                            : (mode === 'esterification' ? selectedAlcohol : WATER)
                          } 
                          scale={2.5} 
                        />
                        {isReacting && (
                          <motion.div 
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: [0, 1.5, 2], opacity: [0, 0.3, 0] }}
                            transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                            className="absolute inset-0 bg-blue-500/20 rounded-full"
                          />
                        )}
                      </div>
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-sans font-bold">
                      {showResult 
                        ? (mode === 'esterification' ? 'Eau' : 'Alcool')
                        : (mode === 'esterification' ? 'Alcool' : 'Eau')}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Reaction Dynamics Overlay during reaction */}
              {isReacting && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 overflow-hidden">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ 
                        x: Math.random() * 400 - 200, 
                        y: Math.random() * 200 - 100,
                        opacity: 0 
                      }}
                      animate={{ 
                        x: Math.random() * 400 - 200, 
                        y: Math.random() * 200 - 100,
                        opacity: [0, 1, 0],
                        scale: [0.5, 1.2, 0.5]
                      }}
                      transition={{ 
                        duration: Math.random() * 1 + 0.5, 
                        repeat: Infinity,
                        delay: Math.random() * 1
                      }}
                      className="absolute w-1 h-1 rounded-full bg-amber-400"
                    />
                  ))}
                </div>
              )}

              {/* Progress Bar */}
              {isReacting && (
                <div className="mt-8 w-64 h-0.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${reactionProgress}%` }}
                    className="h-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"
                  />
                </div>
              )}

              {/* Reaction Action Control */}
              <div className="mt-12 flex flex-col items-center">
                <button
                  disabled={isReacting}
                  onClick={showResult ? handleReset : handleStartReaction}
                  className={`group relative overflow-hidden px-10 py-3 rounded-full font-bold text-[11px] uppercase tracking-widest transition-all duration-300 border ${
                    showResult 
                      ? 'border-slate-700 text-slate-400 hover:text-white hover:border-white' 
                      : 'border-amber-500/50 text-amber-500 hover:bg-amber-500 hover:text-black'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-3">
                    {isReacting ? (
                      <>
                        <Activity className="animate-pulse" size={14} />
                        Réaction en cours...
                      </>
                    ) : showResult ? (
                      <>
                        <RefreshCw size={14} />
                        Nouvelle Simulation
                      </>
                    ) : (
                      <>
                        {mode === 'esterification' ? <FlaskConical size={14} /> : <Droplets size={14} />}
                        Lancer la réaction
                      </>
                    )}
                  </span>
                </button>

                <div className="mt-8 px-6 py-2 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-sm">
                  <span className="text-[12px] font-serif italic text-amber-500/80">
                    {mode === 'esterification' ? (
                      <>R-COOH + R'-OH <span className="mx-2 text-slate-600">⇌</span> R-COOR' + H₂O</>
                    ) : (
                      <>R-COOR' + H₂O <span className="mx-2 text-slate-600">⇌</span> R-COOH + R'-OH</>
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10 mt-auto">
            <div className="space-y-1">
              <div className="text-[9px] uppercase tracking-widest text-slate-600 font-bold">Température</div>
              <div className="text-xl font-light text-slate-300 tracking-tight">353.15 K</div>
            </div>
            <div className="space-y-1">
              <div className="text-[9px] uppercase tracking-widest text-slate-600 font-bold">Catalyseur</div>
              <div className="text-xl font-light text-amber-200/60 tracking-tight italic">H₂SO₄</div>
            </div>
            <div className="space-y-1">
              <div className="text-[9px] uppercase tracking-widest text-slate-600 font-bold">État final</div>
              <div className="text-xl font-light text-slate-300 tracking-tight">
                {showResult ? (mode === 'esterification' ? '66% Équilibre' : '33% Hydrolyse') : '--'}
              </div>
            </div>
          </div>
        </section>

        {/* Aside Sidebar */}
        <aside className="col-span-12 lg:col-span-4 bg-white/[0.01] p-8 flex flex-col border-t lg:border-t-0 border-white/10 h-full overflow-y-auto">
          <div className="mb-10">
            <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-600 mb-8 flex items-center gap-2">
              <Settings2 size={12} />
              Configuration
            </h2>
            
            <div className="space-y-10">
              <section>
                <label className="text-[9px] uppercase tracking-widest text-slate-500 mb-4 block font-bold">Acide Carboxylique</label>
                <div className="grid grid-cols-1 gap-3">
                  {ACIDS.map(acid => (
                    <button
                      key={acid.id}
                      onClick={() => { setSelectedAcid(acid); handleReset(); }}
                      className={`group relative p-4 rounded-2xl border transition-all text-left overflow-hidden ${
                        selectedAcid.id === acid.id 
                          ? 'border-amber-500/50 bg-amber-500/5 ring-1 ring-amber-500/50' 
                          : 'border-white/5 bg-transparent hover:border-white/10'
                      }`}
                    >
                      <div className={`font-serif italic text-lg ${selectedAcid.id === acid.id ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                        {acid.name}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 mt-1">{acid.formula}</div>
                      {selectedAcid.id === acid.id && (
                         <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                      )}
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <label className="text-[9px] uppercase tracking-widest text-slate-500 mb-4 block font-bold">Alcool Primaire</label>
                <div className="grid grid-cols-1 gap-3">
                  {ALCOHOLS.map(alcohol => (
                    <button
                      key={alcohol.id}
                      onClick={() => { setSelectedAlcohol(alcohol); handleReset(); }}
                      className={`group relative p-4 rounded-2xl border transition-all text-left overflow-hidden ${
                        selectedAlcohol.id === alcohol.id 
                          ? 'border-amber-500/50 bg-amber-500/5 ring-1 ring-amber-500/50' 
                          : 'border-white/5 bg-transparent hover:border-white/10'
                      }`}
                    >
                      <div className={`font-serif italic text-lg ${selectedAlcohol.id === alcohol.id ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`}>
                        {alcohol.name}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 mt-1">{alcohol.formula}</div>
                      {selectedAlcohol.id === alcohol.id && (
                         <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                      )}
                    </button>
                  ))}
                </div>
              </section>
            </div>
          </div>

          <div className="mt-auto pt-10 border-t border-white/5">
            <div className="bg-white/[0.03] rounded-2xl p-6 border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3">
                <Info size={14} className="text-slate-600" />
              </div>
              <h3 className="text-[9px] uppercase tracking-widest text-slate-600 mb-6 font-bold">Analyse d'équilibre</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-end border-b border-white/5 pb-2">
                  <span className="text-[10px] uppercase tracking-tighter text-slate-500">Rendement</span>
                  <span className="text-3xl font-serif italic text-white">66.7%</span>
                </div>
                <div className="flex justify-between items-end border-b border-white/5 pb-2">
                  <span className="text-[10px] uppercase tracking-tighter text-slate-500">Constante K_e</span>
                  <span className="text-xl font-light text-slate-300 tracking-tighter">~ 4.0</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <span className="text-[10px] uppercase tracking-tighter text-slate-500 mt-1">Limite</span>
                  <span className="text-[10px] text-amber-500/80 uppercase tracking-widest leading-tight text-right font-bold">Évitement de l'équilibre dynamique</span>
                </div>
              </div>
            </div>
            
            <p className="mt-8 text-[9px] text-slate-700 text-center leading-relaxed tracking-tight italic">
              *Calculs basés sur le modèle thermodynamique standard pour les réactions d'estérification.
            </p>
          </div>
        </aside>
      </main>

      {/* Status Footer */}
      <footer className="h-10 border-t border-white/10 flex items-center px-8 bg-black/80 backdrop-blur-sm z-50">
        <div className="flex space-x-10 items-center">
          <div className="flex items-center space-x-2.5">
            <motion.div 
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" 
            />
            <span className="text-[9px] text-slate-600 uppercase tracking-widest font-bold">Système Stable</span>
          </div>
          <div className="text-[9px] text-slate-600 uppercase tracking-widest font-bold">Delta G : -1.4 kJ/mol</div>
          <div className="hidden sm:block text-[9px] text-slate-700 uppercase tracking-tighter">Laboratory ID: 882-ORG-CHEM-SIM-2026</div>
        </div>
      </footer>
    </div>
  );
}
