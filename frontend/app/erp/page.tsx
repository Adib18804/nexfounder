"use client";
import React, { useState } from 'react';
import { 
  Upload, 
  MessageSquare, 
  Table as TableIcon, 
  Send, 
  Search,
  LayoutDashboard,
  Lightbulb,
  Database,
  FileText,
  Settings,
  TrendingUp,
  Crown,
  FileSpreadsheet,
  Zap,
  Filter,
  Download
} from 'lucide-react';
import Link from 'next/link';
import { PremiumModal } from '@/components/PremiumModal';

const initialData = [
  { id: 1, name: "Burger", category: "Food", price: 12, inventory: 45, status: "Healthy" },
  { id: 2, name: "Pizza", category: "Food", price: 18, inventory: 30, status: "Warning" },
  { id: 3, name: "Salad", category: "Food", price: 10, inventory: 25, status: "Critical" },
  { id: 4, name: "Soda", category: "Drink", price: 3, inventory: 100, status: "Healthy" },
];

export default function SmartERP() {
  const [data, setData] = useState(initialData);
  const [command, setCommand] = useState("");
  const [loading, setLoading] = useState(false);
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);

  const handleCommand = () => {
    if (!command) return;
    setLoading(true);
    
    // Simulate natural language processing
    setTimeout(() => {
      const lowerCmd = command.toLowerCase();
      if (lowerCmd.includes("reduce inventory") && lowerCmd.includes("burger")) {
        setData(prev => prev.map(item => 
          item.name === "Burger" ? { ...item, inventory: Math.max(0, item.inventory - 5) } : item
        ));
      }
      setCommand("");
      setLoading(false);
    }, 1000);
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
            <NavItem href="/erp" icon={<Database size={20} />} label="Smart ERP" active />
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
        <div className="p-12 max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                <FileSpreadsheet size={14} />
                Smart Operations
              </div>
              <h1 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Smart ERP</h1>
              <p className="text-lg text-slate-500 font-medium">Manage your business data using intuitive natural language commands.</p>
            </div>
            
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm active:scale-95">
                <Download size={18} />
                Export Data
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95">
                <Upload size={18} />
                Upload Dataset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Data Table Section */}
            <div className="xl:col-span-3 space-y-6">
              <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
                {/* Table Header/Toolbar */}
                <div className="p-8 border-b border-slate-100 flex flex-wrap justify-between items-center gap-4">
                  <div className="flex items-center gap-4">
                    <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                      <TableIcon size={20} className="text-indigo-600" />
                      Live Inventory
                    </h3>
                    <div className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-xs font-bold">
                      {data.length} Total Items
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input 
                        className="pl-12 pr-6 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all w-64" 
                        placeholder="Search products..." 
                      />
                    </div>
                    <button className="p-3 bg-slate-50 text-slate-500 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors">
                      <Filter size={18} />
                    </button>
                  </div>
                </div>

                {/* Actual Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/50 text-slate-400 text-xs font-black uppercase tracking-widest">
                        <th className="px-8 py-5">Product Name</th>
                        <th className="px-8 py-5">Category</th>
                        <th className="px-8 py-5">Unit Price</th>
                        <th className="px-8 py-5">Stock Level</th>
                        <th className="px-8 py-5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {data.map((item) => (
                        <tr key={item.id} className="hover:bg-indigo-50/30 transition-colors group">
                          <td className="px-8 py-6">
                            <div className="font-black text-slate-900">{item.name}</div>
                            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">SKU-{item.id}0024</div>
                          </td>
                          <td className="px-8 py-6">
                            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold uppercase tracking-wider">
                              {item.category}
                            </span>
                          </td>
                          <td className="px-8 py-6 font-black text-slate-900">${item.price.toFixed(2)}</td>
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-3">
                              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden w-24">
                                <div 
                                  className={`h-full rounded-full transition-all duration-1000 ${
                                    item.inventory < 30 ? 'bg-red-500' : 
                                    item.inventory < 50 ? 'bg-orange-500' : 'bg-emerald-500'
                                  }`}
                                  style={{ width: `${Math.min(100, item.inventory)}%` }}
                                ></div>
                              </div>
                              <span className={`text-sm font-black ${
                                item.inventory < 30 ? 'text-red-600' : 'text-slate-900'
                              }`}>
                                {item.inventory}
                              </span>
                            </div>
                          </td>
                          <td className="px-8 py-6 text-right">
                            <button className="text-slate-300 hover:text-indigo-600 transition-colors font-bold text-xs uppercase tracking-widest">
                              Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* AI Assistant Sidebar */}
            <div className="xl:col-span-1 space-y-6">
              <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white h-[600px] flex flex-col shadow-2xl shadow-slate-200 relative overflow-hidden">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full -mr-16 -mt-16"></div>
                
                <div className="relative z-10 flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                    <Zap size={20} className="fill-white" />
                  </div>
                  <h3 className="text-xl font-black tracking-tight">AI Operations</h3>
                </div>

                <div className="flex-1 overflow-y-auto mb-6 space-y-4 pr-2 custom-scrollbar">
                  <div className="bg-white/10 backdrop-blur-md border border-white/10 p-5 rounded-2xl text-sm font-medium leading-relaxed">
                    Hello! I'm your operational co-founder. I can help you update inventory, calculate margins, or analyze sales trends.
                  </div>
                  <div className="bg-indigo-600/20 border border-indigo-500/30 p-5 rounded-2xl text-xs font-bold text-indigo-200">
                    Try: "Reduce inventory by 5 units for product Burger"
                  </div>
                  {loading && (
                    <div className="flex items-center gap-3 p-5 bg-white/5 rounded-2xl animate-pulse">
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-75"></div>
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-150"></div>
                      <span className="text-xs font-bold text-slate-400 ml-2 uppercase tracking-widest">Processing Command</span>
                    </div>
                  )}
                </div>

                <div className="relative mt-auto">
                  <input 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-slate-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium pr-14 shadow-inner"
                    placeholder="Ask me to do something..."
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCommand()}
                  />
                  <button 
                    onClick={handleCommand}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-indigo-600 hover:bg-indigo-700 rounded-xl flex items-center justify-center transition-all shadow-lg shadow-indigo-500/20 active:scale-90"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>

              {/* Upgrade Promo */}
              <div 
                onClick={() => setIsPremiumModalOpen(true)}
                className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-3xl p-8 border border-indigo-100 cursor-pointer group hover:shadow-xl hover:shadow-indigo-100/50 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <Crown size={24} className="text-yellow-500" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-white px-2 py-1 rounded-lg">Pro Feature</span>
                </div>
                <h4 className="font-black text-slate-900 mb-2">Automated Forecasting</h4>
                <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4">Unlock AI-driven stock predictions based on historical sales and seasonal trends.</p>
                <div className="flex items-center gap-2 text-indigo-600 font-black text-xs uppercase tracking-widest group-hover:gap-3 transition-all">
                  Upgrade Now
                  <Send size={12} />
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
