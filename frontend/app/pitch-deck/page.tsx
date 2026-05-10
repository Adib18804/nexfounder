"use client";
import React, { useState } from 'react';
import { 
  Presentation, 
  Download, 
  Wand2, 
  Plus,
  LayoutDashboard,
  Lightbulb,
  Database,
  FileText,
  Settings,
  TrendingUp,
  Crown,
  Sparkles,
  Calendar,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import Link from 'next/link';
import { PremiumModal } from '@/components/PremiumModal';

export default function PitchDeck() {
  const [loading, setLoading] = useState(false);
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);
  const [decks, setDecks] = useState([
    { id: 1, name: "Seed Round Deck", date: "2024-05-10", slides: 12, status: "Final" },
    { id: 2, name: "Series A Draft", date: "2024-05-08", slides: 15, status: "Draft" },
  ]);

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      setDecks(prev => [{
        id: Date.now(),
        name: "AI Generated Deck",
        date: new Date().toISOString().split('T')[0],
        slides: 10,
        status: "New"
      }, ...prev]);
      setLoading(false);
    }, 3000);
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
            <NavItem href="/ideas" icon={<Lightbulb size={20} />} label="Idea Validator" />
            <NavItem href="/erp" icon={<Database size={20} />} label="Smart ERP" />
            <NavItem href="/pitch-deck" icon={<FileText size={20} />} label="Pitch Decks" active />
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
        <div className="max-w-6xl mx-auto p-12">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-violet-50 text-violet-600 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles size={14} />
                Investor Ready
              </div>
              <h1 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Pitch Deck Generator</h1>
              <p className="text-lg text-slate-500 font-medium leading-relaxed max-w-xl">
                Create compelling presentations that win over investors. Professional templates designed for success.
              </p>
            </div>
            
            <button 
              onClick={handleGenerate}
              disabled={loading}
              className="group flex items-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-lg hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-xl shadow-indigo-100 active:scale-95"
            >
              {loading ? (
                <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
              ) : <Wand2 size={22} className="group-hover:rotate-12 transition-transform" />}
              {loading ? "Crafting Deck..." : "Generate New Deck"}
            </button>
          </div>

          {/* Decks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Create New Card */}
            <div 
              onClick={handleGenerate}
              className="group cursor-pointer aspect-[4/3] bg-white rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-4 hover:border-indigo-400 hover:bg-indigo-50/50 transition-all hover:shadow-2xl hover:shadow-indigo-50"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-all group-hover:scale-110 shadow-sm">
                <Plus size={32} />
              </div>
              <div className="text-center">
                <span className="block font-black text-slate-900">New Presentation</span>
                <span className="text-sm text-slate-400 font-medium">Use AI Assistant</span>
              </div>
            </div>

            {/* Existing Decks */}
            {decks.map(deck => (
              <div key={deck.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-2xl hover:shadow-slate-100 transition-all group flex flex-col">
                <div className="aspect-video bg-slate-50 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute top-4 left-4 z-10">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${
                      deck.status === 'Final' ? 'bg-green-500 text-white' : 
                      deck.status === 'New' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'
                    }`}>
                      {deck.status}
                    </span>
                  </div>
                  
                  <Presentation size={64} className="text-slate-200 group-hover:scale-110 transition-all duration-500 group-hover:text-indigo-100" />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 p-8">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setIsPremiumModalOpen(true); }}
                      className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all transform translate-y-4 group-hover:translate-y-0 duration-300"
                    >
                      <Download size={18} />
                      Download PPTX
                    </button>
                  </div>
                </div>
                
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="font-black text-slate-900 text-xl mb-4 group-hover:text-indigo-600 transition-colors line-clamp-1">{deck.name}</h3>
                  
                  <div className="mt-auto grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-wider">
                      <Layers size={14} className="text-slate-300" />
                      {deck.slides} Slides
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-wider">
                      <Calendar size={14} className="text-slate-300" />
                      {deck.date}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats/Footer Section */}
          <div className="mt-16 bg-slate-900 rounded-[2.5rem] p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-500/10 to-transparent"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="max-w-md">
                <h3 className="text-3xl font-black mb-4 tracking-tight">Ready to pitch to VCs?</h3>
                <p className="text-slate-400 font-medium leading-relaxed">
                  Our Pro users have raised over $12M using decks generated by NexFounder. Unlock advanced analytics for your traction slides.
                </p>
              </div>
              <button 
                onClick={() => setIsPremiumModalOpen(true)}
                className="px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-lg transition-all shadow-xl shadow-indigo-500/20 active:scale-95 flex items-center gap-3"
              >
                Upgrade to Pro Plan
                <ArrowUpRight size={24} />
              </button>
            </div>
          </div>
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
