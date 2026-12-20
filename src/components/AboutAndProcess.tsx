import React, { useEffect, useRef, useState } from 'react';
import {
  Compass,
  Database,
  Layout,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import {
  ADVANTAGES,
  PROCESS_STEPS,
  SPECIALTY_BARS,
  TEAM_DISCIPLINES,
  VALUES,
} from '../data/siteData';
import { Reveal } from './Reveal';

function DisciplineIcon({ icon }: { icon: 'layout' | 'database' | 'compass' }) {
  const cls = 'w-5 h-5 text-cyan-600 dark:text-cyan-400';
  if (icon === 'layout') return <Layout className={cls} aria-hidden="true" />;
  if (icon === 'database') return <Database className={cls} aria-hidden="true" />;
  return <Compass className={cls} aria-hidden="true" />;
}

/**
 * Barras animadas de especialidades usando transform: scaleX() (compositor-friendly).
 */
function AnimatedSpecialtyBars() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setVisible(true);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="space-y-4">
      {SPECIALTY_BARS.map((bar, idx) => (
        <div key={bar.label}>
          <div className="flex items-center justify-between gap-4 text-sm mb-1.5">
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {bar.label}
            </span>
            <span className="font-mono text-xs tabular-nums text-cyan-700 dark:text-cyan-400">
              {bar.percentage}%
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full w-full origin-left rounded-full bg-brand-gradient transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transitionDelay: `${idx * 90}ms`,
                transform: `scaleX(${visible ? bar.percentage / 100 : 0})`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function AboutAndProcess() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const activeStep = PROCESS_STEPS[activeStepIdx];

  return (
    <>
      {/* SECCIÓN 7: SOBRE NOSOTROS / NUESTRO EQUIPO (sin nombres personales) */}
      <section
        id="nosotros"
        className="py-20 sm:py-28 bg-slate-100/70 dark:bg-[#0D1324]/70 border-y border-slate-200/70 dark:border-slate-800/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Columna izquierda: misión y valores */}
            <div className="lg:col-span-6 space-y-8">
              <Reveal>
                <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
                  Sobre nosotros
                </p>
                <h2 className="mt-2 font-display font-bold tracking-tight text-3xl sm:text-4xl text-slate-900 dark:text-white">
                  Un equipo técnico unido por una misión clara
                </h2>
                <p className="mt-4 text-lg font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                  “Hacer que la tecnología de calidad sea accesible para negocios
                  en crecimiento.”
                </p>
                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  En Empresa de Desarrollo trabajamos como un estudio colectivo:
                  combinamos ingeniería de software, arquitectura de datos y diseño
                  de experiencia para acompañar a PyMEs, emprendedores y
                  profesionales en México sin complicaciones innecesarias.
                </p>
              </Reveal>

              {/* 4 Valores */}
              <Reveal delayMs={90}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 pt-4 border-t border-slate-200 dark:border-slate-800">
                  {VALUES.map((val) => (
                    <div key={val.title}>
                      <h3 className="font-display font-semibold text-base text-slate-900 dark:text-white">
                        {val.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Columna derecha: áreas del equipo y barras de especialidades */}
            <div className="lg:col-span-6 space-y-8">
              <Reveal delayMs={60}>
                <div className="space-y-3.5">
                  {TEAM_DISCIPLINES.map((area) => (
                    <div
                      key={area.id}
                      className="p-5 rounded-2xl bg-white/85 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-800/90 flex items-start gap-4"
                    >
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/70 flex items-center justify-center">
                        <DisciplineIcon icon={area.icon} />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <h3 className="font-display font-semibold text-base sm:text-lg text-slate-900 dark:text-white">
                            {area.title}
                          </h3>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            · {area.subtitle}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {area.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* Barras animadas de especialidades */}
              <Reveal delayMs={120}>
                <div className="p-6 rounded-2xl bg-white/85 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-800/90">
                  <h3 className="font-display font-semibold text-base text-slate-900 dark:text-white mb-5">
                    Nuestras especialidades técnicas
                  </h3>
                  <AnimatedSpecialtyBars />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 8: PROCESO DE TRABAJO (Línea de tiempo interactiva en 5 pasos) */}
      <section id="proceso" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
                Proceso de trabajo
              </p>
              <h2 className="mt-2 font-display font-bold tracking-tight text-3xl sm:text-4xl text-slate-900 dark:text-white">
                Cinco pasos claros desde tu idea hasta el lanzamiento
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Haz clic en cada etapa para conocer qué hacemos y qué recibes en
                cada fase del proyecto.
              </p>
            </div>
          </Reveal>

          {/* Selector horizontal de pasos */}
          <Reveal delayMs={80}>
            <div
              role="tablist"
              aria-label="Etapas del proceso de desarrollo"
              className="mt-10 grid grid-cols-1 sm:grid-cols-5 gap-3"
            >
              {PROCESS_STEPS.map((item, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStepIdx(idx)}
                    className={`group text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                      isActive
                        ? 'bg-white dark:bg-slate-900/90 border-cyan-500/60 dark:border-cyan-400/60 shadow-sm'
                        : 'bg-white/50 dark:bg-slate-900/35 border-slate-200/80 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          isActive
                            ? 'text-cyan-600 dark:text-cyan-400'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        Paso {item.step}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-6 h-1 rounded-full transition-colors ${
                          isActive
                            ? 'bg-brand-gradient'
                            : 'bg-slate-200 dark:bg-slate-800'
                        }`}
                      />
                    </div>
                    <p
                      className={`mt-2.5 font-display font-semibold text-base ${
                        isActive
                          ? 'text-slate-900 dark:text-white'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {item.duration}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Panel de detalle del paso seleccionado */}
            <div
              role="tabpanel"
              className="mt-5 p-6 sm:p-8 rounded-2xl bg-white/85 dark:bg-slate-900/65 border border-slate-200/90 dark:border-slate-800/90 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-8 space-y-2.5">
                <p className="text-xs font-mono text-cyan-700 dark:text-cyan-400">
                  Etapa {activeStep.step} de 05 · {activeStep.duration}
                </p>
                <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
                  {activeStep.title} — {activeStep.summary}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeStep.details}
                </p>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-slate-200 dark:lg:border-slate-800 lg:pl-6 space-y-4">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Entregable clave
                  </p>
                  <p className="mt-1 flex items-start gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5 text-cyan-600 dark:text-cyan-400"
                      aria-hidden="true"
                    />
                    <span>{activeStep.deliverable}</span>
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStepIdx(
                        (prev) => (prev + 1) % PROCESS_STEPS.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 transition-colors cursor-pointer"
                  >
                    <span>
                      Siguiente paso:{' '}
                      {PROCESS_STEPS[(activeStepIdx + 1) % PROCESS_STEPS.length].title}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECCIÓN 9: ¿POR QUÉ EMPRESA DE DESARROLLO? */}
      <section
        aria-labelledby="why-us-heading"
        className="py-20 sm:py-24 bg-slate-100/70 dark:bg-[#0D1324]/70 border-y border-slate-200/70 dark:border-slate-800/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
                Ventajas reales
              </p>
              <h2
                id="why-us-heading"
                className="mt-2 font-display font-bold tracking-tight text-3xl sm:text-4xl text-slate-900 dark:text-white"
              >
                ¿Por qué trabajar con Empresa de Desarrollo?
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
            {ADVANTAGES.map((adv, idx) => (
              <Reveal key={adv.number} delayMs={idx * 65}>
                <div className="h-full p-6 sm:p-7 rounded-2xl bg-white/85 dark:bg-slate-900/60 border border-slate-200/85 dark:border-slate-800/90 hover:border-cyan-500/40 dark:hover:border-cyan-400/40 transition-colors duration-200">
                  <span className="font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-400 tabular-nums">
                    {adv.number}
                  </span>
                  <h3 className="mt-3 font-display font-semibold text-xl text-slate-900 dark:text-white">
                    {adv.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {adv.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
