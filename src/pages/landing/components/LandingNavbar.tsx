import { useState, useEffect } from 'react';
import { Scale, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/components/ui/utils';

const navItems = [
  { label: 'Funcionalidades', id: 'funcionalidades' },
  { label: 'Modulos', id: 'modulos' },
  { label: 'Precos', id: 'precos' },
  { label: 'Contacto', id: 'contacto' },
];

const SIGNUP_URL = 'https://app.lexcod.pt/signup';
const LOGIN_URL = 'https://app.lexcod.pt/login';

interface LandingNavbarProps {
  onNavigate: (section: string) => void;
}

export default function LandingNavbar({ onNavigate }: LandingNavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100'
          : 'bg-transparent'
      )}
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 lg:px-8 h-16 lg:h-20">
        <a href="/" className="flex items-center gap-2">
          <Scale className="h-7 w-7 text-[#1e3a5f]" />
          <span className="text-xl font-bold text-[#0f2440]">Lexcod</span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="text-sm font-medium text-slate-600 hover:text-[#1e3a5f] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button variant="ghost" asChild>
            <a href={LOGIN_URL}>Entrar</a>
          </Button>
          <Button asChild className="bg-[#d4a843] hover:bg-[#c49a38] text-white">
            <a href={SIGNUP_URL}>Experimentar Gratis</a>
          </Button>
        </div>

        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <Scale className="h-5 w-5 text-[#1e3a5f]" />
                Lexcod
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-8 flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { onNavigate(item.id); setSheetOpen(false); }}
                  className="text-left text-base font-medium text-slate-700 hover:text-[#1e3a5f] py-2"
                >
                  {item.label}
                </button>
              ))}
              <div className="mt-4 flex flex-col gap-3">
                <Button variant="outline" asChild>
                  <a href={LOGIN_URL}>Entrar</a>
                </Button>
                <Button asChild className="bg-[#d4a843] hover:bg-[#c49a38] text-white">
                  <a href={SIGNUP_URL}>Experimentar Gratis</a>
                </Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
