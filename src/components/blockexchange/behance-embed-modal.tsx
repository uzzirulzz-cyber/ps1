import React, { useState } from 'react';
import { X, ExternalLink, Palette, Sparkles, Check, Smartphone, Layers, Eye, ShieldCheck, Moon, Flame } from 'lucide-react';
import { toast } from 'sonner';

interface BehanceEmbedModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: string;
  onApplyTheme: (theme: string) => void;
}

export function BehanceEmbedModal({ isOpen, onClose, currentTheme, onApplyTheme }: BehanceEmbedModalProps) {
  const [selectedPreset, setSelectedPreset] = useState<'coinjar' | 'dribbble'>('coinjar');
  const [activeTab, setActiveTab] = useState<'embed' | 'features' | 'colors'>('embed');

  if (!isOpen) return null;

  const coinjarUrl = "https://www.coinjar.com/uk/exchange";

  const handleApplyCoinJar = () => {
    onApplyTheme('coinjar-exchange');
    toast.success('CoinJar UK Exchange Theme applied!');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#050b18]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 bx-fade-in overflow-y-auto">
      <div className="w-full max-w-4xl rounded-3xl bx-glass border border-[#6366f1]/40 shadow-2xl bg-[#090f1f] overflow-hidden flex flex-col my-auto max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-6 bg-[#0c1429] border-b border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#6366f1] via-[#a855f7] to-[#1e52f4] p-0.5 shadow-lg flex-shrink-0">
              <div className="w-full h-full bg-[#090f1f] rounded-[14px] flex items-center justify-center">
                <Palette className="w-5 h-5 text-[#a855f7]" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-white">Design Inspiration Showcase</h3>
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold text-[10px] border border-indigo-500/30">
                  BEHANCE & DRIBBBLE
                </span>
              </div>
              <p className="text-xs text-gray-400">Crypto Mobile & Wallet App UI/UX Design Showcase</p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Preset Selector Bar */}
        <div className="p-4 bg-[#0d111a] border-b border-white/10 flex items-center justify-between gap-3 flex-wrap">
          <span className="text-xs font-bold text-gray-300">Design Specification Reference:</span>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setSelectedPreset('coinjar')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                selectedPreset === 'coinjar'
                  ? 'bg-gradient-to-r from-red-500 to-amber-600 text-white shadow-lg border border-red-400/50'
                  : 'bg-white/5 text-red-300 hover:text-white border border-red-500/20'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-red-400 animate-pulse" />
              CoinJar UK Exchange (coinjar.com/uk/exchange)
            </button>
          </div>
        </div>

        {/* Tab Selector Bar */}
        <div className="flex items-center border-b border-white/10 px-6 bg-[#090d16] gap-4">
          <button
            onClick={() => setActiveTab('embed')}
            className={`py-3 text-xs font-bold border-b-2 flex items-center gap-2 transition-all ${
              activeTab === 'embed'
                ? 'border-red-500 text-red-300'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Eye className="w-4 h-4" />
            Live Preview & Link
          </button>
          <button
            onClick={() => setActiveTab('features')}
            className={`py-3 text-xs font-bold border-b-2 flex items-center gap-2 transition-all ${
              activeTab === 'features'
                ? 'border-red-500 text-red-300'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            Exchange Layout Highlights
          </button>
          <button
            onClick={() => setActiveTab('colors')}
            className={`py-3 text-xs font-bold border-b-2 flex items-center gap-2 transition-all ${
              activeTab === 'colors'
                ? 'border-red-500 text-red-300'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Palette className="w-4 h-4" />
            CoinJar Color Palette
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto bx-scroll flex-1 bg-[#0b0e14]">
          
          {/* COINJAR EXCHANGE PRESET SELECTED */}
          {selectedPreset === 'coinjar' && (
            <div className="space-y-4">
              
              {/* Active status banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-red-950/60 via-slate-900 to-amber-950/60 border border-red-500/40 flex items-center justify-between gap-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-500 to-amber-600 text-white flex items-center justify-center font-bold shadow-lg">
                    <Sparkles className="w-5 h-5 text-red-100" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">CoinJar UK Pro Exchange Interface</h4>
                    <p className="text-xs text-red-200">Dark Graphite Charcoal backdrop, Coral Red & Emerald Trading Orderbook</p>
                  </div>
                </div>

                <button
                  onClick={handleApplyCoinJar}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-1.5 ${
                    currentTheme === 'coinjar-exchange'
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gradient-to-r from-red-500 to-amber-600 hover:opacity-95 text-white'
                  }`}
                >
                  {currentTheme === 'coinjar-exchange' ? (
                    <>
                      <Check className="w-4 h-4" />
                      Theme Active
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Apply CoinJar Theme
                    </>
                  )}
                </button>
              </div>

              {activeTab === 'embed' && (
                <div className="space-y-4">
                  <div className="p-6 rounded-2xl bg-[#121622] border border-red-500/20 space-y-4 text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-red-500 to-amber-600 mx-auto flex items-center justify-center shadow-xl">
                      <Sparkles className="w-8 h-8 text-white" />
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-base font-bold text-white">CoinJar UK Official Exchange Reference</h4>
                      <p className="text-xs text-gray-300 max-w-lg mx-auto">
                        CoinJar UK Exchange features an intuitive dark pro-trading environment with customizable modular orderbooks, live chart tools, and order execution panels.
                      </p>
                    </div>

                    <a
                      href={coinjarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-500 to-amber-600 hover:opacity-95 text-white font-bold text-xs shadow-lg"
                    >
                      <span>Visit CoinJar UK Exchange</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}

              {activeTab === 'features' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-red-500/20 space-y-2">
                    <div className="w-8 h-8 rounded-xl bg-red-500/20 text-red-300 flex items-center justify-center font-bold">
                      01
                    </div>
                    <h4 className="text-sm font-bold text-white">Dark Charcoal Canvas</h4>
                    <p className="text-xs text-gray-300">
                      Sleek graphite charcoal backdrop (`#0b0e14`) with sharp border containers and zero distracting blues.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-emerald-500/20 space-y-2">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold">
                      02
                    </div>
                    <h4 className="text-sm font-bold text-white">Coral Red & Mint Green High Contrast</h4>
                    <p className="text-xs text-gray-300">
                      High contrast Coral Red (`#F04438`) for Asks/Sell and Mint Green (`#12B76A`) for Bids/Buy orders.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'colors' && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-2xl bg-[#f04438] text-white space-y-1 shadow-lg">
                    <p className="text-xs font-bold">CoinJar Coral Red</p>
                    <p className="text-[10px] font-mono opacity-80">#F04438</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#12b76a] text-white space-y-1 shadow-lg">
                    <p className="text-xs font-bold">Mint Green</p>
                    <p className="text-[10px] font-mono opacity-80">#12B76A</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#0b0e14] border border-white/20 text-white space-y-1">
                    <p className="text-xs font-bold">Dark Charcoal</p>
                    <p className="text-[10px] font-mono text-gray-400">#0B0E14</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#1a202c] text-white space-y-1 shadow-lg">
                    <p className="text-xs font-bold">Module Panel</p>
                    <p className="text-[10px] font-mono opacity-80">#1A202C</p>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#0d111a] border-t border-white/10 flex items-center justify-between">
          <span className="text-[11px] text-gray-400 font-mono">CoinJar UK Exchange Design Spec</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-gray-300 hover:text-white bg-white/5 hover:bg-white/10"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
