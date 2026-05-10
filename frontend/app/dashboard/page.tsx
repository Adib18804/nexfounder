"use client";
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Lightbulb, 
  Database, 
  FileText, 
  Settings, 
  TrendingUp,
  Users,
  DollarSign,
  Package,
  ArrowUpRight,
  Bell,
  Search,
  Crown
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import Link from 'next/link';
import { PremiumModal } from '@/components/PremiumModal';

const data = [
  { name: 'Jan', sales: 4000, expenses: 2400 },
  { name: 'Feb', sales: 3000, expenses: 1398 },
  { name: 'Mar', sales: 2000, expenses: 9800 },
  { name: 'Apr', sales: 2780, expenses: 3908 },
  { name: 'May', sales: 1890, expenses: 4800 },
  { name: 'Jun', sales: 2390, expenses: 3800 },
];

export default function Dashboard() {
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      <PremiumModal isOpen={isPremiumModalOpen} onClose={() => setIsPremiumModalOpen(false)} />
      
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <TrendingUp size={24} />
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900">NexFounder</span>
          </div>
          
          <nav className="space-y-1.5">
            <NavItem href="/dashboard" icon={<LayoutDashboard size={20} />} label="Overview" active />
            <NavItem href="/ideas" icon={<Lightbulb size={20} />} label="Idea Validator" />
            <NavItem href="/erp" icon={<Database size={20} />} label="Smart ERP" />
            <NavItem href="/pitch-deck" icon={<FileText size={20} />} label="Pitch Decks" />
            <div className="pt-4 pb-2 text-xs font-bold text-slate-400 uppercase tracking-widest px-4">Management</div>
            <NavItem href="/settings" icon={<Settings size={20} />} label="Settings" />
          </nav>
        </div>

        {/* Sidebar Footer - Upgrade Card */}
        <div className="mt-auto p-6">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-xl shadow-indigo-100 relative overflow-hidden group">
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors"></div>
            <div className="relative z-10">
              <Crown className="mb-3 text-yellow-400" size={24} />
              <h4 className="font-bold mb-1">NexFounder Pro</h4>
              <p className="text-indigo-100 text-xs mb-4 leading-relaxed">Get unlimited AI validation and premium pitch deck templates.</p>
              <button 
                onClick={() => setIsPremiumModalOpen(true)}
                className="w-full py-2.5 bg-white text-indigo-600 rounded-lg text-sm font-bold hover:bg-indigo-50 transition-colors active:scale-95"
              >
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-10 py-5 flex justify-between items-center">
          <div className="flex items-center bg-slate-100 rounded-full px-4 py-2 w-96 group focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all border border-transparent focus-within:border-indigo-500/30">
            <Search size={18} className="text-slate-400" />
            <input type="text" placeholder="Search analytics, ideas..." className="bg-transparent border-none outline-none ml-3 text-sm w-full placeholder:text-slate-400" />
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200"></div>
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="text-right">
                <div className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Demo Founder</div>
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Free Tier</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-100 group-hover:scale-105 transition-transform">
                DF
              </div>
            </div>
          </div>
        </header>

        <div className="p-10">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-black text-slate-900 mb-2">Workspace Overview</h2>
              <p className="text-slate-500 font-medium">Welcome back! Here's what's happening with your startup.</p>
            </div>
            <button 
              onClick={() => setIsPremiumModalOpen(true)}
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95"
            >
              <Crown size={18} />
              Upgrade to Pro
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <StatCard icon={<TrendingUp size={20} />} label="Total Revenue" value="$45,231" change="+12.5%" trend="up" />
            <StatCard icon={<Users size={20} />} label="Active Users" value="1,205" change="+3.2%" trend="up" />
            <StatCard icon={<Package size={20} />} label="Products" value="48" change="0%" trend="neutral" />
            <StatCard icon={<DollarSign size={20} />} label="Burn Rate" value="$8,500" change="-5.1%" trend="down" />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
            <div className="lg:col-span-2 p-8 bg-white rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Revenue Dynamics</h3>
                  <p className="text-sm text-slate-500">Monthly sales performance overview</p>
                </div>
                <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-bold text-slate-600 outline-none">
                  <option>Last 6 Months</option>
                  <option>Last Year</option>
                </select>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <Tooltip 
                      contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                    />
                    <Area type="monotone" dataKey="sales" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Growth Analysis</h3>
              <p className="text-sm text-slate-500 mb-8">Performance relative to target</p>
              
              <div className="flex-1 flex flex-col justify-center items-center">
                <div className="relative w-48 h-48 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                    <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={552.92} strokeDashoffset={552.92 * (1 - 0.75)} className="text-indigo-600 stroke-round transition-all duration-1000 ease-out" />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-4xl font-black text-slate-900">75%</span>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Efficiency</span>
                  </div>
                </div>
                
                <div className="mt-8 space-y-4 w-full">
                  <GrowthItem label="User Retention" value="92%" color="bg-green-500" />
                  <GrowthItem label="Market Share" value="14%" color="bg-blue-500" />
                  <GrowthItem label="Conversion" value="3.8%" color="bg-indigo-500" />
                </div>
              </div>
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

function StatCard({ icon, label, value, change, trend }: { icon: React.ReactNode, label: string, value: string, change: string, trend: 'up' | 'down' | 'neutral' }) {
  return (
    <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors text-slate-400">{icon}</div>
        <div className={`flex items-center gap-1 text-xs font-black px-2 py-1 rounded-lg ${trend === 'up' ? 'bg-green-50 text-green-600' : trend === 'down' ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-600'}`}>
          {trend === 'up' && <ArrowUpRight size={14} />}
          {change}
        </div>
      </div>
      <div className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">{label}</div>
      <div className="text-3xl font-black text-slate-900 tracking-tight">{value}</div>
    </div>
  );
}

function GrowthItem({ label, value, color }: { label: string, value: string, color: string }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${color}`}></div>
        <span className="text-sm font-bold text-slate-500">{label}</span>
      </div>
      <span className="text-sm font-black text-slate-900">{value}</span>
    </div>
  );
}
