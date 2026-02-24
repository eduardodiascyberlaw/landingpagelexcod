import { useRef } from 'react';
import { Quote } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

const testimonials = [
  {
    quote: 'O Lexcod revolucionou a forma como gerimos os nossos processos. Os prazos automaticos poupam-nos horas por semana.',
    name: 'Dra. Ana Martins',
    role: 'Socia-Gerente',
    firm: 'Martins & Associados, Advogados',
    initials: 'AM',
  },
  {
    quote: 'A integracao financeira e incrivel. Finalmente temos controlo real sobre a rentabilidade de cada caso.',
    name: 'Dr. Pedro Costa',
    role: 'Advogado Senior',
    firm: 'Costa Legal, Lda.',
    initials: 'PC',
  },
  {
    quote: 'O portal do cliente mudou completamente a relacao com os nossos clientes. Menos chamadas, mais transparencia.',
    name: 'Dra. Sofia Ferreira',
    role: 'Diretora Operacional',
    firm: 'Ferreira & Cunha Advogados',
    initials: 'SF',
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-[#f8fafc]">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2440]">O que dizem os nossos clientes</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <Card className="h-full border-0 shadow-sm">
                <CardContent className="p-6 flex flex-col h-full">
                  <Quote className="h-8 w-8 text-[#d4a843]/40 mb-4" />
                  <p className="text-slate-700 italic flex-1">&ldquo;{t.quote}&rdquo;</p>
                  <Separator className="my-4" />
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-[#1e3a5f] text-white text-sm">{t.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold text-[#0f2440]">{t.name}</p>
                      <p className="text-xs text-slate-500">{t.role} — {t.firm}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
