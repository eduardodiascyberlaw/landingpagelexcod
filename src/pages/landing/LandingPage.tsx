import { useRef } from 'react';
import LandingNavbar from './components/LandingNavbar';
import HeroSection from './components/HeroSection';
import AISection from './components/AISection';
import ModulesSection from './components/ModulesSection';
import ValueSection from './components/ValueSection';
import WhyLexcodSection from './components/WhyLexcodSection';
import MetricsSection from './components/MetricsSection';
import PersonasSection from './components/PersonasSection';
import TestimonialsSection from './components/TestimonialsSection';
import IntegrationsSection from './components/IntegrationsSection';
import CTASection from './components/CTASection';
import FAQSection from './components/FAQSection';
import LandingFooter from './components/LandingFooter';

export default function LandingPage() {
  const funcionalidadesRef = useRef<HTMLDivElement>(null);
  const modulosRef = useRef<HTMLDivElement>(null);
  const precosRef = useRef<HTMLDivElement>(null);
  const contactoRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (section: string) => {
    const refs: Record<string, React.RefObject<HTMLDivElement | null>> = {
      funcionalidades: funcionalidadesRef,
      modulos: modulosRef,
      precos: precosRef,
      contacto: contactoRef,
    };
    refs[section]?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <LandingNavbar onNavigate={handleNavigate} />
      <HeroSection />
      <div ref={funcionalidadesRef}><AISection /></div>
      <div ref={modulosRef}><ModulesSection /></div>
      <ValueSection />
      <WhyLexcodSection />
      <MetricsSection />
      <PersonasSection />
      <TestimonialsSection />
      <IntegrationsSection />
      <div ref={precosRef}><CTASection /></div>
      <FAQSection />
      <div ref={contactoRef}><LandingFooter /></div>
    </div>
  );
}
