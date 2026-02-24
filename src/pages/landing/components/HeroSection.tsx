import { useRef } from 'react';
import { Sparkles, Play } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const SIGNUP_URL = 'https://app.lexcod.pt/signup';

const logos = [
  'Silva & Associados',
  'Costa Advogados',
  'Ferreira Legal',
  'Martins & Partners',
  'Cunha Juridico',
  'Almeida Law',
];

export default function HeroSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative overflow-hidden pt-28 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-b from-[#f8fafc] to-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="outline" className="mb-6 text-[#1e3a5f] border-[#1e3a5f]/20 bg-[#1e3a5f]/5 px-4 py-1.5">
            <Sparkles className="h-3.5 w-3.5 mr-1.5" />
            Novo: Assistente Juridico com IA
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0f2440] leading-tight max-w-4xl mx-auto"
        >
          O CRM que transforma a gestao do seu escritorio de advocacia
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto"
        >
          Gestao processual, prazos, faturas, documentos e assistente IA — tudo numa plataforma pensada para advogados portugueses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
        >
          <Input type="email" placeholder="O seu email profissional" className="h-12 bg-white border-gray-200" />
          <Button asChild className="h-12 px-6 bg-[#d4a843] hover:bg-[#c49a38] text-white whitespace-nowrap w-full sm:w-auto">
            <a href={SIGNUP_URL}>Experimentar Gratis</a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="mt-4"
        >
          <Button variant="ghost" className="text-slate-500 hover:text-[#1e3a5f] gap-2">
            <Play className="h-4 w-4" />
            Ver Demonstracao
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 border-t border-gray-100 pt-8"
        >
          <p className="text-sm text-slate-400 mb-6">Escritorios que confiam no Lexcod</p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
            {logos.map((name) => (
              <span key={name} className="text-sm font-medium text-slate-300 hover:text-slate-400 transition-colors">
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
