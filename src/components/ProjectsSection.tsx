import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/siteData';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';

const CATEGORIES: ProjectCategory[] = ['Todos', 'Web', 'Móvil', 'IA', 'Sistemas'];

interface ProjectsSectionProps {
  onSelectProjectInquiry: (projectTitle: string, primaryCategory: string) => void;
}

function ProjectImage({
  src,
  alt,
  title,
}: {
  src: string;
  alt: string;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0E172B] to-slate-900 p-6 text-center">
        <Layers className="w-8 h-8 text-cyan-400 mb-2" aria-hidden="true" />
        <span className="font-display font-semibold text-sm text-slate-200">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
    />
  );
}

export function ProjectsSection({
  onSelectProjectInquiry,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Todos');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  // Bloqueo de scroll y cierre con Escape al abrir el modal
  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="proyectos" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
                Proyectos destacados
              </p>
              <h2 className="mt-2 font-display font-bold tracking-tight text-3xl sm:text-4xl text-slate-900 dark:text-white">
                Soluciones reales construidas desde cero
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Cada proyecto responde a un reto distinto: desde apps deportivas
                y control comercial hasta pipelines de inteligencia artificial.
              </p>
            </div>

            {/* Filtro interactivo por categoría */}
            <div
              role="tablist"
              aria-label="Filtrar proyectos por categoría"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900/90 border border-slate-300/70 dark:border-slate-800 self-start lg:self-auto"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                      isActive
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-cyan-300 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Cuadrícula de proyectos */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 70}>
              <TiltCard
                maxTilt={3.5}
                className="group h-full rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/85 dark:bg-slate-900/60 backdrop-blur-md hover:border-cyan-500/45 dark:hover:border-cyan-400/45 transition-colors duration-200"
              >
                <article className="flex flex-col h-full">
                  {/* Mockup visual (PERSONALIZAR IMAGEN en src/data/siteData.ts) */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-cyan-400"
                    aria-label={`Ver detalles del proyecto ${project.title}`}
                  >
                    <ProjectImage
                      src={project.image}
                      alt={project.imageAlt}
                      title={project.title}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0F1C]/75 via-[#0A0F1C]/10 to-transparent"
                    />
                    <span className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-200">
                      <span>{project.categories.join(' · ')}</span>
                      <span className="tabular-nums">{project.year}</span>
                    </span>
                  </button>

                  {/* Contenido */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display font-semibold text-xl sm:text-2xl text-slate-900 dark:text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {project.shortDescription}
                    </p>

                    {/* Tecnologías como texto tipográfico limpio (sin chips saturados) */}
                    <p className="mt-4 text-xs font-mono text-slate-500 dark:text-slate-400">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800/80 mt-auto flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-500 rounded"
                      >
                        <span>Ver más</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <span className="text-xs text-slate-400 dark:text-slate-500">
                        Caso de estudio
                      </span>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Modal de detalle del proyecto */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700/80 shadow-2xl">
            {/* Botón cerrar */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Cerrar ventana de proyecto"
              className="absolute top-3.5 right-3.5 z-20 w-10 h-10 inline-flex items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-slate-900 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-slate-900">
              <ProjectImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                title={selectedProject.title}
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-mono text-cyan-700 dark:text-cyan-400">
                  {selectedProject.categories.join(' · ')} · {selectedProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedProject.fullDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800">
                  <h4 className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                    El reto
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800">
                  <h4 className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                    Nuestra solución
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                  Lo más destacado
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5 text-cyan-600 dark:text-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Stack: {selectedProject.technologies.join(' · ')}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.title;
                    const primaryCat = selectedProject.categories[0] ?? 'Web';
                    setSelectedProject(null);
                    onSelectProjectInquiry(title, primaryCat);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-violet-400 hover:brightness-110 rounded-xl transition-all whitespace-nowrap cursor-pointer"
                >
                  <span>Cotizar un proyecto similar</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
