import React from 'react';
import { Globe, Smartphone, Layers, Server, Cpu, Check } from 'lucide-react';
import { SERVICES, TECH_STACK, type ServiceItem } from '../data/siteData';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const cls = 'w-5 h-5 text-cyan-600 dark:text-cyan-400';
  switch (icon) {
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'server':
      return <Server className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
  }
}

/**
 * Logos vectoriales limpios para el stack tecnológico.
 */
function TechLogo({ id }: { id: string }) {
  switch (id) {
    case 'angular':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true">
          <path d="M16 2L3 6.6L5 23.2L16 30L27 23.2L29 6.6L16 2Z" fill="#DD0031" />
          <path d="M16 2V30L27 23.2L29 6.6L16 2Z" fill="#C3002F" />
          <path d="M16 6.2L8.4 23.2H11.3L12.9 19.3H19.1L20.7 23.2H23.6L16 6.2ZM18 16.8H14L16 12L18 16.8Z" fill="#FFFFFF" />
        </svg>
      );
    case 'ionic':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="none" stroke="#3880FF" strokeWidth="2.5" />
          <circle cx="16" cy="16" r="5.2" fill="#3880FF" />
          <circle cx="24.5" cy="7.5" r="2.6" fill="#3880FF" />
        </svg>
      );
    case 'nestjs':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true">
          <path
            d="M25.5 10.2C23.7 6.4 19.2 4.5 14.8 5.4C10.5 6.3 7.2 9.8 6.5 14.1C5.9 18.2 7.8 22.3 11.2 24.6C13.8 26.3 17.1 26.8 20.1 25.9C23.1 25 25.4 22.7 26.1 19.7C26.5 17.9 25.7 16.1 24.1 15.2C22.2 14.1 19.9 14.7 18.6 16.4C17.9 17.3 16.6 17.7 15.5 17.2C14.1 16.6 13.6 14.9 14.3 13.6C15.1 12.1 16.9 11.4 18.6 11.9C20.5 12.5 22.5 13.4 24.5 12.7C25.5 12.3 26 11.2 25.5 10.2Z"
            fill="#E0234E"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#3178C6" />
          <path d="M9 15.5H16.5V17.7H14V25.5H11.5V17.7H9V15.5Z" fill="#FFFFFF" />
          <path
            d="M17.8 23.2C18.5 23.7 19.5 24 20.5 24C21.5 24 22.1 23.6 22.1 22.9C22.1 22.2 21.5 21.9 20.2 21.5C18.3 20.9 17.3 20 17.3 18.4C17.3 16.6 18.8 15.3 21.1 15.3C22.3 15.3 23.3 15.6 24 16L23.3 17.9C22.7 17.6 21.9 17.3 21.1 17.3C20.2 17.3 19.7 17.7 19.7 18.2C19.7 18.9 20.3 19.1 21.6 19.6C23.6 20.3 24.5 21.2 24.5 22.8C24.5 24.7 23 26 20.4 26C19.1 26 17.9 25.6 17.2 25.1L17.8 23.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true">
          <path
            d="M15.8 4C11.4 4 11.7 5.9 11.7 5.9V8.5H16V9.3H9.2C9.2 9.3 6 8.9 6 13.7C6 18.5 8.8 18.3 8.8 18.3H10.5V15.9C10.5 15.9 10.4 13.1 13.3 13.1H18C18 13.1 20.6 13.1 20.6 10.5V6.6C20.6 6.6 21 4 15.8 4ZM13.2 5.7C13.7 5.7 14.1 6.1 14.1 6.6C14.1 7.1 13.7 7.5 13.2 7.5C12.7 7.5 12.3 7.1 12.3 6.6C12.3 6.1 12.7 5.7 13.2 5.7Z"
            fill="#3776AB"
          />
          <path
            d="M16.2 28C20.6 28 20.3 26.1 20.3 26.1V23.5H16V22.7H22.8C22.8 22.7 26 23.1 26 18.3C26 13.5 23.2 13.7 23.2 13.7H21.5V16.1C21.5 16.1 21.6 18.9 18.7 18.9H14C14 18.9 11.4 18.9 11.4 21.5V25.4C11.4 25.4 11 28 16.2 28ZM18.8 26.3C18.3 26.3 17.9 25.9 17.9 25.4C17.9 24.9 18.3 24.5 18.8 24.5C19.3 24.5 19.7 24.9 19.7 25.4C19.7 25.9 19.3 26.3 18.8 26.3Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true">
          <path
            d="M23.2 7.2C20.9 5.5 17.7 5.2 15.8 6.5C13.9 5.2 10.6 5.6 8.5 7.7C6.4 9.8 6.1 13.6 7.5 16.9C8.6 19.4 10.6 21.5 12.7 22.5V25.5C12.7 26.6 13.6 27.5 14.7 27.5C15.8 27.5 16.7 26.6 16.7 25.5V22.9C17.9 22.9 19.1 22.5 20.1 21.8C21.8 20.7 23.2 18.8 24.2 16.5C25.6 13.3 25.3 8.8 23.2 7.2Z"
            fill="#336791"
          />
          <circle cx="13.2" cy="12.5" r="1.4" fill="#FFFFFF" />
          <path d="M18.8 14.5C19.8 14.5 20.5 15.6 20.5 17.3C20.5 19 19.6 20.2 18.5 20.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true">
          <rect x="8" y="13" width="3.5" height="3" rx="0.5" fill="#2496ED" />
          <rect x="12.5" y="13" width="3.5" height="3" rx="0.5" fill="#2496ED" />
          <rect x="17" y="13" width="3.5" height="3" rx="0.5" fill="#2496ED" />
          <rect x="12.5" y="9" width="3.5" height="3" rx="0.5" fill="#2496ED" />
          <rect x="17" y="9" width="3.5" height="3" rx="0.5" fill="#2496ED" />
          <path
            d="M4.5 17.8H24.2C25.2 16.4 26.8 15.8 28.2 16.4C27.9 18.2 26.8 19.3 25.5 19.8C24.2 23.7 20.4 26 14.8 26C8.8 26 4.7 22.8 4.5 17.8Z"
            fill="#2496ED"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true">
          <path
            d="M27.3 14.8L17.2 4.7C16.5 4 15.4 4 14.8 4.7L12.6 6.9L15.3 9.6C16 9.4 16.8 9.5 17.3 10.1C17.9 10.7 18 11.5 17.8 12.2L20.4 14.8C21.1 14.6 21.9 14.7 22.5 15.3C23.3 16.1 23.3 17.4 22.5 18.2C21.7 19 20.4 19 19.6 18.2C19 17.6 18.9 16.7 19.2 16L16.8 13.6V20C17.4 20.3 17.9 21 17.9 21.8C17.9 22.9 17 23.8 15.9 23.8C14.8 23.8 13.9 22.9 13.9 21.8C13.9 21 14.4 20.3 15 20V13.5C14.4 13.2 13.9 12.5 13.9 11.7C13.9 11.3 14 11 14.2 10.7L11.5 8L4.7 14.8C4 15.5 4 16.6 4.7 17.2L14.8 27.3C15.5 28 16.6 28 17.2 27.3L27.3 17.2C28 16.5 28 15.4 27.3 14.8Z"
            fill="#F05032"
          />
        </svg>
      );
  }
}

export function ServicesAndStack() {
  return (
    <>
      {/* SECCIÓN 4: SERVICIOS (Bento Grid 2 + 3 con Tilt 3D) */}
      <section
        id="servicios"
        className="py-20 sm:py-28 border-t border-slate-200/70 dark:border-slate-800/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
                Servicios
              </p>
              <h2 className="mt-2 font-display font-bold tracking-tight text-3xl sm:text-4xl text-slate-900 dark:text-white">
                Tecnología hecha a la medida de lo que tu negocio necesita hoy
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Sin plantillas genéricas ni funciones que no vas a usar. Diseñamos
                y construimos cada proyecto con foco en resultados concretos.
              </p>
            </div>
          </Reveal>

          {/* Cuadrícula Bento asimétrica: 2 servicios amplios arriba + 3 abajo */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-6 gap-5">
            {SERVICES.map((service, idx) => {
              const spanClass = service.featured
                ? 'md:col-span-3'
                : 'md:col-span-2';
              return (
                <Reveal
                  key={service.id}
                  delayMs={idx * 60}
                  className={spanClass}
                >
                  <TiltCard className="h-full rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/55 backdrop-blur-md hover:border-cyan-500/45 dark:hover:border-cyan-400/45 transition-colors duration-200">
                    <div className="p-6 sm:p-7 flex flex-col h-full">
                      <div className="flex items-center justify-between gap-4">
                        <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70 flex items-center justify-center">
                          <ServiceIcon icon={service.icon} />
                        </div>
                        <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                          {service.number}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display font-semibold text-xl text-slate-900 dark:text-white leading-snug">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        {service.description}
                      </p>

                      <ul className="mt-6 pt-5 border-t border-slate-200/70 dark:border-slate-800/80 space-y-2 mt-auto">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                          >
                            <Check
                              className="w-4 h-4 shrink-0 mt-0.5 text-cyan-600 dark:text-cyan-400"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECCIÓN 5: STACK TECNOLÓGICO */}
      <section
        aria-labelledby="stack-heading"
        className="py-16 sm:py-24 bg-slate-100/70 dark:bg-[#0D1324]/70 border-y border-slate-200/70 dark:border-slate-800/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-xl">
                <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
                  Stack tecnológico
                </p>
                <h2
                  id="stack-heading"
                  className="mt-2 font-display font-bold tracking-tight text-2xl sm:text-3xl text-slate-900 dark:text-white"
                >
                  Herramientas modernas, rápidas y con respaldo a largo plazo
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
                Elegimos tecnologías probadas en producción para que tu software
                sea estable, seguro y sencillo de mantener conforme crece tu empresa.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {TECH_STACK.map((tech, idx) => (
              <Reveal key={tech.id} delayMs={idx * 45}>
                <div className="group h-full rounded-2xl p-5 bg-white/85 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 hover:border-cyan-500/45 dark:hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                    <TechLogo id={tech.id} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-base text-slate-900 dark:text-white truncate">
                      {tech.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {tech.role}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
