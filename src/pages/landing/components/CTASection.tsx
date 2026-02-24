import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const SIGNUP_URL = 'https://app.lexcod.pt/signup';

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-[#1e3a5f]">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Pronto para transformar o seu escritorio?
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Comece gratuitamente. Sem cartao de credito. Configuracao em 5 minutos.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="O seu email profissional"
              className="h-12 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
            />
            <Button asChild className="h-12 px-6 bg-[#d4a843] hover:bg-[#c49a38] text-white whitespace-nowrap w-full sm:w-auto">
              <a href={SIGNUP_URL}>Experimentar Gratis</a>
            </Button>
          </div>
          <p className="mt-4 text-sm text-gray-400">
            Ou <a href="#contacto" className="underline hover:text-white">agende uma demonstracao</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
