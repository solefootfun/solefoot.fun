"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Camera, Footprints, Heart, Trophy } from "lucide-react";

const SOLANA_MINT = "4eAxhdQP5xN9apzAbLz3whuQoLkyr3Fuc4Z7nBbTpump";
const BUY_URL = `https://pump.fun/coin/${SOLANA_MINT}`;

export default function Home() {
  const reducedMotion = useReducedMotion();
  const entrance = { initial: { opacity: 1, y: reducedMotion ? 0 : 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: .65 } };
  return <div className="min-h-screen bg-[#141513] text-[#f3f0e7]">
    <header className="border-b border-white/10">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="/" className="flex items-center gap-2 text-3xl font-black tracking-[-.07em]">
          <Footprints size={25} className="text-[#ff653f]" />solefoot.
        </a>
        <a href="#how-it-works" className="font-mono text-xs hover:text-[#ff653f]">HOW IT WORKS</a>
      </nav>
    </header>
    <main>
    <section className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-4 overflow-hidden px-5 pb-12 pt-12 sm:px-8 sm:pt-16 lg:min-h-[690px] lg:grid-cols-[1.08fr_1fr] lg:gap-0 lg:pb-16">
      <motion.div {...entrance} className="relative z-10 min-w-0">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.03] px-3 py-2 font-mono text-[10px] tracking-[.12em]"><span className="h-1.5 w-1.5 rounded-full bg-[#c5dfa2]" /> ROUNDS PAUSED</div>
        <h1 className="text-[clamp(2.85rem,6.6vw,6.1rem)] font-black uppercase leading-[.88] tracking-[-.075em]">Good soles.<br /><span className="text-[#ff653f]">Great shots.</span></h1>
        <p className="mt-8 max-w-[390px] text-lg leading-7 text-[#a7a89c]">
          Snap a sole. Let the crowd pick a winner.<br />Entries and voting are paused for now.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-5">
          <a href={BUY_URL} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-[#ff653f] px-6 py-4 text-sm font-bold text-black hover:bg-[#e5ecda]">
            Buy on Pump.fun <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a href="#how-it-works" className="inline-flex items-center gap-2 text-sm text-[#b9baaf] hover:text-white">
            How it works <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="mt-5 max-w-[480px] rounded-2xl border border-white/10 bg-[#1b1e17] p-4">
          <p className="font-mono text-[11px] tracking-[.18em] text-[#ff997c]">SOLANA TOKEN CA</p>
          <code className="mt-2 block select-all break-all text-sm leading-6 text-[#e5ecda]">{SOLANA_MINT}</code>
        </div>
      </motion.div>
      <div className="hero-scene relative mx-auto h-[390px] w-full max-w-[580px] sm:h-[510px] lg:h-[590px]" aria-label="Decorative 3D cartoon foot sculpture">
        <div className="scene-orbit scene-orbit-one" /><div className="scene-orbit scene-orbit-two" />
        <div className="scene-sphere scene-sphere-cream" /><div className="scene-sphere scene-sphere-orange" />
        <span className="absolute left-4 top-8 font-mono text-[9px] tracking-[.22em] text-white/30">THE SOLE HAS LANDED</span>
        <motion.img src="/solefoot-hero.png" alt="Orange 3D cartoon foot with a chrome orbit" fetchPriority="high" draggable={false} className="relative z-[2] h-full w-full object-contain p-4 drop-shadow-[0_30px_30px_rgba(0,0,0,.3)]" animate={reducedMotion ? {} : { y: [0, -14, 0], rotate: [-5, -1, -5] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} />
        <div className="absolute bottom-14 left-0 z-10 -rotate-6 rounded-xl border border-white/20 bg-[#e5ecda] px-5 py-3 text-[#252a1b] shadow-[4px_6px_0_rgba(0,0,0,.4)]"><span className="font-mono text-[9px] tracking-widest">NO SHOES REQUIRED</span><p className="mt-1 flex items-center gap-2 text-lg font-black"><Footprints size={18} /> Sole purpose.</p></div>
        <div className="absolute right-0 top-16 z-10 flex h-24 w-24 rotate-12 flex-col items-center justify-center rounded-full border-[3px] border-[#ff653f] text-[#ff653f] sm:h-28 sm:w-28"><Trophy size={24} /><span className="mt-1 text-xs font-black">SOLE TO WIN</span><span className="font-mono text-[8px]">EVERY ROUND</span></div>
        <span className="absolute bottom-5 right-4 font-mono text-[9px] tracking-widest text-white/25">SOLEFOOT STUDIO / 001</span>
      </div>
    </section>
    <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <motion.div {...entrance} className="flex flex-wrap items-end justify-between gap-5"><div><p className="font-mono text-[10px] tracking-[.2em] text-[#ff8c6e]">A LITTLE WEIRD. PRETTY SIMPLE.</p><h2 className="mt-4 text-4xl font-bold tracking-[-.055em] sm:text-5xl">Put your best foot forward.</h2></div><p className="max-w-[220px] text-sm leading-6 text-[#8d9282]">Three steps from a camera snap<br className="hidden sm:block" /> to the final vote.</p></motion.div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[{ n: "01", title: "Snap your sole.", text: "Open your camera and take a fresh foot photo.", icon: Camera, tone: "#ff653f" }, { n: "02", title: "Let the votes talk.", text: "Browse the gallery and vote for your favorite photo.", icon: Heart, tone: "#c5dfa2" }, { n: "03", title: "Walk away a winner.", text: "The photo with the most votes wins the round.", icon: Trophy, tone: "#e9e4d5" }].map(({ n, title, text, icon: Icon, tone }) => <motion.article key={n} {...entrance} whileHover={reducedMotion ? {} : { y: -6 }} className="step-card rounded-[22px] border border-white/10 bg-[#1b1d17] p-7"><div className="flex items-center justify-between"><span className="font-mono text-xs text-[#717862]">/ {n}</span><div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 shadow-[inset_0_2px_2px_rgba(255,255,255,.2),0_8px_14px_rgba(0,0,0,.25)]" style={{ background: tone, color: "#292d21", transform: "rotate(-8deg)" }}><Icon size={29} strokeWidth={1.6} /></div></div><h3 className="mt-9 text-2xl font-bold tracking-[-.04em]">{title}</h3><p className="mt-3 max-w-[270px] text-sm leading-6 text-[#969c88]">{text}</p></motion.article>)}
      </div>
    </section>
    </main>
    <footer className="border-t border-white/10"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-7 sm:px-8"><p className="text-xl font-black tracking-[-.06em]">solefoot<span className="text-[#ff653f]">.</span></p><p className="font-mono text-[9px] tracking-widest text-[#767e68]">A LITTLE SOLE GOES A LONG WAY.</p></div></footer>
  </div>;
}
