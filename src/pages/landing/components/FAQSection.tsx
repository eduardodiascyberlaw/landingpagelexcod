import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';

const faqs = [
  {
    q: 'O que e o Lexcod?',
    a: 'O Lexcod e um CRM juridico SaaS pensado de raiz para escritorios de advocacia portugueses. Combina gestao processual, prazos, faturacao, documentos e um assistente de IA numa unica plataforma.',
  },
  {
    q: 'Preciso de instalar algum software?',
    a: 'Nao. O Lexcod funciona inteiramente no browser. Basta criar conta e comecar a utilizar. Tambem estamos a desenvolver apps nativas para iOS e Android.',
  },
  {
    q: 'Os meus dados estao seguros?',
    a: 'Sim. Todos os dados sao alojados na Uniao Europeia, com encriptacao em transito e em repouso, backups diarios e total conformidade com o RGPD.',
  },
  {
    q: 'Qual e o preco?',
    a: 'O plano base custa 49,90 EUR/mes e inclui 2 utilizadores ativos. Pode adicionar utilizadores adicionais por seat. Nao ha fidelizacao — cancele quando quiser.',
  },
  {
    q: 'Posso migrar dados do meu sistema atual?',
    a: 'Sim. Oferecemos assistencia na migracao de dados a partir de Excel, outros CRMs ou sistemas de gestao. Contacte a nossa equipa para apoio personalizado.',
  },
  {
    q: 'O assistente IA tem acesso a legislacao portuguesa?',
    a: 'Sim. O assistente utiliza tecnologia RAG (Retrieval-Augmented Generation) com acesso a bases de legislacao, jurisprudencia e doutrina portuguesa atualizadas.',
  },
  {
    q: 'Existe um periodo de teste gratuito?',
    a: 'Sim. Oferecemos 14 dias de teste gratuito com acesso a todas as funcionalidades. Nao e necessario cartao de credito para comecar.',
  },
];

export default function FAQSection() {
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
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2440]">Perguntas Frequentes</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border rounded-xl px-6 bg-[#f8fafc]">
                <AccordionTrigger className="hover:no-underline py-5 text-left text-[#0f2440] font-medium">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-slate-600">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
