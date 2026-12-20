import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  NAV_LINKS,
  PRICING_PACKAGES,
  SITE_CONFIG,
  type PricingPackage,
} from '../data/siteData';
import { BrandLogoMark } from './Navbar';
import { Reveal } from './Reveal';

export interface ContactPrefill {
  projectType: string;
  budget: string;
  note?: string;
  nonce: number;
}

interface PricingFaqContactProps {
  prefill: ContactPrefill | null;
  onChoosePackage: (pkg: PricingPackage) => void;
}

interface FormValues {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const PROJECT_TYPES = [
  'Página web / Landing page',
  'Aplicación móvil',
  'Sistema a la medida',
  'API / Backend',
  'Automatización o IA',
  'Otro proyecto',
];

const BUDGET_RANGES = [
  'Menos de $10,000 MXN',
  '$10,000 – $25,000 MXN',
  '$25,000 – $50,000 MXN',
  'Más de $50,000 MXN',
  'Aún por definir',
];

function GithubIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function PricingFaqContact({
  prefill,
  onChoosePackage,
}: PricingFaqContactProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    projectType: PROJECT_TYPES[0],
    budget: BUDGET_RANGES[1],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  // Sincroniza selección desde tarjetas de paquetes o modal de proyectos
  useEffect(() => {
    if (!prefill) return;
    setValues((prev) => ({
      ...prev,
      projectType: prefill.projectType,
      budget: prefill.budget,
      message: prefill.note ? prefill.note : prev.message,
    }));
    setStatus('idle');
  }, [prefill]);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (data.name.trim().length < 2) {
      next.name = 'Por favor escribe tu nombre o el de tu negocio.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(data.email.trim())) {
      next.email = 'Ingresa un correo electrónico válido (ej. nombre@empresa.mx).';
    }
    if (data.message.trim().length < 12) {
      next.message =
        'Cuéntanos brevemente qué necesitas construir (mínimo 12 caracteres).';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setServerError('');

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus('submitting');

    try {
      /*
       * TODO: CONEXIÓN REAL DE FORMULARIO (Formspree o EmailJS)
       * -----------------------------------------------------------------------
       * Opción A (Formspree - recomendada):
       *   1. Crea un formulario gratis en https://formspree.io
       *   2. Pega tu URL en SITE_CONFIG.formspreeEndpoint dentro de src/data/siteData.ts
       *      Ejemplo: "https://formspree.io/f/xabcdefg"
       *
       * Opción B (EmailJS):
       *   Reemplaza el bloque inferior por emailjs.send('TU_SERVICE_ID', 'TU_TEMPLATE_ID', values, 'TU_PUBLIC_KEY')
       */
      if (SITE_CONFIG.formspreeEndpoint) {
        const res = await fetch(SITE_CONFIG.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        });
        if (!res.ok) {
          throw new Error('No fue posible enviar tu solicitud. Intenta de nuevo.');
        }
      } else {
        // Simulación local mientras no se configure el endpoint en SITE_CONFIG
        await new Promise((resolve) => setTimeout(resolve, 650));
      }

      setStatus('success');
      setValues({
        name: '',
        email: '',
        projectType: PROJECT_TYPES[0],
        budget: BUDGET_RANGES[1],
        message: '',
      });
    } catch (err) {
      setStatus('error');
      setServerError(
        err instanceof Error
          ? err.message
          : 'Ocurrió un problema al enviar. También puedes escribirnos por WhatsApp.'
      );
    }
  };

  return (
    <>
      {/* SECCIÓN 10: PAQUETES DE SERVICIO */}
      <section id="paquetes" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mx-auto text-center">
              <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
                Paquetes de servicio
              </p>
              <h2 className="mt-2 font-display font-bold tracking-tight text-3xl sm:text-4xl text-slate-900 dark:text-white">
                Inversión clara en pesos mexicanos
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Cada negocio tiene una etapa distinta. Usa estos paquetes como
                referencia y ajustamos el alcance exacto a lo que necesitas.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_PACKAGES.map((pkg, idx) => (
              <Reveal key={pkg.id} delayMs={idx * 70} className="h-full">
                <div
                  className={`relative h-full rounded-2xl p-6 sm:p-8 flex flex-col transition-all duration-200 ${
                    pkg.recommended
                      ? 'bg-white dark:bg-[#11192E] border-2 border-cyan-500/70 dark:border-cyan-400/70 shadow-xl shadow-cyan-500/10'
                      : 'bg-white/80 dark:bg-slate-900/55 border border-slate-200/90 dark:border-slate-800/90'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                      {pkg.name}
                    </h3>
                    {pkg.badge && (
                      <span className="text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {pkg.subtitle}
                  </p>

                  {/* PERSONALIZAR PRECIO en src/data/siteData.ts */}
                  <div className="mt-6 pb-6 border-b border-slate-200 dark:border-slate-800">
                    <span className="text-xs text-slate-500 dark:text-slate-400 block">
                      Desde
                    </span>
                    <span className="mt-0.5 block font-mono font-bold text-3xl tracking-tight tabular-nums text-slate-900 dark:text-white">
                      {pkg.priceMxn}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3 flex-1">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <Check
                          className="w-4 h-4 shrink-0 mt-0.5 text-cyan-600 dark:text-cyan-400"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onChoosePackage(pkg)}
                    className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                      pkg.recommended
                        ? 'text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-violet-400 hover:brightness-110 shadow-[0_8px_24px_-8px_rgba(34,211,238,0.5)]'
                        : 'text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN 11: PREGUNTAS FRECUENTES (Acordeón animado) */}
      <section
        id="preguntas"
        className="py-20 sm:py-24 bg-slate-100/70 dark:bg-[#0D1324]/70 border-y border-slate-200/70 dark:border-slate-800/70"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
                Preguntas frecuentes
              </p>
              <h2 className="mt-2 font-display font-bold tracking-tight text-3xl sm:text-4xl text-slate-900 dark:text-white">
                Resolvemos tus dudas antes de empezar
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={item.question} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-500 rounded-lg"
                  >
                    <span className="font-display font-semibold text-base sm:text-lg text-slate-900 dark:text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-cyan-600 dark:text-cyan-400' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100 pb-5'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed pr-6">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECCIÓN 12: CONTACTO */}
      <section id="contacto" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Columna izquierda: información directa */}
            <div className="lg:col-span-5 space-y-8">
              <Reveal>
                <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
                  Contacto
                </p>
                <h2 className="mt-2 font-display font-bold tracking-tight text-3xl sm:text-4xl text-slate-900 dark:text-white">
                  Cuéntanos tu idea y recibe una cotización sin compromiso
                </h2>
                <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Analizamos tu proyecto, te proponemos la mejor ruta técnica y
                  te respondemos en menos de 24 horas hábiles.
                </p>
              </Reveal>

              <Reveal delayMs={80}>
                <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 p-4 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/90 hover:border-cyan-500/45 transition-colors"
                  >
                    <MessageCircle
                      className="w-5 h-5 shrink-0 mt-0.5 text-cyan-600 dark:text-cyan-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        WhatsApp directo
                      </p>
                      {/* TODO: Actualizar número en src/data/siteData.ts */}
                      <p className="text-sm font-mono text-slate-600 dark:text-slate-400">
                        {SITE_CONFIG.whatsappDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 p-4 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/90 hover:border-cyan-500/45 transition-colors"
                  >
                    <GithubIcon className="w-5 h-5 shrink-0 mt-0.5 text-cyan-600 dark:text-cyan-400" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        Organización en GitHub
                      </p>
                      <p className="text-sm font-mono text-slate-600 dark:text-slate-400">
                        {SITE_CONFIG.githubLabel}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-start gap-3.5 p-4 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/90 hover:border-cyan-500/45 transition-colors"
                  >
                    <Mail
                      className="w-5 h-5 shrink-0 mt-0.5 text-cyan-600 dark:text-cyan-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        Correo electrónico
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {SITE_CONFIG.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 px-4 py-2 text-sm text-slate-500 dark:text-slate-400">
                    <MapPin
                      className="w-5 h-5 shrink-0 mt-0.5 text-slate-400 dark:text-slate-500"
                      aria-hidden="true"
                    />
                    <span>{SITE_CONFIG.location}</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Columna derecha: formulario validado */}
            <div className="lg:col-span-7">
              <Reveal delayMs={60}>
                <div className="p-6 sm:p-8 rounded-2xl bg-white/90 dark:bg-slate-900/65 border border-slate-200/90 dark:border-slate-800/90 backdrop-blur-md">
                  {status === 'success' ? (
                    <div
                      role="status"
                      className="py-10 text-center space-y-4"
                    >
                      <div className="w-12 h-12 mx-auto rounded-full bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
                        ¡Recibimos tu mensaje!
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                        Gracias por escribir a Empresa de Desarrollo. Nuestro
                        equipo revisará los detalles de tu proyecto y te
                        contactará en menos de 24 horas hábiles.
                      </p>
                      <button
                        type="button"
                        onClick={() => setStatus('idle')}
                        className="mt-2 inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        Enviar otra consulta
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                          >
                            Nombre o empresa *
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Ej. Café del Centro"
                            value={values.name}
                            onChange={(e) => {
                              setValues((v) => ({ ...v, name: e.target.value }));
                              if (errors.name) {
                                setErrors((er) => ({ ...er, name: undefined }));
                              }
                            }}
                            aria-invalid={Boolean(errors.name)}
                            className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-[#0A0F1C] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500/40 ${
                              errors.name
                                ? 'border-rose-500 dark:border-rose-400'
                                : 'border-slate-300 dark:border-slate-700/80 focus:border-cyan-500'
                            }`}
                          />
                          {errors.name && (
                            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.name}</span>
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                          >
                            Correo electrónico *
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="correo@tunegocio.mx"
                            value={values.email}
                            onChange={(e) => {
                              setValues((v) => ({ ...v, email: e.target.value }));
                              if (errors.email) {
                                setErrors((er) => ({ ...er, email: undefined }));
                              }
                            }}
                            aria-invalid={Boolean(errors.email)}
                            className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-[#0A0F1C] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500/40 ${
                              errors.email
                                ? 'border-rose-500 dark:border-rose-400'
                                : 'border-slate-300 dark:border-slate-700/80 focus:border-cyan-500'
                            }`}
                          />
                          {errors.email && (
                            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.email}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="contact-project"
                            className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                          >
                            Tipo de proyecto
                          </label>
                          <select
                            id="contact-project"
                            name="projectType"
                            value={values.projectType}
                            onChange={(e) =>
                              setValues((v) => ({
                                ...v,
                                projectType: e.target.value,
                              }))
                            }
                            className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-[#0A0F1C] text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700/80 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                          >
                            {PROJECT_TYPES.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="contact-budget"
                            className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                          >
                            Presupuesto aproximado
                          </label>
                          <select
                            id="contact-budget"
                            name="budget"
                            value={values.budget}
                            onChange={(e) =>
                              setValues((v) => ({
                                ...v,
                                budget: e.target.value,
                              }))
                            }
                            className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-[#0A0F1C] text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700/80 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                          >
                            {BUDGET_RANGES.map((range) => (
                              <option key={range} value={range}>
                                {range}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                        >
                          Cuéntanos sobre tu proyecto *
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          placeholder="¿Qué problema quieres resolver, para cuándo lo necesitas o qué funciones imaginas?"
                          value={values.message}
                          onChange={(e) => {
                            setValues((v) => ({ ...v, message: e.target.value }));
                            if (errors.message) {
                              setErrors((er) => ({ ...er, message: undefined }));
                            }
                          }}
                          aria-invalid={Boolean(errors.message)}
                          className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-[#0A0F1C] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border transition-colors resize-y focus:outline-none focus:ring-2 focus:ring-cyan-500/40 ${
                            errors.message
                              ? 'border-rose-500 dark:border-rose-400'
                              : 'border-slate-300 dark:border-slate-700/80 focus:border-cyan-500'
                          }`}
                        />
                        {errors.message && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.message}</span>
                          </p>
                        )}
                      </div>

                      {status === 'error' && serverError && (
                        <div
                          role="alert"
                          className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-2 text-sm text-rose-700 dark:text-rose-300"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{serverError}</span>
                        </div>
                      )}

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Tus datos se usan únicamente para responder a tu
                          cotización.
                        </p>

                        <button
                          type="submit"
                          disabled={status === 'submitting'}
                          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-violet-400 hover:brightness-110 active:scale-[0.98] disabled:opacity-60 rounded-xl transition-all duration-200 whitespace-nowrap shadow-[0_10px_28px_-10px_rgba(34,211,238,0.5)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                        >
                          <Send className="w-4 h-4" aria-hidden="true" />
                          <span>
                            {status === 'submitting'
                              ? 'Enviando solicitud...'
                              : 'Solicitar cotización gratis'}
                          </span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 13: FOOTER */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white/60 dark:bg-[#080C17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-200 dark:border-slate-800/80">
            <div className="space-y-2.5 max-w-sm">
              <a
                href="#inicio"
                className="inline-flex items-center gap-2.5 font-display font-bold text-lg text-slate-900 dark:text-white"
              >
                <BrandLogoMark className="w-7 h-7" />
                <span>{SITE_CONFIG.brandName}</span>
              </a>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Estudio mexicano de desarrollo de software a la medida. Páginas
                web, aplicaciones móviles y sistemas hechos para crecer contigo.
              </p>
            </div>

            <nav
              aria-label="Enlaces rápidos"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Empresa de Desarrollo"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Empresa de Desarrollo"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Enviar correo a Empresa de Desarrollo"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <p>{SITE_CONFIG.copyright}</p>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
              {SITE_CONFIG.githubLabel}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
