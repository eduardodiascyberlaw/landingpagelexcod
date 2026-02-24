import { useRef } from 'react';
import { Bot, User, CheckCircle2 } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const features = [
  'Pesquisa em bases de legislacao e jurisprudencia portuguesa',
  'Resumos automaticos de pecas processuais',
  'Sugestoes de estrategia com base em casos semelhantes',
];

export default function AISection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-[#1e3a5f]/10 text-[#1e3a5f] hover:bg-[#1e3a5f]/10">Powered by RAG</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2440] leading-tight">
              Assistente Juridico com IA
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Pesquisa juridica inteligente, resumos de jurisprudencia e assistencia na redacao de pecas processuais.
            </p>
            <ul className="mt-8 space-y-4">
              {features.map((feat) => (
                <li key={feat} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#d4a843] mt-0.5 shrink-0" />
                  <span className="text-slate-700">{feat}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="shadow-xl border-gray-100">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                    <User className="h-4 w-4 text-slate-500" />
                  </div>
                  <div className="bg-slate-50 rounded-lg px-4 py-3 text-sm text-slate-700">
                    Qual o prazo para contestacao em acao declarativa?
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-[#1e3a5f] flex items-center justify-center shrink-0">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-[#1e3a5f]/5 rounded-lg px-4 py-3 text-sm text-slate-700 space-y-2">
                    <p>
                      Nos termos do <strong>artigo 569.o do CPC</strong>, o prazo para contestacao e de <strong>30 dias</strong> a contar da citacao do reu.
                    </p>
                    <p className="text-slate-500 text-xs">
                      Este prazo pode ser prorrogado nos termos do artigo 569.o, n.o 4, quando a defesa se revele especialmente complexa.
                    </p>
                    <div className="flex gap-2 pt-1">
                      <Badge variant="outline" className="text-xs">CPC Art. 569.o</Badge>
                      <Badge variant="outline" className="text-xs">Acao Declarativa</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
