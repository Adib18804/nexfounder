"use client";
import React from 'react';
import { Check, Crown, X, Zap } from 'lucide-react';

interface PremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PremiumModal: React.FC<PremiumModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors z-10"
        >
          <X size={20} />
        </button>

        {/* Header/Banner */}
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 text-center text-white relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl backdrop-blur-md mb-4">
            <Crown size={32} className="text-yellow-400 fill-yellow-400" />
          </div>
          <h2 className="text-3xl font-bold mb-2">Upgrade to NexFounder Pro</h2>
          <p className="text-indigo-100">Unlock the full potential of your startup journey</p>
        </div>

        {/* Features List */}
        <div className="p-8">
          <div className="space-y-4 mb-8">
            <FeatureItem text="Unlimited AI Idea Validations" />
            <FeatureItem text="Export Investor-Ready Pitch Decks (.pptx)" />
            <FeatureItem text="Advanced ML Growth Analytics" />
            <FeatureItem text="Smart ERP Natural Language Commands" />
            <FeatureItem text="Priority 24/7 AI Co-Founder Support" />
          </div>

          {/* Pricing Option */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-indigo-600 mb-1 uppercase tracking-wider">Annual Plan</div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-slate-900">$29</span>
                <span className="text-slate-500 text-sm">/month</span>
              </div>
              <div className="text-xs text-slate-400 mt-1">Billed annually ($348/year)</div>
            </div>
            <div className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
              Save 40%
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 transition-all active:scale-95 flex items-center justify-center gap-2">
              <Zap size={20} className="fill-current" />
              Upgrade Now
            </button>
            <button 
              onClick={onClose}
              className="w-full py-3 bg-white text-slate-500 font-semibold hover:text-slate-800 transition-colors"
            >
              Maybe later, I'll stick to Free
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

function FeatureItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-shrink-0 w-5 h-5 bg-indigo-100 rounded-full flex items-center justify-center">
        <Check size={12} className="text-indigo-600 stroke-[3]" />
      </div>
      <span className="text-slate-600 font-medium">{text}</span>
    </div>
  );
}
