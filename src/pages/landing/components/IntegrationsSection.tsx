import { useRef } from 'react';
import { Scale, PenTool, CreditCard, Landmark, Calendar, Mail, Globe, Zap } from 'lucide-react';
import { motion, useInView } from 'motion/react';

const integrations = [
  { name: 'Citius', icon: Scale, desc: 'Sistema judicial' },
  { name: 'Assinatura Digital', icon: PenTool, desc: 'eIDAS compliant' },
  { name: 'Stripe', icon: CreditCard, desc: 'Pagamentos online' },
  { name: 'EasyPay', icon: Landmark, desc: 'MB Way & Multibanco' },
  { name: 'Google Calendar', icon: Calendar, desc: 'Sincronizacao' },
  { name: 'Microsoft 365', icon: Globe, desc: 'Email & Calendar' },
  { name: 'Gmail / Outlook', icon: Mail, desc: 'Email integrado' },
  { name: 'Zapier', icon: Zap, desc: 'Automacoes' },
];

export default function IntegrationsSection() {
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
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2440]">Integracao com as ferramentas que ja utiliza</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Sincronize com as suas ferramentas favoritas e centralize tudo numa unica plataforma.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-6">
          {integrations.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex flex-col items-center gap-3 p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow bg-white"
            >
              <div className="h-12 w-12 rounded-xl bg-[#f8fafc] flex items-center justify-center">
                <item.icon className="h-6 w-6 text-[#1e3a5f]" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-[#0f2440]">{item.name}</p>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
