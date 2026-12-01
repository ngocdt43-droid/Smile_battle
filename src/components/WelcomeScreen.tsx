import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/soundEffects';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const handleStartClick = () => {
    soundEngine.playClick();
    onStart();
  };

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-[#0e4ec4]/75 text-white">
      {/* Subtle atmospheric backdrop derived from the uploaded background image */}
      {!imageFailed && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 scale-105 bg-cover bg-center opacity-45 blur-md"
          style={{
            backgroundImage: "url('/assets/aistudio/smile_battle_sua_a921fa7d.png')",
          }}
        />
      )}

      {/* Translucent blue vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#1058d8]/30"
      />

      {/* Full crisp view of the user's uploaded background poster */}
      <main className="relative z-10 flex min-h-0 flex-1 items-center justify-center p-3 md:p-5">
        {!imageFailed ? (
          <img
            src="/assets/aistudio/smile_battle_sua_a921fa7d.png"
            alt="SMILE BATTLE – Nụ cười tỏa sáng: Hướng dẫn chơi 6 bước"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full max-h-full w-full max-w-full rounded-2xl border border-white/20 object-contain shadow-2xl"
          />
        ) : (
          <div className="surface-navy-glass flex flex-col items-center gap-4 rounded-3xl border border-white/20 p-12 text-center">
            <Sparkles className="h-16 w-16 text-orange-500" />
            <h1 className="font-display text-[44px] font-extrabold text-white">
              <span className="text-orange-500">SMILE BATTLE</span> – Nụ cười tỏa sáng
            </h1>
            <p className="text-[28px] text-white/90">
              Cười thật tươi · Thắng thật vui!
            </p>
          </div>
        )}
      </main>

      {/* Bottom translucent dark blue-black bar with prominent orange & white CTA */}
      <footer className="surface-navy-deep relative z-20 flex shrink-0 flex-wrap items-center justify-center gap-6 border-t border-white/20 px-6 py-4 md:justify-between md:px-10">
        <p className="text-center text-[26px] font-semibold text-white/95">
          Không cần đăng nhập · Nhập tên là chơi ngay lập tức
        </p>

        <button
          type="button"
          onClick={handleStartClick}
          className="group inline-flex min-h-[72px] shrink-0 items-center justify-center gap-4 whitespace-nowrap rounded-2xl bg-orange-500 px-10 py-4 text-[30px] font-extrabold text-white shadow-[0_12px_36px_rgba(249,115,22,0.5)] transition-all duration-150 hover:scale-[1.02] hover:bg-orange-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white active:scale-[0.99]"
        >
          <Sparkles className="h-8 w-8 text-white" />
          <span>Bắt đầu trải nghiệm</span>
          <ArrowRight className="h-8 w-8 text-white transition-transform duration-150 group-hover:translate-x-1" />
        </button>
      </footer>
    </div>
  );
}
