"use client";
import React, { useState } from 'react';
import { 
  Lightbulb, 
  Send, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp,
  LayoutDashboard,
  Database,
  FileText,
  Settings,
  Crown,
  Sparkles,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import Link from 'next/link';
import { PremiumModal } from '@/components/PremiumModal';

export default function IdeaValidator() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);

  const handleValidate = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setResult({
        score: 85,
        status: "High Potential",
        market_analysis: "The software-as-a-service market for virtual co-founders is expanding at a 25% CAGR. Your focus on natural language ERP is a key differentiator.",
        risks: ["Market saturation in AI space", "Data privacy concerns"],
        recommendations: ["Focus on niche industry first", "Build a strong community around the product"]
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900">
      <PremiumModal isOpen={isPremiumModalOpen} onClose={() => setIsPremiumModalOpen(false)} />

      {/* Sidebar - Consistent with Dashboard */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <TrendingUp size={24} />
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900">NexFounder</span>
          </div>
          
          <nav className="space-y-1.5">
            <NavItem href="/dashboard" icon={<LayoutDashboard size={20} />} label="Overview" />
            <NavItem href="/ideas" icon={<Lightbulb size={20} />} label="Idea Validator" active />
            <NavItem href="/erp" icon={<Database size={20} />} label="Smart ERP" />
            <NavItem href="/pitch-deck" icon={<FileText size={20} />} label="Pitch Decks" />
            <div className="pt-4 pb-2 text-xs font-bold text-slate-400 uppercase tracking-widest px-4">Management</div>
            <NavItem href="/settings" icon={<Settings size={20} />} label="Settings" />
          </nav>
        </div>

        <div className="mt-auto p-6">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-xl shadow-indigo-100 relative overflow-hidden group">
            <div className="relative z-10">
              <Crown className="mb-3 text-yellow-400" size={24} />
              <h4 className="font-bold mb-1 text-sm">NexFounder Pro</h4>
              <button 
                onClick={() => setIsPremiumModalOpen(true)}
                className="w-full mt-3 py-2 bg-white text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-50 transition-colors"
              >
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-12">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles size={14} />
              AI-Powered Analysis
            </div>
            <h1 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Idea Validator</h1>
            <p className="text-lg text-slate-500 font-medium leading-relaxed max-w-2xl">
              Turn your vision into a data-driven strategy. Our AI evaluates market fit, feasibility, and risk in real-time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Input Section */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
                <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Describe Your Startup</label>
                <textarea 
                  className="w-full h-48 p-6 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none resize-none mb-6 transition-all text-lg placeholder:text-slate-300 font-medium"
                  placeholder="e.g., A decentralized marketplace for sustainable fashion using blockchain for supply chain transparency..."
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                />
                <button 
                  onClick={handleValidate}
                  disabled={!idea || loading}
                  className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-lg hover:bg-indigo-700 disabled:opacity-50 transition-all active:scale-95 shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 group"
                >
                  {loading ? (
                    <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Analyze Feasibility</span>
                      <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>

              {/* Tips Card */}
              <div className="bg-indigo-50 rounded-3xl p-8 flex items-start gap-5">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
                  <Lightbulb size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-indigo-900 mb-1">Pro Tip</h4>
                  <p className="text-indigo-700/70 text-sm font-medium leading-relaxed">
                    Be specific about your target audience and core value proposition. The more detail you provide, the more accurate our AI analysis will be.
                  </p>
                </div>
              </div>
            </div>

            {/* Results Sidebar / Summary */}
            <div className="space-y-6">
              {!result ? (
                <div className="bg-white rounded-3xl border border-slate-200 p-8 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 mb-4">
                    <TrendingUp size={32} />
                  </div>
                  <h4 className="font-bold text-slate-400">Analysis Pending</h4>
                  <p className="text-slate-300 text-sm font-medium mt-2 px-6">Submit your idea to see detailed scores and market insights.</p>
                </div>
              ) : (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
                    <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 text-center">Feasibility Score</div>
                    <div className="relative flex items-center justify-center mb-6">
                      <svg className="w-32 h-32 transform -rotate-90">
                        <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-50" />
                        <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={364.42} strokeDashoffset={364.42 * (1 - result.score/100)} className="text-indigo-600 stroke-round transition-all duration-1000 ease-out" />
                      </svg>
                      <span className="absolute text-3xl font-black text-slate-900">{result.score}%</span>
                    </div>
                    <div className={`text-center font-black py-2 rounded-xl text-sm uppercase tracking-widest ${result.score > 70 ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                      {result.status}
                    </div>
                  </div>

                  <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl shadow-slate-200">
                    <h4 className="font-bold flex items-center gap-2 mb-4">
                      <ShieldAlert size={18} className="text-yellow-400" />
                      Market Risk
                    </h4>
                    <div className="space-y-3">
                      {result.risks.map((risk: string, i: number) => (
                        <div key={i} className="flex gap-3 text-sm font-medium text-slate-300">
                          <span className="text-slate-500">•</span>
                          {risk}
                        </div>
                      ))}
                    </div>
                    <button 
                      onClick={() => setIsPremiumModalOpen(true)}
                      className="w-full mt-8 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold transition-all border border-white/10"
                    >
                      View Detailed Analysis
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Detailed Analysis Section (Shown after result) */}
          {result && (
            <div className="mt-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="bg-white rounded-3xl border border-slate-200 p-10 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                    <TrendingUp size={20} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">Market Insights</h3>
                </div>
                <p className="text-slate-600 text-lg leading-relaxed font-medium mb-10">{result.market_analysis}</p>
                
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="bg-green-50/50 rounded-3xl p-8 border border-green-100">
                    <h4 className="font-black text-green-700 uppercase tracking-widest text-xs mb-6 flex items-center gap-2">
                      <CheckCircle2 size={16} />
                      Strategic Recommendations
                    </h4>
                    <ul className="space-y-4">
                      {result.recommendations.map((rec: string, i: number) => (
                        <li key={i} className="flex items-start gap-3 text-slate-700 font-medium">
                          <ArrowRight size={16} className="text-green-500 shrink-0 mt-1" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 flex flex-col items-center justify-center text-center relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-500/5 to-transparent"></div>
                    <div className="relative z-10">
                      <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm mx-auto mb-4">
                        <FileText size={28} />
                      </div>
                      <h4 className="text-xl font-black text-slate-900 mb-2">Investor-Ready Report</h4>
                      <p className="text-slate-500 text-sm font-medium mb-6 px-4">Download a comprehensive PDF analysis with competitive benchmarking.</p>
                      <button 
                        onClick={() => setIsPremiumModalOpen(true)}
                        className="px-6 py-3 bg-white text-indigo-600 border border-indigo-100 rounded-xl font-bold hover:shadow-lg transition-all active:scale-95"
                      >
                        Unlock Pro Report
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function NavItem({ href, icon, label, active = false }: { href: string, icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <Link href={href} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${active ? 'bg-indigo-50 text-indigo-600 shadow-sm shadow-indigo-50/50' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
      {icon}
      <span>{label}</span>
      {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600"></div>}
    </Link>
  );
}
