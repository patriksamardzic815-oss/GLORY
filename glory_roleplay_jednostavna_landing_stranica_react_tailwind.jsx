import { motion } from "framer-motion";

export default function GloryRoleplayLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-950 to-black text-slate-100">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur border-b border-white/10 bg-black/40">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <span className="h-8 w-8 rounded-2xl bg-emerald-500/20 grid place-items-center ring-1 ring-emerald-400/40 group-hover:scale-105 transition">
              <svg viewBox="0 0 24 24" className="h-5 w-5"><path d="M4 4h16v4H4zM4 10h10v4H4zM4 16h16v4H4z" fill="currentColor"/></svg>
            </span>
            <span className="font-bold tracking-wide">Glory Roleplay</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#features" className="hover:text-emerald-300 transition">Features</a>
            <a href="#join" className="hover:text-emerald-300 transition">Kako se priključiti</a>
            <a href="#rules" className="hover:text-emerald-300 transition">Pravila</a>
            <a href="#faq" className="hover:text-emerald-300 transition">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="https://discord.gg/your-discord" target="_blank" className="px-4 py-2 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold shadow-lg shadow-emerald-500/20 transition">Join Discord</a>
            <a href="#join" className="px-4 py-2 rounded-2xl border border-white/15 hover:bg-white/5 transition">Play Now</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute -inset-24 bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.18),rgba(0,0,0,0))]"></div>
        <div className="mx-auto max-w-7xl px-4 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="text-4xl md:text-6xl font-extrabold leading-tight">
              Balkan <span className="text-emerald-400">Glory</span> Roleplay
            </motion.h1>
            <p className="mt-5 text-lg text-slate-300 max-w-prose">
              Ulaziš u svijet prilagođenih skripti, bogate ekonomije i ozbiljnog RP‑a. Bez whiteliste — samo pokreni FiveM i pridruži se ekipi.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="fivem://connect/cfx.re/join/YOURCODE" className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold shadow-lg shadow-emerald-500/20 transition">Connect (cfx.re)</a>
              <a href="https://discord.gg/your-discord" target="_blank" className="px-5 py-3 rounded-2xl border border-white/15 hover:bg-white/5 transition">Discord</a>
              <a href="#features" className="px-5 py-3 rounded-2xl border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10 transition">Saznaj više</a>
            </div>
            <div className="mt-6 text-xs text-slate-400">
              • Uvijek poštuj pravila RP‑a • Bez cheatova • Poštuj staff i igrače
            </div>
          </div>
          <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} transition={{duration:0.7}} className="relative">
            <img src="https://images.unsplash.com/photo-1617201804186-7f8b3d299c24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="City skyline" className="rounded-2xl shadow-xl" />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10"></div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/10 bg-black/40 py-6 text-center text-sm text-slate-400">
        © 2025 Glory Roleplay. Sva prava pridržana.
      </footer>
    </div>
  );
}
