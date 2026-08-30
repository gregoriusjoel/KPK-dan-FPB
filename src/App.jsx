import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GameProgressProvider } from './context/GameProgressContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';

// Pages
import { Home } from './pages/Home';
import { Learn } from './pages/Learn';
import { FactorLesson } from './pages/FactorLesson';
import { MultipleLesson } from './pages/MultipleLesson';
import { FPBLesson } from './pages/FPBLesson';
import { KPKLesson } from './pages/KPKLesson';
import { GameSelection } from './pages/GameSelection';
import { LevelSelection } from './pages/LevelSelection';
import { KPKGame } from './pages/KPKGame';
import { FPBGame } from './pages/FPBGame';
import { CustomGame } from './pages/CustomGame';
import { Progress } from './pages/Progress';

export default function App() {
  return (
    <GameProgressProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col justify-between">
          <div>
            <Navbar />
            <main className="px-4 py-6">
              <Routes>
                <Route path="/" element={<Home />} />
                
                {/* Learn routes */}
                <Route path="/learn" element={<Learn />} />
                <Route path="/learn/factor" element={<FactorLesson />} />
                <Route path="/learn/multiple" element={<MultipleLesson />} />
                <Route path="/learn/fpb" element={<FPBLesson />} />
                <Route path="/learn/kpk" element={<KPKLesson />} />

                {/* Play routes */}
                <Route path="/play" element={<GameSelection />} />
                <Route path="/play/custom" element={<CustomGame />} />
                <Route path="/play/:mode/levels" element={<LevelSelection />} />
                <Route path="/play/kpk/:levelId" element={<KPKGame />} />
                <Route path="/play/fpb/:levelId" element={<FPBGame />} />

                {/* Progress route */}
                <Route path="/progress" element={<Progress />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </GameProgressProvider>
  );
}
