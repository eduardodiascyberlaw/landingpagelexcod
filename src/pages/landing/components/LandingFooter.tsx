import { Scale } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const columns = [
  {
    title: 'Produto',
    links: ['Gestao Processual', 'Prazos & Agenda', 'Financeiro', 'Documentos', 'Assistente IA', 'Integracoes'],
  },
  {
    title: 'Empresa',
    links: ['Sobre nos', 'Blog', 'Carreiras', 'Contacto'],
  },
  {
    title: 'Legal',
    links: ['Termos de Servico', 'Politica de Privacidade', 'RGPD', 'Seguranca'],
  },
  {
    title: 'Suporte',
    links: ['Centro de Ajuda', 'API', 'Estado do Servico', 'Comunidade'],
  },
];

export default function LandingFooter() {
  return (
    <footer className="bg-[#0f2440] text-gray-300">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-white mb-4">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8 bg-gray-700" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-[#d4a843]" />
            <span className="text-sm text-gray-400">&copy; 2026 Lexcod. Todos os direitos reservados.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">LinkedIn</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Twitter</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
