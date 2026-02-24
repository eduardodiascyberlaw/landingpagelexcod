import { useRef } from 'react';
import { Users, PenTool, BarChart3, Timer } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';

const values = [
  {
    icon: Users,
    title: 'Portal do Cliente',
    description: 'Ofereca aos seus clientes acesso ao estado dos processos, documentos e faturas.',
  },
  {
    icon: PenTool,
    title: 'Assinatura Digital',
    description: 'Assine documentos e contratos digitalmente, com validade juridica.',
  },
  {
    icon: BarChart3,
    title: 'Relatorios Inteligentes',
    description: 'Dashboards e metricas em tempo real sobre produtividade, financas e casos.',
  },
  {
    icon: Timer,
    title: 'Prazos Automaticos',
    description: 'Calculo automatico de prazos com base no tipo de acao e calendario forense.',
  },
];

export default function ValueSection() {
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
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2440]">Devolva o foco ao Direito</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Automatize a gestao administrativa e concentre-se no que realmente importa: os seus clientes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="h-full border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-xl bg-[#1e3a5f]/10 flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-[#1e3a5f]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0f2440] mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
