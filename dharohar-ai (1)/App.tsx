import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RestorationLab from './components/RestorationLab';
import AncientBot from './components/AncientBot';
import { Landmark, Shield, Zap, Globe } from 'lucide-react';
import { api } from './services/backend';
#importing necessary libraries

const indianHeritageSites = [
  {
    name: "Vittala Temple",
    location: "Hampi, Karnataka",
    era: "Vijayanagara Empire",
    imageUrl: "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?q=80&w=1000&auto=format&fit=crop"
  },
  {
    name: "Konark Sun Temple",
    location: "Konark, Odisha",
    era: "Eastern Ganga Dynasty",
    imageUrl: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=1000&auto=format&fit=crop"
  },
  {
    name: "Meenakshi Temple",
    location: "Madurai, Tamil Nadu",
    era: "Pandya Dynasty",
    imageUrl: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1000&auto=format&fit=crop"
  }
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-amber-500/30 selection:text-amber-200">
      <Navbar 
        user={null} 
        onAuthClick={() => {}} 
        onLogout={() => {}} 
      />

      <main>
        <Hero />
        
        {/* Restoration Lab - Primary call to action */}
        <RestorationLab />

        {/* Features Section */}
        <section className="py-20 px-6 bg-white/[0.02]">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="space-y-4 flex flex-col items-center md:items-start">
              <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center">
                <Landmark className="text-amber-500" />
              </div>
              <h3 className="text-2xl font-bold serif">Ancient Restoration</h3>
              <p className="text-slate-400 leading-relaxed font-normal text-sm md:text-base">Reconstruct crumbling temples, forts, and monuments using deep historical learning models.</p>
            </div>
            <div className="space-y-4 flex flex-col items-center md:items-start">
              <div className="w-14 h-14 bg-terracotta-500/10 rounded-2xl flex items-center justify-center">
                <Shield className="text-orange-500" />
              </div>
              <h3 className="text-2xl font-bold serif">Digital Preservation</h3>
              <p className="text-slate-400 leading-relaxed font-normal text-sm md:text-base">Save the details of vanishing artifacts and architecture in a secure, digital heritage vault.</p>
            </div>
            <div className="space-y-4 flex flex-col items-center md:items-start">
              <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center">
                <Zap className="text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold serif">Real-time Analysis</h3>
              <p className="text-slate-400 leading-relaxed font-normal text-sm md:text-base">Instantly identify architectural styles, materials, and historical eras from a single photograph.</p>
            </div>
          </div>
        </section>

        {/* Gallery / Showcase */}
        <section className="py-24 px-6 bg-black">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
              <div>
                <h2 className="text-4xl font-bold serif mb-2 text-amber-500">Indian Heritage Showcase</h2>
                <p className="text-slate-500 font-normal">Recent restorations of the subcontinent's greatest architectural wonders.</p>
              </div>
              <button className="text-amber-500 font-bold hover:underline">Explore All</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {indianHeritageSites.map((site, i) => (
                <div key={i} className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/5 bg-slate-900">
                  <img 
                    src={site.imageUrl} 
                    alt={site.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                    <p className="text-white font-bold text-lg leading-tight mb-1">{site.name}</p>
                    <p className="text-amber-500 text-xs font-bold tracking-widest uppercase mb-2">{site.location}</p>
                    <p className="text-slate-400 text-xs italic">{site.era}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <AncientBot />

      <footer className="py-16 px-6 border-t border-white/5 bg-[#0f1115]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Landmark className="text-amber-500 w-6 h-6" />
            <span className="text-xl font-bold text-amber-500 serif">Dharohar AI</span>
          </div>
          
          <div className="flex gap-12 text-slate-500 text-sm">
            <div className="space-y-4">
              <p className="text-slate-200 font-bold">Project</p>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-amber-500 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">API Access</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <p className="text-slate-200 font-bold">Company</p>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-amber-500 transition-colors">Our Mission</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="p-3 bg-white/5 rounded-full hover:bg-amber-500/20 transition-all cursor-pointer">
              <Globe className="w-5 h-5 text-slate-400" />
             </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-slate-600 text-xs font-normal">
          © 2025 Dharohar AI. Restoring history through intelligence. Created for the World Heritage AI Hackathon.
        </div>
      </footer>
    </div>
  );
};

export default App;
