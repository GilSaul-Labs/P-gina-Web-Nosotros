import React, { useEffect, useState, useCallback } from 'react';
import { NAV_LINKS, type PricingPackage } from './data/siteData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesAndStack } from './components/ServicesAndStack';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutAndProcess } from './components/AboutAndProcess';
import {
  PricingFaqContact,
  type ContactPrefill,
} from './components/PricingFaqContact';
import {
  FloatingControls,
  SplashScreen,
} from './components/SplashAndFloating';

export default function App() {
  // Modo oscuro por defecto con persistencia en localStorage
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      const saved = window.localStorage.getItem('ed-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(
    null
  );

  // Sincroniza la clase .dark en <html> y localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('ed-theme', theme);
    } catch {
      // Ignorar si almacenamiento está bloqueado
    }
  }, [theme]);

  // Barra de progreso de scroll y detección de sección activa
  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      setScrollProgress(progress);

      const offset = window.scrollY + 140;
      let current: string = NAV_LINKS[0].id;
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= offset) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const scrollToContact = useCallback(() => {
    const target = document.getElementById('contacto');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleChoosePackage = useCallback(
    (pkg: PricingPackage) => {
      setContactPrefill({
        projectType: pkg.defaultProjectType,
        budget: pkg.defaultBudget,
        note: `Hola, me interesa cotizar el paquete ${pkg.name} (${pkg.priceMxn}). `,
        nonce: Date.now(),
      });
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleProjectInquiry = useCallback(
    (projectTitle: string, primaryCategory: string) => {
      const categoryMap: Record<string, string> = {
        Web: 'Página web / Landing page',
        Móvil: 'Aplicación móvil',
        IA: 'Automatización o IA',
        Sistemas: 'Sistema a la medida',
      };
      setContactPrefill({
        projectType: categoryMap[primaryCategory] ?? 'Sistema a la medida',
        budget: 'Aún por definir',
        note: `Hola, vi el proyecto "${projectTitle}" y me gustaría cotizar una solución similar para mi negocio. `,
        nonce: Date.now(),
      });
      scrollToContact();
    },
    [scrollToContact]
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0A0F1C] dark:text-slate-100 transition-colors duration-200">
      {/* Enlace de salto para navegación por teclado */}
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-400 focus:text-slate-950 focus:font-semibold"
      >
        Ir al contenido principal
      </a>

      <SplashScreen />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
      />

      <main id="contenido-principal">
        <HeroSection theme={theme} />
        <ServicesAndStack />
        <ProjectsSection onSelectProjectInquiry={handleProjectInquiry} />
        <AboutAndProcess />
        <PricingFaqContact
          prefill={contactPrefill}
          onChoosePackage={handleChoosePackage}
        />
      </main>

      <FloatingControls />
    </div>
  );
}
