import { useRef } from 'react';
import { Scale, CreditCard, Smartphone, Shield } from 'lucide-react';
import { motion, useInView } from 'motion/react';

const blocks = [
  {
    icon: Scale,
    title: 'Direito Portugues nativo',
    description: 'Construido de raiz para o sistema juridico portugues. Tribunais, tipos de acao, prazos do CPC e calendario forense.',
  },
  {
    icon: CreditCard,
    title: 'Preco justo e transparente',
    description: 'Sem surpresas. Plano base com tudo incluido a partir de 49,90 EUR/mes. Pague apenas pelos utilizadores ativos.',
  },
  {
    icon: Smartphone,
    title: 'App movel',
    description: 'Aceda aos seus casos, prazos e notificacoes em qualquer lugar. App nativa para iOS e Android (em breve).',
  },
  {
    icon: Shield,
    title: 'Seguranca e RGPD',
    description: 'Dados alojados na UE, encriptacao end-to-end, backups diarios e total conformidade com o RGPD.',
  },
];

export default function WhyLexcodSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-[#0f2440]">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Porque escolher o Lexcod?</h2>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            A unica plataforma pensada de raiz para escritorios de advocacia portugueses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {blocks.map((block, i) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="flex gap-5"
            >
              <div className="h-12 w-12 rounded-xl bg-[#d4a843]/20 flex items-center justify-center shrink-0">
                <block.icon className="h-6 w-6 text-[#d4a843]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">{block.title}</h3>
                <p className="text-gray-400">{block.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
