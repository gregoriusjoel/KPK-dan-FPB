import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/common/Button';
import { Target, Trophy, Dices } from 'lucide-react';
import { sound } from '../utils/sound';

export const GameSelection = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 py-4">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl md:text-4xl font-black text-slate-800 flex items-center justify-center gap-2">
          <span>🎮 PILIH PETUALANGAN</span>
        </h1>
        <p className="text-slate-500 font-bold text-base md:text-lg">
          Pilih jenis tantangan matematika yang ingin kamu taklukkan!
        </p>
      </div>

      {/* 2 Big Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* KPK Card - Solid Rose */}
        <motion.div
          whileHover={{ y: -6, scale: 1.02 }}
          className="bg-rose-500 rounded-3xl p-8 text-white shadow-xl border-4 border-rose-400 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-rose-600 flex items-center justify-center text-4xl shadow-inner border border-rose-400">
              🎯
            </div>
            <h2 className="text-3xl font-black">BERBURU KPK</h2>
            <p className="text-rose-100 font-bold text-base leading-relaxed">
              Cari kelipatan dari dua angka dan temukan tempat mereka bertemu pertama kali!
            </p>
          </div>

          <div className="mt-8">
            <Link to="/play/kpk/levels" onClick={() => sound.playClick()}>
              <Button size="lg" variant="accent" fullWidth>
                <Target className="w-6 h-6" />
                <span>MAIN BERBURU KPK</span>
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* FPB Card - Solid Blue */}
        <motion.div
          whileHover={{ y: -6, scale: 1.02 }}
          className="bg-blue-600 rounded-3xl p-8 text-white shadow-xl border-4 border-blue-500 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-700 flex items-center justify-center text-4xl shadow-inner border border-blue-400">
              🏆
            </div>
            <h2 className="text-3xl font-black">BERBURU FPB</h2>
            <p className="text-blue-100 font-bold text-base leading-relaxed">
              Cari faktor dari dua angka dan temukan pembagi terbesar yang sama!
            </p>
          </div>

          <div className="mt-8">
            <Link to="/play/fpb/levels" onClick={() => sound.playClick()}>
              <Button size="lg" variant="accent" fullWidth>
                <Trophy className="w-6 h-6" />
                <span>MAIN BERBURU FPB</span>
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Custom Game Section */}
      <div className="bg-white rounded-3xl p-6 border-2 border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 max-w-3xl mx-auto">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center text-2xl font-black shrink-0 border border-amber-300">
            🎲
          </div>
          <div>
            <h4 className="font-extrabold text-slate-800 text-lg">Buat Soal Sendiri</h4>
            <p className="text-slate-500 text-sm font-medium">
              Ingin mencoba angka A dan B pilihanmu? Buat soal kustom sekarang!
            </p>
          </div>
        </div>

        <Link to="/play/custom" onClick={() => sound.playClick()}>
          <Button variant="outline">
            <Dices className="w-5 h-5 text-amber-600" />
            <span>Kustom Game</span>
          </Button>
        </Link>
      </div>
    </div>
  );
};
