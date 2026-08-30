import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/common/Button';
import { BookOpen, Gamepad2, Sparkles, Target } from 'lucide-react';
import { sound } from '../utils/sound';

export const Home = () => {
  return (
    <div className="space-y-16 py-4">
      {/* Hero Section - Solid Clean Indigo */}
      <section className="relative overflow-hidden bg-indigo-600 rounded-3xl p-8 md:p-14 text-white shadow-xl border-4 border-indigo-500">
        <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="inline-flex items-center gap-2 bg-indigo-700 px-4 py-2 rounded-full border border-indigo-400 text-yellow-300 font-extrabold text-sm md:text-base shadow-sm"
          >
            <Sparkles className="w-5 h-5" />
            <span>Belajar Angka Jadi Seru & Mudah!</span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight text-white drop-shadow">
            🎯 BERBURU KPK & FPB
          </h1>

          <p className="text-lg md:text-2xl font-bold text-indigo-100 max-w-2xl mx-auto leading-relaxed">
            Yuk berburu angka, belajar matematika sambil bermain dan temukan jawaban terbaikmu! 🚀
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/learn" onClick={() => sound.playClick()}>
              <Button size="lg" variant="accent" className="w-full sm:w-auto">
                <BookOpen className="w-6 h-6" />
                <span>🚀 MULAI BELAJAR</span>
              </Button>
            </Link>

            <Link to="/play" onClick={() => sound.playClick()}>
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                <Gamepad2 className="w-6 h-6" />
                <span>🎮 MAIN SEKARANG</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Cara Bermain Section */}
      <section className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 flex items-center justify-center gap-2">
            <span>🎮 Cara Bermain</span>
          </h2>
          <p className="text-slate-500 font-bold text-base mt-2">
            Ikuti 6 langkah mudah ini untuk jadi juara matematika!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { step: "1️⃣", title: "Pilih Materi", desc: "Pelajari konsep dasar Faktor & Kelipatan terlebih dahulu." },
            { step: "2️⃣", title: "Pelajari Konsep", desc: "Pahami KPK dan FPB melalui contoh visual interaktif." },
            { step: "3️⃣", title: "Pilih Permainan", desc: "Pilih mode Berburu KPK atau Berburu FPB." },
            { step: "4️⃣", title: "Cari Angka", desc: "Seret Amplop A & B ke papan angka yang tepat!" },
            { step: "5️⃣", title: "Dapatkan XP", desc: "Kumpulkan poin XP dan raih bintang sempurna." },
            { step: "6️⃣", title: "Naik Level!", desc: "Buka level baru dan kumpulkan badge keren." },
          ].map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -4 }}
              className="bg-white rounded-3xl p-6 border-2 border-slate-200 shadow-sm flex flex-col gap-2"
            >
              <span className="text-3xl">{item.step}</span>
              <h3 className="font-extrabold text-lg text-slate-800">{item.title}</h3>
              <p className="text-sm font-medium text-slate-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Kenapa Belajar dengan Game? */}
      <section className="bg-slate-100 rounded-3xl p-8 md:p-10 border-2 border-slate-200 max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-black text-indigo-950">
            💡 Kenapa Belajar dengan Game?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: "🧠", title: "Belajar Sambil Bermain", desc: "Membuat belajar tidak pernah membosankan!" },
            { icon: "🎯", title: "Latihan Konsep", desc: "Visualisasi nyata kelipatan & faktor persekutuan." },
            { icon: "⭐", title: "Dapatkan XP", desc: "Semakin banyak latihan, semakin tinggi skor XP." },
            { icon: "🏆", title: "Kumpulkan Badge", desc: "Koleksi piala dan buktikan keahlian matematikamu." },
          ].map((f) => (
            <div key={f.title} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center gap-2">
              <span className="text-4xl">{f.icon}</span>
              <h4 className="font-extrabold text-slate-800 text-base">{f.title}</h4>
              <p className="text-xs font-medium text-slate-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
