import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, FolderKanban } from 'lucide-react';
import { COUNTER_STATS, HERO_PHRASES, type CounterStat } from '../data/siteData';

interface HeroSectionProps {
  theme: 'dark' | 'light';
}

/**
 * Fondo interactivo de partículas sutiles en canvas (pausado si prefers-reduced-motion).
 */
function AmbientParticles({ theme }: { theme: 'dark' | 'light' }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const count = Math.min(38, Math.floor((width * height) / 28000));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.6 + 0.8,
      cyan: Math.random() > 0.45,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const lineAlpha = theme === 'dark' ? 0.1 : 0.08;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.cyan
          ? theme === 'dark'
            ? 'rgba(34, 211, 238, 0.48)'
            : 'rgba(8, 145, 178, 0.35)'
          : theme === 'dark'
            ? 'rgba(139, 92, 246, 0.45)'
            : 'rgba(124, 58, 237, 0.30)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              theme === 'dark'
                ? `rgba(148, 163, 184, ${lineAlpha * (1 - dist / 135)})`
                : `rgba(100, 116, 139, ${lineAlpha * (1 - dist / 135)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      animationId = window.requestAnimationFrame(draw);
    };

    animationId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-80"
    />
  );
}

/**
 * Mockup animado de laptop + celular flotando construido con CSS y SVG.
 */
function FloatingDevicesMockup() {
  return (
    <div
      className="relative w-full max-w-[560px] mx-auto lg:ml-auto pt-4 pb-10 sm:pb-12 select-none"
      aria-label="Vista previa ilustrada de un panel web en laptop y una aplicación móvil flotando"
      role="img"
    >
      {/* Halo de gradiente detrás de los dispositivos */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-full bg-gradient-to-tr from-cyan-500/20 via-violet-500/15 to-transparent blur-3xl opacity-75 dark:opacity-90 pointer-events-none"
      />

      {/* LAPTOP FLOTANTE */}
      <div className="relative animate-float-laptop">
        <div className="rounded-2xl border border-slate-300/80 dark:border-slate-700/80 bg-white/95 dark:bg-[#111827]/95 shadow-2xl shadow-slate-900/10 dark:shadow-cyan-950/40 backdrop-blur-md overflow-hidden">
          {/* Barra superior del navegador */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/90">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
            </div>
            <div className="px-3 py-0.5 rounded-md bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 text-[11px] font-mono text-slate-500 dark:text-slate-400">
              panel.tunegocio.mx
            </div>
            <div className="w-10" aria-hidden="true" />
          </div>

          {/* Pantalla del panel administrativo */}
          <div className="p-4 sm:p-5 grid grid-cols-12 gap-3.5">
            {/* Barra lateral estilizada */}
            <div className="col-span-3 hidden sm:flex flex-col gap-2 pr-2 border-r border-slate-200/70 dark:border-slate-800/80">
              <div className="h-2.5 w-16 rounded bg-cyan-500/30 dark:bg-cyan-400/25 mb-2" />
              <div className="h-7 rounded-md bg-cyan-500/12 dark:bg-cyan-400/12 border border-cyan-500/25 px-2 flex items-center">
                <span className="text-[10px] font-medium text-cyan-700 dark:text-cyan-300">Resumen</span>
              </div>
              <div className="h-7 rounded-md px-2 flex items-center text-[10px] text-slate-500 dark:text-slate-400">
                Pedidos
              </div>
              <div className="h-7 rounded-md px-2 flex items-center text-[10px] text-slate-500 dark:text-slate-400">
                Clientes
              </div>
              <div className="h-7 rounded-md px-2 flex items-center text-[10px] text-slate-500 dark:text-slate-400">
                Inventario
              </div>
              <div className="mt-auto pt-4">
                <div className="h-12 rounded-lg bg-gradient-to-br from-cyan-500/15 to-violet-500/15 border border-slate-200 dark:border-slate-700/60 p-2 flex flex-col justify-between">
                  <span className="text-[9px] text-slate-500 dark:text-slate-400">Sincronizado</span>
                  <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div className="h-full w-4/5 rounded-full bg-brand-gradient" />
                  </div>
                </div>
              </div>
            </div>

            {/* Contenido principal del dashboard */}
            <div className="col-span-12 sm:col-span-9 space-y-3.5">
              {/* Tarjetas de métricas */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl p-2.5 bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Ventas</p>
                  <p className="mt-0.5 text-sm sm:text-base font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                    $148.5k
                  </p>
                  <p className="text-[10px] text-cyan-600 dark:text-cyan-400">+24% mes</p>
                </div>
                <div className="rounded-xl p-2.5 bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Pedidos</p>
                  <p className="mt-0.5 text-sm sm:text-base font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                    312
                  </p>
                  <p className="text-[10px] text-violet-600 dark:text-violet-400">Al día</p>
                </div>
                <div className="rounded-xl p-2.5 bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Tiempo</p>
                  <p className="mt-0.5 text-sm sm:text-base font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                    0.4s
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Carga web</p>
                </div>
              </div>

              {/* Gráfica SVG limpia */}
              <div className="rounded-xl p-3 bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-medium text-slate-700 dark:text-slate-200">
                    Crecimiento de operación
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    Últimos 6 meses
                  </span>
                </div>
                <svg viewBox="0 0 300 92" className="w-full h-20 overflow-visible">
                  <defs>
                    <linearGradient id="chartStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#22D3EE" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                    <linearGradient id="chartFill" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  {/* Líneas guía horizontales */}
                  <line x1="0" y1="22" x2="300" y2="22" className="stroke-slate-200 dark:stroke-slate-800" strokeDasharray="3 3" />
                  <line x1="0" y1="52" x2="300" y2="52" className="stroke-slate-200 dark:stroke-slate-800" strokeDasharray="3 3" />
                  <line x1="0" y1="82" x2="300" y2="82" className="stroke-slate-200 dark:stroke-slate-800" />
                  {/* Área */}
                  <path
                    d="M0 74 C40 68, 65 56, 105 49 C145 42, 175 52, 215 30 C248 12, 275 18, 300 8 L300 84 L0 84 Z"
                    fill="url(#chartFill)"
                  />
                  {/* Curva principal */}
                  <path
                    d="M0 74 C40 68, 65 56, 105 49 C145 42, 175 52, 215 30 C248 12, 275 18, 300 8"
                    fill="none"
                    stroke="url(#chartStroke)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle cx="215" cy="30" r="4" className="fill-cyan-400 stroke-[#0A0F1C]" strokeWidth="1.5" />
                  <circle cx="300" cy="8" r="4.5" className="fill-violet-400 stroke-[#0A0F1C]" strokeWidth="1.5" />
                </svg>
              </div>

              {/* Filas de actividad */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/80 text-[11px]">
                  <span className="text-slate-700 dark:text-slate-200 font-medium">
                    Catálogo actualizado
                  </span>
                  <span className="font-mono text-slate-500 dark:text-slate-400">API REST</span>
                </div>
                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/80 text-[11px]">
                  <span className="text-slate-700 dark:text-slate-200 font-medium">
                    Respaldo automático
                  </span>
                  <span className="font-mono text-cyan-600 dark:text-cyan-400">PostgreSQL</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Base metálica estilizada de la laptop */}
        <div
          aria-hidden="true"
          className="mx-auto w-[92%] h-3 rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-400/80 dark:from-slate-700 dark:to-slate-800 border-x border-b border-slate-400/40 dark:border-slate-600/40 shadow-lg"
        />
      </div>

      {/* CELULAR FLOTANTE EN PRIMER PLANO */}
      <div className="animate-float-phone absolute -bottom-1 right-1 sm:-right-3 w-[168px] sm:w-[192px] rounded-[26px] border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1424] shadow-2xl shadow-slate-950/30 p-2.5">
        {/* Isla superior */}
        <div
          aria-hidden="true"
          className="w-14 h-2.5 mx-auto mb-2.5 rounded-full bg-slate-200 dark:bg-slate-800"
        />
        <div className="space-y-2">
          <div className="rounded-xl p-2.5 bg-gradient-to-br from-cyan-500/15 via-slate-100 to-violet-500/15 dark:from-cyan-500/15 dark:via-slate-900 dark:to-violet-500/20 border border-cyan-500/20">
            <p className="text-[10px] text-slate-600 dark:text-slate-300 font-medium">
              App Móvil
            </p>
            <p className="text-xs font-display font-bold text-slate-900 dark:text-white mt-0.5">
              Android & iOS
            </p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div className="h-full w-3/4 rounded-full bg-brand-gradient" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-lg p-2 bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
              <p className="text-[9px] text-slate-500 dark:text-slate-400">Clientes</p>
              <p className="text-xs font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                +1.2k
              </p>
            </div>
            <div className="rounded-lg p-2 bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
              <p className="text-[9px] text-slate-500 dark:text-slate-400">Alertas</p>
              <p className="text-xs font-mono font-semibold tabular-nums text-cyan-600 dark:text-cyan-400">
                En vivo
              </p>
            </div>
          </div>

          <div className="rounded-lg py-1.5 px-2 bg-slate-900 dark:bg-cyan-400/15 text-center">
            <span className="text-[10px] font-semibold text-white dark:text-cyan-300">
              Nuevo pedido listo
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Contador individual animado con IntersectionObserver.
 */
function AnimatedCounterCard({ stat }: { stat: CounterStat }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (stat.value === undefined) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setCount(stat.value);
      setStarted(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [stat.value]);

  useEffect(() => {
    if (!started || stat.value === undefined) return;
    const target = stat.value;
    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started, stat.value]);

  return (
    <div
      ref={ref}
      className="px-5 py-6 flex flex-col justify-between bg-white/75 dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800/80 rounded-2xl"
    >
      <div className="font-display font-bold tracking-tight text-2xl sm:text-3xl text-slate-900 dark:text-white">
        {stat.value !== undefined ? (
          <span className="font-mono tabular-nums text-brand-gradient">
            {count}
            {stat.suffix}
          </span>
        ) : (
          <span className="text-xl sm:text-2xl text-slate-900 dark:text-white">
            {stat.displayText}
          </span>
        )}
      </div>
      <div className="mt-2">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          {stat.label}
        </p>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          {stat.sublabel}
        </p>
      </div>
    </div>
  );
}

export function HeroSection({ theme }: HeroSectionProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState(HERO_PHRASES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayed(HERO_PHRASES[0]);
      return;
    }

    const currentPhrase = HERO_PHRASES[phraseIndex];
    let timeoutId: number;

    if (!isDeleting && displayed === currentPhrase) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2100);
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % HERO_PHRASES.length);
    } else {
      const speed = isDeleting ? 42 : 76;
      timeoutId = window.setTimeout(() => {
        setDisplayed((prev) =>
          isDeleting
            ? currentPhrase.slice(0, prev.length - 1)
            : currentPhrase.slice(0, prev.length + 1)
        );
      }, speed);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, isDeleting, phraseIndex]);

  return (
    <section
      id="inicio"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Malla de gradiente ambiental */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-mesh-slow absolute -top-36 -left-24 w-[520px] h-[520px] rounded-full bg-cyan-400/15 dark:bg-cyan-500/12 blur-[110px]" />
        <div className="animate-mesh-slow absolute top-16 -right-24 w-[540px] h-[540px] rounded-full bg-violet-500/12 dark:bg-violet-600/14 blur-[120px]" />
      </div>

      {/* Partículas interactivas en canvas */}
      <AmbientParticles theme={theme} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero principal en 2 columnas equilibradas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400 tracking-wide">
              Estudio de desarrollo de software · México
            </p>

            <h1 className="font-display font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08] text-[clamp(2.35rem,4.3vw,3.75rem)]">
              Desarrollamos{' '}
              <span className="block min-h-[1.2em] text-brand-gradient">
                {displayed}
                <span
                  aria-hidden="true"
                  className="inline-block w-[3px] h-[0.88em] ml-1 align-middle bg-cyan-500 dark:bg-cyan-400 animate-caret"
                />
              </span>
              que hacen crecer tu negocio
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Somos un estudio de desarrollo de software. Convertimos tu idea en
              tecnología que funciona, desde cero y con herramientas modernas.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-violet-400 hover:brightness-110 active:scale-[0.98] rounded-xl transition-all duration-200 whitespace-nowrap shadow-[0_10px_30px_-10px_rgba(34,211,238,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <span>Cotiza gratis</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#proyectos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 bg-white/80 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-slate-300 dark:border-slate-700/80 rounded-xl transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <FolderKanban className="w-4 h-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <span>Ver proyectos</span>
              </a>
            </div>
          </div>

          {/* Columna derecha: mockup flotante de laptop y celular */}
          <div className="lg:col-span-6">
            <FloatingDevicesMockup />
          </div>
        </div>

        {/* Sección 3: Contadores animados */}
        <div
          aria-label="Indicadores de experiencia"
          className="mt-14 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {COUNTER_STATS.map((stat) => (
            <AnimatedCounterCard key={stat.id} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
