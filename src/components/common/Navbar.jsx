import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Volume2, VolumeX, Menu, X, Target, BookOpen, Gamepad2, Award } from 'lucide-react';
import { useProgress } from '../../hooks/useProgress';
import { sound } from '../../utils/sound';

export const Navbar = () => {
  const { progress, toggleSound } = useProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Beranda", path: "/", icon: Target },
    { name: "Belajar", path: "/learn", icon: BookOpen },
    { name: "Bermain", path: "/play", icon: Gamepad2 },
    { name: "Progres", path: "/progress", icon: Award },
  ];

  const handleSoundToggle = () => {
    toggleSound();
    sound.playClick();
  };

  return (
    <header className="sticky top-3 z-40 px-4 max-w-6xl mx-auto">
      <nav className="bg-white border-2 border-slate-200 shadow-md rounded-2xl px-5 py-3 flex items-center justify-between transition-all">
        {/* Brand Logo - Solid Clean Colors */}
        <Link 
          to="/" 
          onClick={() => sound.playClick()}
          className="flex items-center gap-2.5 font-black text-xl md:text-2xl text-indigo-900 hover:scale-105 transition-transform"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm text-xl">
            🎯
          </div>
          <span className="text-indigo-900 font-extrabold tracking-tight">
            Berburu KPK & FPB
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => sound.playClick()}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-indigo-600 hover:bg-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Right Action Icons (XP & Sound Toggle) */}
        <div className="flex items-center gap-3">
          {/* Total XP Badge */}
          <div className="bg-amber-100 border border-amber-300 px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 font-bold text-amber-800 text-sm shadow-sm">
            <span>⭐</span>
            <span>{progress.totalXP} XP</span>
          </div>

          {/* Audio Sound Toggle Button */}
          <button
            onClick={handleSoundToggle}
            title={progress.soundEnabled ? "Suara Nyala" : "Suara Mati"}
            className={`p-2.5 rounded-xl border-2 transition-all ${
              progress.soundEnabled
                ? 'bg-emerald-50 border-emerald-300 text-emerald-600 hover:bg-emerald-100'
                : 'bg-rose-50 border-rose-300 text-rose-500 hover:bg-rose-100'
            }`}
          >
            {progress.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 bg-white rounded-2xl p-3 border-2 border-slate-200 shadow-xl flex flex-col gap-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                {link.name}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
};
