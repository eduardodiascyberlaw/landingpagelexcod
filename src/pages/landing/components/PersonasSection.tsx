import { useRef } from 'react';
import { Crown, Briefcase, ClipboardList, UserCircle } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';

const personas = [
  {
    id: 'socio',
    icon: Crown,
    title: 'Socio-Gerente',
    description: 'Visao global do escritorio: rentabilidade por caso, produtividade da equipa, relatorios financeiros e controlo de acessos.',
  },
  {
    id: 'advogado',
    icon: Briefcase,
    title: 'Advogado',
    description: 'Gestao do dia-a-dia: casos atribuidos, prazos proximos, tarefas pendentes, documentos e acesso ao assistente IA.',
  },
  {
    id: 'assistente',
    icon: ClipboardList,
    title: 'Assistente Juridico',
    description: 'Apoio operacional: agendamento, upload de documentos, gestao de andamentos e comunicacao com clientes.',
  },
  {
    id: 'cliente',
    icon: UserCircle,
    title: 'Cliente',
    description: 'Transparencia total: portal dedicado para acompanhar o estado dos processos, descarregar documentos e ver faturas.',
  },
];

export default function PersonasSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2440]">Pensado para cada papel</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Cada utilizador tem acesso a ferramentas adaptadas ao seu papel no escritorio.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {personas.map((p) => (
              <AccordionItem key={p.id} value={p.id} className="border rounded-xl px-6 bg-[#f8fafc]">
                <AccordionTrigger className="hover:no-underline py-5">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-[#1e3a5f]/10 flex items-center justify-center shrink-0">
                      <p.icon className="h-5 w-5 text-[#1e3a5f]" />
                    </div>
                    <span className="text-base font-semibold text-[#0f2440]">{p.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-slate-600 pl-14">
                  {p.description}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
