import { useRef, useState } from 'react';
import { Briefcase, Clock, Banknote, FileText, CheckCircle2 } from 'lucide-react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

const modules = [
  {
    id: 'processual',
    label: 'Gestao Processual',
    icon: Briefcase,
    headline: 'Controle total sobre todos os seus casos',
    description: 'Registe e acompanhe cada caso com ficha completa: partes, tribunal, tipo de acao, andamentos e documentos associados.',
    features: [
      'Ficha completa do caso com todas as partes',
      'Andamentos processuais com timeline',
      'Vinculacao automatica a prazos e tarefas',
      'Pesquisa avancada por tipo, tribunal ou estado',
    ],
  },
  {
    id: 'prazos',
    label: 'Prazos & Agenda',
    icon: Clock,
    headline: 'Nunca perca um prazo judicial',
    description: 'Calendario integrado com prazos judiciais e administrativos, alertas automaticos e sincronizacao.',
    features: [
      'Calendario judicial com feriados forenses',
      'Alertas por email e push notification',
      'Prazos automaticos por tipo de acao',
      'Vista diaria, semanal e mensal',
    ],
  },
  {
    id: 'financeiro',
    label: 'Financeiro',
    icon: Banknote,
    headline: 'Faturacao e controlo financeiro simplificados',
    description: 'Emita faturas, controle honorarios por caso, gere relatorios financeiros e integre com meios de pagamento.',
    features: [
      'Faturas por caso ou avenca',
      'Controlo de time-tracking por advogado',
      'Integracao com Stripe e EasyPay',
      'Relatorios de rentabilidade por caso',
    ],
  },
  {
    id: 'documentos',
    label: 'Documentos',
    icon: FileText,
    headline: 'Gestao documental centralizada',
    description: 'Upload, organize e pesquise documentos por caso. Templates, assinatura digital e versionamento.',
    features: [
      'Organizacao por caso e tipo documental',
      'Templates de pecas processuais',
      'Assinatura digital integrada',
      'Pesquisa full-text em documentos',
    ],
  },
];

export default function ModulesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeTab, setActiveTab] = useState('processual');

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-[#f8fafc]">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2440]">Modulos Principais</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Tudo o que precisa para gerir o seu escritorio, integrado numa unica plataforma.
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="flex justify-center mb-10">
            <TabsList className="bg-[#1e3a5f]/10 h-12 rounded-full p-1 gap-1">
              {modules.map((mod) => (
                <TabsTrigger
                  key={mod.id}
                  value={mod.id}
                  className="data-[state=active]:bg-[#1e3a5f] data-[state=active]:text-white rounded-full px-4 lg:px-6 text-sm gap-2"
                >
                  <mod.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{mod.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {modules.map((mod) => (
            <TabsContent key={mod.id} value={mod.id}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                >
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#0f2440]">{mod.headline}</h3>
                    <p className="mt-4 text-slate-600">{mod.description}</p>
                    <ul className="mt-6 space-y-3">
                      {mod.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-[#d4a843] mt-0.5 shrink-0" />
                          <span className="text-slate-700">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 min-h-[300px] flex items-center justify-center">
                    <div className="text-center text-slate-400">
                      <mod.icon className="h-16 w-16 mx-auto mb-4 text-[#1e3a5f]/20" />
                      <p className="text-sm">Preview do modulo {mod.label}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
