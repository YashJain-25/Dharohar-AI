import React from 'react';
import { Landmark } from 'lucide-react';

interface NavbarProps {
  user: any | null;
  onAuthClick: () => void;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = () => {
  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center glass border-b border-white/5">
      <div className="flex items-center gap-2">
        <Landmark className="text-amber-500 w-8 h-8" />
        <span className="text-2xl font-bold tracking-tight text-amber-500 serif">Dharohar AI</span>
      </div>
      <div className="flex items-center gap-8 text-sm font-medium text-slate-300">
        <a href="#" className="hover:text-amber-400 transition-colors">Home</a>
        <a href="#lab" className="hover:text-amber-400 transition-colors">Restoration Lab</a>
        <a href="#" className="hidden sm:block hover:text-amber-400 transition-colors">Community</a>
      </div>
      
      <div className="flex items-center gap-4">
        {/* No authentication required */}
        <span className="hidden md:inline-block text-[10px] text-amber-500 font-bold uppercase tracking-widest px-3 py-1 border border-amber-500/30 rounded-full">
          Open Lab Access
        </span>
      </div>
    </nav>
  );
};

export default Navbar;