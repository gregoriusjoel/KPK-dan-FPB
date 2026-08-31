import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export const Envelope = ({
  who, // "A" | "B"
  number,
  pos,
  onDragStart,
  onDragEnd,
  onSelect,
  isSelected = false
}) => {
  const isA = who === "A";
  const colorClass = isA ? "envelope-a" : "envelope-b";
  const subtext = `Angka ${who}: ${number}`;

  const [isDragging, setIsDragging] = useState(false);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);

  // Helper to find cell under coordinate
  const checkHoverCell = (x, y) => {
    const element = document.elementFromPoint(x, y);
    const cell = element?.closest('[data-cell-number]');
    if (cell) {
      const cellNum = cell.getAttribute('data-cell-number');
      window.dispatchEvent(new CustomEvent('cell-hover', { detail: { number: cellNum, who } }));
    } else {
      window.dispatchEvent(new CustomEvent('cell-hover', { detail: { number: null, who: null } }));
    }
  };

  const handleDropCell = (x, y) => {
    const element = document.elementFromPoint(x, y);
    const cell = element?.closest('[data-cell-number]');
    if (cell && onDragEnd) {
      const cellNum = parseInt(cell.getAttribute('data-cell-number'), 10);
      onDragEnd(who, cellNum);
    } else {
      if (onDragEnd) onDragEnd(who, null);
    }
    window.dispatchEvent(new CustomEvent('cell-hover', { detail: { number: null, who: null } }));
  };

  // Touch handlers for mobile devices
  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    if (!touch) return;
    setIsDragging(true);
    isDraggingRef.current = true;
    setDragPos({ x: touch.clientX, y: touch.clientY });
    if (onDragStart) onDragStart(who);
  };

  const handleTouchMove = (e) => {
    if (!isDraggingRef.current) return;
    const touch = e.touches[0];
    if (!touch) return;
    // Prevent mobile page scrolling while dragging envelope
    if (e.cancelable) e.preventDefault();
    setDragPos({ x: touch.clientX, y: touch.clientY });
    checkHoverCell(touch.clientX, touch.clientY);
  };

  const handleTouchEnd = (e) => {
    if (!isDraggingRef.current) return;
    setIsDragging(false);
    isDraggingRef.current = false;
    const touch = e.changedTouches[0];
    if (touch) {
      handleDropCell(touch.clientX, touch.clientY);
    }
  };

  // Pointer/Mouse handlers for desktop
  const handlePointerDown = (e) => {
    if (e.pointerType === 'touch') return; // Handled by touch listeners
    if (e.button !== undefined && e.button !== 0) return;
    setIsDragging(true);
    isDraggingRef.current = true;
    setDragPos({ x: e.clientX, y: e.clientY });

    if (onDragStart) onDragStart(who);

    const handlePointerMove = (moveEv) => {
      setDragPos({ x: moveEv.clientX, y: moveEv.clientY });
      checkHoverCell(moveEv.clientX, moveEv.clientY);
    };

    const handlePointerUp = (upEv) => {
      setIsDragging(false);
      isDraggingRef.current = false;
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      handleDropCell(upEv.clientX, upEv.clientY);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  return (
    <>
      {/* Base stationary envelope card */}
      <div className="flex flex-col items-center gap-2">
        <motion.div
          whileHover={{ scale: 1.06, y: -4 }}
          whileTap={{ scale: 0.95 }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onPointerDown={handlePointerDown}
          onClick={onSelect}
          className={`w-40 md:w-44 lg:w-48 h-28 md:h-32 rounded-3xl ${colorClass} text-white font-bold flex flex-col items-center justify-center gap-1.5 relative cursor-grab active:cursor-grabbing transition-all select-none touch-none border-2 border-white/40 overflow-hidden ${
            isSelected ? 'ring-4 ring-yellow-400 scale-105 shadow-glow-yellow' : ''
          }`}
        >
          {/* Dynamic SVG Envelope Flap */}
          <svg className="absolute top-0 left-0 w-full h-11 pointer-events-none" viewBox="0 0 100 45" preserveAspectRatio="none">
            <path d="M0,0 L50,38 L100,0 Z" fill="rgba(255,255,255,0.28)" />
            <path d="M0,0 L50,38 L100,0" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          </svg>

          {/* Envelope Title */}
          <span className="text-base md:text-lg lg:text-xl font-black z-10 drop-shadow-md whitespace-nowrap flex items-center gap-1 mt-3">
            <span>✉️</span>
            <span>Amplop {who}</span>
          </span>

          {/* Subtext pill */}
          <span className="text-xs md:text-sm font-extrabold text-white bg-black/25 backdrop-blur-sm px-3.5 py-1 rounded-full z-10 border border-white/30 whitespace-nowrap shadow-inner">
            {subtext}
          </span>
        </motion.div>

        {/* Location status badge */}
        <div className="text-center font-extrabold text-xs md:text-sm text-slate-700 bg-white border-2 border-slate-200 px-4 py-1.5 rounded-full shadow-sm whitespace-nowrap">
          {pos ? `📍 Di angka ${pos}` : '👉 Seret / Ketuk ke papan'}
        </div>
      </div>

      {/* Floating dragging envelope */}
      {isDragging && (
        <div
          style={{
            position: 'fixed',
            left: `${dragPos.x}px`,
            top: `${dragPos.y}px`,
            transform: 'translate(-50%, -50%) scale(1.15) rotate(3deg)',
            pointerEvents: 'none',
            zIndex: 9999
          }}
          className={`w-40 md:w-44 lg:w-48 h-28 md:h-32 rounded-3xl ${colorClass} text-white font-bold flex flex-col items-center justify-center gap-1.5 shadow-2xl opacity-95 border-2 border-white/60 overflow-hidden pointer-events-none`}
        >
          <svg className="absolute top-0 left-0 w-full h-11 pointer-events-none" viewBox="0 0 100 45" preserveAspectRatio="none">
            <path d="M0,0 L50,38 L100,0 Z" fill="rgba(255,255,255,0.3)" />
          </svg>
          <span className="text-base md:text-lg font-black z-10 drop-shadow-md whitespace-nowrap">
            ✉️ Amplop {who}
          </span>
          <span className="text-xs md:text-sm font-extrabold text-white bg-black/30 px-3 py-1 rounded-full z-10 border border-white/30 whitespace-nowrap">
            {subtext}
          </span>
        </div>
      )}
    </>
  );
};
