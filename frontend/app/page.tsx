import Link from 'next/link';
import { Rocket, BarChart3, MessageSquare, FileSpreadsheet, Presentation } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 bg-white border-b border-slate-200">
        <div className="text-2xl font-bold text-indigo-600">NexFounder.AI</div>
        <div className="space-x-4">
          <Link href="/login" className="px-4 py-2 text-slate-600 hover:text-indigo-600">Login</Link>
          <Link href="/dashboard" className="px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-extrabold text-slate-900 mb-6">
          Your AI-Powered <span className="text-indigo-600">Virtual Co-Founder</span>
        </h1>
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
          Validate startup ideas, manage operations with natural language, and generate investor-ready pitch decks in seconds.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/dashboard" className="px-8 py-4 bg-indigo-600 text-white rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors">
            Launch Dashboard
          </Link>
          <button className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-xl text-lg font-semibold hover:bg-slate-50 transition-colors">
            Watch Demo
          </button>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-32">
          <FeatureCard 
            icon={<Rocket className="w-8 h-8 text-indigo-600" />}
            title="Idea Validator"
            description="Get instant feasibility scores and market analysis for your startup concepts."
          />
          <FeatureCard 
            icon={<FileSpreadsheet className="w-8 h-8 text-indigo-600" />}
            title="Smart ERP"
            description="Manage business data using natural language commands. No formulas needed."
          />
          <FeatureCard 
            icon={<Presentation className="w-8 h-8 text-indigo-600" />}
            title="Pitch Deck Generator"
            description="Automatically create professional PowerPoint decks for your investors."
          />
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 bg-white rounded-2xl border border-slate-200 text-left hover:shadow-lg transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </div>
  );
}
