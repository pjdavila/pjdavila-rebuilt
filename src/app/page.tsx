import Hero from '@/components/Hero';

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Hero />
      
      {/* Scroll indicator for experimental feel */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <span className="text-[10px] uppercase tracking-[0.3em] text-white">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </main>
  );
}
