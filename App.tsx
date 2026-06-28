/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import { 
  Layout, 
  Laptop, 
  ShoppingBag, 
  Code, 
  Smartphone, 
  TrendingUp, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  PhoneCall, 
  MessageSquare, 
  ArrowRight, 
  Menu, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Zap, 
  Sparkles, 
  Send,
  Eye,
  Settings,
  Flame,
  MousePointerClick,
  Star,
  ChevronDown,
  Users,
  Award,
  Rocket,
  FileSearch,
  Palette,
  Monitor,
  HeartHandshake
} from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import GradientText from './components/GlitchText';
import CustomCursor from './components/CustomCursor';
import ServiceCard from './components/ServiceCard';
import { WebsiteService } from './types';

// Website Service Custom Solutions Data
const SERVICES: WebsiteService[] = [
  {
    id: '1',
    name: 'Landing Pages',
    category: 'Alta Conversão',
    badge: 'Mais Vendido ⚡',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop',
    description: 'Páginas únicas cirurgicamente desenhadas para converter cliques em leads e vendas de alto valor. Ideais para campanhas de tráfego pago no Meta Ads e Google Ads.',
    features: [
      'Copywriting persuasivo (foco em vendas)',
      'Design ultra-responsivo e mobile-first',
      'Carregamento otimizado abaixo de 1 segundo',
      'Integração direta de WhatsApp e formulários',
      'Pixel do Meta e Google Tags configurados de fábrica'
    ],
    deliveryTime: '5 a 7 dias úteis'
  },
  {
    id: '2',
    name: 'Sites Institucionais',
    category: 'Presença Digital',
    badge: 'Autoridade & Credibilidade',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop',
    description: 'Plataformas completas de páginas corporativas que fortalecem a imagem da sua marca no mercado digital. Excelente para posicionar serviços e história de forma sofisticada.',
    features: [
      'Até 5 páginas personalizadas exclusivas',
      'Otimização avançada de SEO para ranquear no Google',
      'Seção rica para portfólio de serviços ou cases',
      'Integração para Blog corporativo opcional',
      'Painel autogerenciável para atualizar seus conteúdos'
    ],
    deliveryTime: '10 a 15 dias úteis'
  },
  {
    id: '3',
    name: 'Lojas Virtuais',
    category: 'E-commerce',
    badge: 'Máxima Performance',
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1000&auto=format&fit=crop',
    description: 'Plataforma de e-commerce sem taxas sobre suas vendas. Layout intuitivo pensado para otimizar a experiência de compra em todos os dispositivos.',
    features: [
      'Gestão ilimitada de produtos e categorias',
      'Checkout rápido e seguro de página única (One-Page)',
      'Integração com Mercado Pago, Stripe, Pix e boleto',
      'Cálculo de frete em tempo real (Correios/Melhor Envio)',
      'Painel de acompanhamento de vendas e controle de estoque'
    ],
    deliveryTime: '15 a 25 dias úteis'
  },
  {
    id: '4',
    name: 'Sistemas Web',
    category: 'Soluções Customizadas',
    badge: 'SaaS & Plataformas',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop',
    description: 'Plataformas web customizadas de alta complexidade para automatizar os fluxos operacionais da sua empresa ou tirar seu projeto de startup do papel.',
    features: [
      'Banco de dados altamente seguro e escalável',
      'Fluxo de autenticação completo de usuários',
      'Painéis de controle administrativos (Dashboards)',
      'Integrações com APIs externas e sistemas legados',
      'Arquitetura em nuvem monitorada de alta velocidade'
    ],
    deliveryTime: 'Sob briefing detalhado'
  },
  {
    id: '5',
    name: 'Agendamentos Inteligentes',
    category: 'Automatização',
    badge: 'Eficiência Pura',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=1000&auto=format&fit=crop',
    description: 'Sistemas de reserva automatizada em tempo real. Ideal para clínicas médicas, escritórios jurídicos, consultórios e prestadores de serviços recorrentes.',
    features: [
      'Calendário inteligente integrado ao Google Calendar',
      'Confirmação e notificações automáticas via WhatsApp',
      'Painéis independentes para agendamentos de colaboradores',
      'Opção de pré-pagamento online do agendamento',
      'Histórico e gerenciamento de sessões dos clientes'
    ],
    deliveryTime: '7 a 12 dias úteis'
  },
  {
    id: '6',
    name: 'Portfólios Criativos',
    category: 'Vitrines Exclusivas',
    badge: 'Impacto Estético',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop',
    description: 'Vitrines dinâmicas com transições cinematográficas de alta performance para fotógrafos, designers, artistas e marcas que exigem excelência visual.',
    features: [
      'Animações premium sob medida em Framer Motion',
      'Galeria de mídias otimizada para carregar sem gargalos',
      'Totalmente personalizado com a sua marca criativa',
      'Forte apelo de posicionamento de mercado premium',
      'Formas de contato direto e rápido integradas'
    ],
    deliveryTime: '7 a 10 dias úteis'
  }
];

const WHATSAPP_NUMBER = '5511943022963';

const CODE_EXAMPLES = {
  landing: `// ⚡ landing-page-conversao.tsx
import React from 'react';
import { WhatsAppBtn } from '@/components';

export default function HighConvertingLP() {
  return (
    <main className="bg-black text-cyan-400">
      <Hero 
        title="Dobre suas vendas com velocidade" 
        pageSpeedScore={100} 
      />
      
      {/* Botão estratégico integrado com Meta Pixel */}
      <WhatsAppBtn 
        number="5511943022963"
        message="Quero solicitar meu site"
        onConversion={() => trackPixel('Lead_WhatsApp')}
      />
    </main>
  );
}`,
  seo: `// 🔍 seo-otimizacao-google.ts
export const metadata = {
  title: 'Pinello Dev - Desenvolvimento de Sites',
  description: 'Landing Pages sob medida para faturar alto.',
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://pinello.dev',
  }
};`,
  performance: `// 🚀 fast-loading-styles.css
/* Código puro e otimizado sem frameworks pesados */
.hero-wrapper {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 1.5rem;
  content-visibility: auto; /* Carrega apenas o que está na tela */
  contain-intrinsic-size: 0 500px;
}

@media (max-width: 768px) {
  .hero-wrapper {
    grid-template-columns: 1fr;
    padding: 1rem;
  }
}`
};

/* ── Scroll-reveal helper ── */
const FadeInSection: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ── Animated number counter ── */
const AnimatedCounter: React.FC<{ target: number; suffix?: string; prefix?: string }> = ({ target, suffix = '', prefix = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
};

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedService, setSelectedService] = useState<WebsiteService | null>(null);
  const [activeCodeTab, setActiveCodeTab] = useState<'landing' | 'seo' | 'performance'>('landing');

  // Touch particle effect for mobile
  const [touchParticles, setTouchParticles] = useState<{ id: number; x: number; y: number }[]>([]);

  // Budget Calculator State
  const [calcPlan, setCalcPlan] = useState<'lp' | 'inst' | 'ecommerce' | 'agenda' | 'sistema'>('lp');
  const [calcAddons, setCalcAddons] = useState<{ [key: string]: boolean }>({
    copy: false,
    blog: false,
    whatsapp: true,
    maintenance: false,
  });

  // Briefing Form State
  const [briefing, setBriefing] = useState({
    nome: '',
    empresa: '',
    email: '',
    whatsapp: '',
    mensagem: ''
  });

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedService) return;
      if (e.key === 'ArrowLeft') navigateService('prev');
      if (e.key === 'ArrowRight') navigateService('next');
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedService]);

  // Touch / click ripple dynamic effect for mobile
  const handlePageTouch = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    let clientX = 0;
    let clientY = 0;
    if ('touches' in e) {
      if (e.touches.length === 0) return;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const newParticle = {
      id: Date.now() + Math.random(),
      x: clientX,
      y: clientY
    };
    setTouchParticles(prev => [...prev.slice(-10), newParticle]);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navigateService = (direction: 'next' | 'prev') => {
    if (!selectedService) return;
    const currentIndex = SERVICES.findIndex(s => s.id === selectedService.id);
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % SERVICES.length;
    } else {
      nextIndex = (currentIndex - 1 + SERVICES.length) % SERVICES.length;
    }
    setSelectedService(SERVICES[nextIndex]);
  };

  // Pricing values
  const basePrices = {
    lp: 197,
    inst: 397,
    ecommerce: 797,
    agenda: 497,
    sistema: 0,
  };

  const addonPrices = {
    copy: 50,
    blog: 80,
    whatsapp: 30,
    maintenance: 60,
  };

  const getPlanLabel = () => {
    if (calcPlan === 'lp') return 'Landing Page Pro';
    if (calcPlan === 'inst') return 'Site Institucional';
    if (calcPlan === 'ecommerce') return 'E-commerce Custom';
    if (calcPlan === 'agenda') return 'Sistema de Agendamentos';
    return 'Sistema / SaaS Web';
  };

  const calculateTotal = () => {
    let total = basePrices[calcPlan] || 0;
    if (calcAddons.copy) total += addonPrices.copy;
    if (calcAddons.blog) total += addonPrices.blog;
    if (calcAddons.whatsapp) total += addonPrices.whatsapp;
    if (calcAddons.maintenance) total += addonPrices.maintenance;
    return total;
  };

  const toggleAddon = (key: string) => {
    setCalcAddons(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Build the WhatsApp direct link and send briefing
  const triggerWhatsAppBudget = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const planLabel = getPlanLabel();
    const totalEst = calculateTotal().toLocaleString('pt-BR');
    
    // Gather selected addons
    const selectedAddonsText: string[] = [];
    if (calcAddons.copy) selectedAddonsText.push(`Copywriting Profissional (R$ ${addonPrices.copy})`);
    if (calcAddons.blog) selectedAddonsText.push(`Módulo de Blog Integrado (R$ ${addonPrices.blog})`);
    if (calcAddons.whatsapp) selectedAddonsText.push(`Integração de WhatsApp (R$ ${addonPrices.whatsapp})`);
    if (calcAddons.maintenance) selectedAddonsText.push(`Suporte & Manutenção Mensal (R$ ${addonPrices.maintenance})`);
    
    const addonsString = selectedAddonsText.length > 0 
      ? selectedAddonsText.map(a => `• ${a}`).join('%0A') 
      : 'Nenhum adicional selecionado';

    // Format the text message elegantly for WhatsApp API
    const textMessage = `Olá, pinello.dev! 👋%0A` +
      `Gostaria de fazer o orçamento do meu novo site.%0A%0A` +
      `💻 *SIMULAÇÃO DO PROJETO*%0A` +
      `• *Plano Escolhido:* ${planLabel} (R$ ${basePrices[calcPlan].toLocaleString('pt-BR')})%0A` +
      `• *Adicionais:*%0A${addonsString}%0A` +
      `💰 *Investimento Estimado:* R$ ${totalEst}%0A%0A` +
      `👤 *MEUS DADOS*%0A` +
      `• *Nome:* ${briefing.nome || 'Não informado'}%0A` +
      `• *Empresa:* ${briefing.empresa || 'Não informada'}%0A` +
      `• *E-mail:* ${briefing.email || 'Não informado'}%0A` +
      `• *WhatsApp:* ${briefing.whatsapp || 'Não informado'}%0A%0A` +
      `🎯 *MINHA IDEIA / BRIEFING*%0A` +
      `"${briefing.mensagem || 'Gostaria de agendar uma reunião para detalhar o projeto!'}"`;

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${textMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div 
      onPointerDown={handlePageTouch}
      className="relative min-h-screen text-white bg-[#030305] selection:bg-[#4fb7b3] selection:text-black cursor-auto md:cursor-none overflow-x-hidden"
    >
      <CustomCursor />
      <FluidBackground />

      {/* Floating Touch / Tap Ripple Particles (Mobile Effect) */}
      <AnimatePresence>
        {touchParticles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ scale: 0.1, opacity: 1 }}
            animate={{ scale: 3.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed pointer-events-none z-[9999] w-6 h-6 rounded-full border border-[#a8fbd3] bg-[#4fb7b3]/10 -ml-3 -mt-3"
            style={{ left: p.x, top: p.y }}
          />
        ))}
      </AnimatePresence>

      {/* Floating Direct WhatsApp Icon with Notification Badge — visible on ALL screens (item 8) */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: 'spring' }}
        className="fixed bottom-6 left-6 z-50 flex items-center gap-3 group"
      >
        <a 
          href={`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=Olá,%20pinello.dev!%20Gostaria%20de%20conversar%20sobre%20um%20novo%20site.`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.5)] border border-white/20 transition-transform duration-300 hover:scale-110 relative"
          data-hover="true"
        >
          <PhoneCall className="w-6 h-6 fill-current animate-pulse" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[9px] font-bold text-white animate-bounce">
            1
          </span>
        </a>
        <div className="bg-black/85 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/10 text-xs font-mono font-medium tracking-wide scale-0 group-hover:scale-100 origin-left transition-all duration-200">
          Orçamento no Zap
        </div>
      </motion.div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-8 py-6 mix-blend-difference">
        <div className="font-heading text-xl md:text-2xl font-bold tracking-tighter text-white cursor-default z-50">PINELLO.DEV</div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 text-sm font-bold tracking-widest uppercase">
          {['Soluções', 'Diferenciais', 'Simular', 'Orçamento'].map((item) => {
            const sectionMap: { [key: string]: string } = {
              'Soluções': 'solucoes',
              'Diferenciais': 'diferenciais',
              'Simular': 'orcamento',
              'Orçamento': 'orcamento'
            };
            return (
              <button 
                key={item} 
                onClick={() => scrollToSection(sectionMap[item])}
                className="hover:text-[#a8fbd3] transition-colors text-white cursor-pointer bg-transparent border-none"
                data-hover="true"
              >
                {item}
              </button>
            );
          })}
        </div>
        <button 
          onClick={() => scrollToSection('orcamento')}
          className="hidden md:inline-block border border-white px-8 py-3 text-xs font-bold tracking-widest uppercase hover:bg-[#a8fbd3] hover:text-black hover:border-[#a8fbd3] transition-all duration-300 text-white cursor-pointer bg-transparent"
          data-hover="true"
        >
          Pedir Orçamento no Zap
        </button>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white z-50 relative w-10 h-10 flex items-center justify-center"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
           {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-[#06070a]/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {[
              { label: 'Soluções', id: 'solucoes' },
              { label: 'Diferenciais', id: 'diferenciais' },
              { label: 'Simular Preço', id: 'orcamento' },
              { label: 'Orçamento', id: 'orcamento' }
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.id)}
                className="text-3xl font-heading font-bold text-white hover:text-[#a8fbd3] transition-colors uppercase bg-transparent border-none"
              >
                {item.label}
              </button>
            ))}
            <a 
              href={`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=Olá!%20Estou%20no%20site%20da%20pinello.dev%20e%20gostaria%20de%20solicitar%20um%20orçamento.`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 border border-[#25D366] bg-[#25D366]/10 px-10 py-4 text-sm font-bold tracking-widest uppercase text-[#25D366] text-center"
            >
              Chamar no WhatsApp ⚡
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <header className="relative h-[100svh] min-h-[650px] flex flex-col items-center justify-center overflow-hidden px-4">
        <motion.div 
          style={{ y, opacity }}
          className="z-10 text-center flex flex-col items-center w-full max-w-6xl pb-24 md:pb-20"
        >
          {/* Mobile Tap Interactive Hint */}
          <div className="md:hidden flex items-center gap-2 text-[10px] font-mono text-white/40 uppercase mb-4 animate-pulse">
            <MousePointerClick className="w-3.5 h-3.5 text-[#4fb7b3]" />
            Toque na tela para efeito interativo
          </div>

          {/* Agency Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex items-center gap-3 md:gap-4 text-xs md:text-sm font-mono text-[#a8fbd3] tracking-[0.2em] md:tracking-[0.3em] uppercase mb-6 bg-black/40 px-6 py-2.5 rounded-full border border-white/5 backdrop-blur-sm"
          >
            <span>Websites de Alta Performance</span>
            <span className="w-2 h-2 bg-[#4fb7b3] rounded-full animate-ping"/>
            <span>Design Ultra Dark Premium</span>
          </motion.div>

          {/* Main Title */}
          <div className="relative w-full flex flex-col justify-center items-center">
            <span className="text-[12vw] md:text-[8vw] leading-[0.9] font-black tracking-tighter text-center text-white/95 block">
              SITES QUE
            </span>
            <GradientText 
              text="VENDEM." 
              as="h1" 
              className="text-[14vw] md:text-[10vw] leading-[0.9] font-black tracking-tighter text-center" 
            />
            {/* Ambient Orb */}
            <motion.div 
               className="absolute -z-20 w-[60vw] h-[60vw] bg-[#4fb7b3]/5 blur-[90px] rounded-full pointer-events-none will-change-transform"
               animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.2, 0.4, 0.2] }}
               transition={{ duration: 8, repeat: Infinity }}
               style={{ transform: 'translateZ(0)' }}
            />
          </div>
          
          <motion.div
             initial={{ scaleX: 0 }}
             animate={{ scaleX: 1 }}
             transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
             className="w-full max-w-lg h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mt-6 md:mt-10 mb-8 md:mb-10"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-base md:text-2xl font-light max-w-2xl mx-auto text-gray-300 leading-relaxed px-4"
          >
            Landing Pages exclusivas, e-commerces rápidos e plataformas sob medida programados em código puro para faturar alto e fechar clientes diretamente no seu WhatsApp.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="flex flex-col sm:flex-row gap-4 mt-8 md:mt-12 z-20"
          >
            <button
              onClick={() => scrollToSection('solucoes')}
              className="px-8 py-4 text-xs font-bold tracking-widest uppercase bg-white text-black hover:bg-transparent hover:text-white border border-white transition-all duration-300 rounded-none cursor-pointer"
              data-hover="true"
            >
              Ver Soluções
            </button>
            <button
              onClick={() => scrollToSection('orcamento')}
              className="px-8 py-4 text-xs font-bold tracking-widest uppercase bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/40 hover:bg-[#25D366] hover:text-white transition-all duration-300 rounded-none cursor-pointer flex items-center justify-center gap-2"
              data-hover="true"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Chamar no WhatsApp
            </button>
          </motion.div>
        </motion.div>

        {/* MARQUEE — with fade mask (item 10) */}
        <div className="absolute bottom-6 md:bottom-12 left-0 w-full py-4 bg-white text-black z-20 overflow-hidden border-y-4 border-black shadow-[0_0_30px_rgba(79,183,179,0.2)] marquee-wrap">
          <motion.div 
            className="flex w-fit will-change-transform"
            animate={{ x: "-50%" }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          >
            {[0, 1].map((key) => (
              <div key={key} className="flex whitespace-nowrap shrink-0">
                {[...Array(3)].map((_, i) => (
                  <span key={i} className="text-xl md:text-3xl font-heading font-black px-8 flex items-center gap-4">
                    SITES EM CÓDIGO PURO <span className="text-cyan-600">●</span> 
                    ORÇAMENTO DIRETO VIA WHATSAPP <span className="text-cyan-600">●</span> 
                    SEM TEMPLATES PRONTOS DO WORDPRESS <span className="text-cyan-600">●</span> 
                    PAGESPEED METRICS 100% <span className="text-cyan-600">●</span>
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </header>

      {/* ── STATS COUNTER SECTION (item 4) ── */}
      <section className="relative z-10 py-16 md:py-24 border-t border-white/5 bg-black/60">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <FadeInSection>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { target: 47, suffix: '+', label: 'Projetos Entregues' },
                { target: 100, suffix: '%', label: 'Score PageSpeed' },
                { target: 98, suffix: '%', label: 'Clientes Satisfeitos' },
                { target: 5, suffix: ' anos', label: 'de Experiência' },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <span className="text-4xl md:text-6xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] to-[#4fb7b3]">
                    <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                  </span>
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">{stat.label}</span>
                </div>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* PORTFOLIO / SOLUTIONS SECTION */}
      <section id="solucoes" className="relative z-10 py-24 md:py-36">
        <div className="max-w-[1600px] mx-auto px-4 md:px-6">
          <FadeInSection>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-4">
             <div>
               <span className="text-xs font-mono font-bold tracking-widest text-[#4fb7b3] uppercase block mb-3">O que desenvolvemos</span>
               <h2 className="text-4xl md:text-7xl font-heading font-bold uppercase leading-[0.9] drop-shadow-lg break-words">
                Nossos <br/> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] to-[#4fb7b3]">Modelos</span>
              </h2>
             </div>
             <p className="text-gray-300 max-w-md text-sm md:text-base font-light mt-6 md:mt-0 leading-relaxed">
               Cada página é programada sob medida. Do portfólio visual de impacto ao e-commerce automatizado de alta performance estruturado para fechar vendas no WhatsApp.
             </p>
          </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10 bg-black/40 backdrop-blur-sm">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} onClick={() => setSelectedService(service)} />
            ))}
          </div>
        </div>
      </section>

      {/* VALUE PROPOSITION / DIFFERENTIALS SECTION */}
      <section id="diferenciais" className="relative z-10 py-24 md:py-36 bg-black/30 backdrop-blur-sm border-t border-white/10 overflow-hidden">
        <div className="absolute top-1/2 right-[-20%] w-[50vw] h-[50vw] bg-[#4fb7b3]/5 rounded-full blur-[80px] pointer-events-none will-change-transform" style={{ transform: 'translateZ(0)' }} />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative text-center">
          <FadeInSection>
            <span className="text-xs font-mono font-bold tracking-widest text-[#4fb7b3] uppercase block mb-3">Vantagem Exclusiva</span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-8 leading-tight">
              A Revolução do <br /> <GradientText text="DARK COGNITIVE" className="text-4.5xl md:text-6xl" />
            </h2>
            <p className="text-base md:text-lg text-gray-300 mb-16 font-light leading-relaxed max-w-3xl mx-auto">
              Nosso ecossistema de design escuro ultra-moderno não é apenas esteticamente impecável. Ele consome até 40% menos bateria nos celulares dos seus leads, reduz o cansaço visual e aumenta o tempo de retenção na página.
            </p>
          </FadeInSection>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              { icon: Zap, title: 'Conversão no WhatsApp', desc: 'Sistemas inteligentes integrados com botões estratégicos que guiam o lead até o seu contato direto no WhatsApp.' },
              { icon: TrendingUp, title: 'Carregamento Instantâneo', desc: 'Páginas sem scripts desnecessários. Seu lead clica no anúncio e a página abre instantaneamente.' },
              { icon: ShieldCheck, title: 'Hospedagem Blindada', desc: 'Proteção DNS contra quedas e tráfego malicioso. Estabilidade e velocidade absoluta 24 horas por dia.' },
            ].map((feature, i) => (
              <FadeInSection key={i} delay={i * 0.15}>
                <div className="flex flex-col items-start gap-5 p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md hover:border-white/10 transition-all duration-300 h-full">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
                    <feature.icon className="w-5 h-5 text-[#4fb7b3]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2 font-heading text-white">{feature.title}</h4>
                    <p className="text-sm text-gray-400 font-light leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── WORK PROCESS SECTION (item 6) ── */}
      <section className="relative z-10 py-24 md:py-36 border-t border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#030305] via-[#06070c] to-[#030305] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <FadeInSection className="text-center mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#4fb7b3] uppercase block mb-3">Como Trabalhamos</span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold uppercase leading-tight">
              Processo <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] to-[#4fb7b3]">Cristalino</span>
            </h2>
            <p className="text-gray-300 font-light mt-4 max-w-xl mx-auto text-sm md:text-base">
              Do primeiro contato até o site no ar, cada etapa é transparente, rápida e focada em resultado.
            </p>
          </FadeInSection>

          <div className="relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { icon: FileSearch, step: '01', title: 'Briefing', desc: 'Entendemos seu negócio, público-alvo e objetivos de conversão em uma reunião rápida.' },
                { icon: Palette, step: '02', title: 'Design', desc: 'Criamos o layout exclusivo da sua marca com foco em experiência do usuário e conversão.' },
                { icon: Monitor, step: '03', title: 'Desenvolvimento', desc: 'Programamos cada linha em código puro, garantindo velocidade máxima e zero bloatware.' },
                { icon: Rocket, step: '04', title: 'Entrega & Suporte', desc: 'Deploy, domínio, SSL e treinamento. Você recebe o site pronto para vender no prazo combinado.' },
              ].map((item, i) => (
                <FadeInSection key={i} delay={i * 0.15}>
                  <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4 group">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center group-hover:border-[#4fb7b3]/40 group-hover:bg-[#4fb7b3]/5 transition-all duration-300">
                        <item.icon className="w-8 h-8 text-[#4fb7b3]" />
                      </div>
                      <span className="absolute -top-3 -right-3 text-[10px] font-mono font-bold text-[#a8fbd3] bg-[#4fb7b3]/10 border border-[#4fb7b3]/30 px-2 py-0.5 rounded-full">{item.step}</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-heading font-bold text-white mb-2">{item.title}</h4>
                      <p className="text-sm text-gray-400 font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO CÓDIGO PURO / ENGENHARIA */}
      <section className="relative z-10 py-24 md:py-36 border-t border-white/10 bg-black/40 overflow-hidden">
        <div className="absolute top-1/3 left-[-10%] w-[40vw] h-[40vw] bg-[#637ab9]/5 rounded-full blur-[90px] pointer-events-none will-change-transform" style={{ transform: 'translateZ(0)' }} />
        <div className="absolute bottom-1/3 right-[-10%] w-[40vw] h-[40vw] bg-[#4fb7b3]/5 rounded-full blur-[90px] pointer-events-none will-change-transform" style={{ transform: 'translateZ(0)' }} />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Texto explicativo lateral */}
            <div className="lg:col-span-5">
              <span className="text-xs font-mono font-bold tracking-widest text-[#4fb7b3] uppercase block mb-3">Artesanal & Programado</span>
              <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6 leading-tight uppercase text-white">
                Código Puro <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] to-[#4fb7b3]">Sem Amarras</span>
              </h2>
              <p className="text-base text-gray-300 mb-8 font-light leading-relaxed">
                Esqueça builders lentos como WordPress ou Elementor. Nós programamos cada linha do seu site à mão usando tecnologias de ponta como <strong>React, Vite, TypeScript e Tailwind CSS</strong>. O resultado é velocidade extrema, segurança intransponível e ranqueamento superior no Google.
              </p>

              <div className="space-y-4">
                {[
                  { title: 'Zero Bloatware', desc: 'Sem plugins desnecessários deixando seu site lento ou vulnerável a invasões.' },
                  { title: 'PageSpeed Score 100%', desc: 'Código limpo com carregamento rápido que agrada o Google e retém os leads.' },
                  { title: 'Responsividade Cirúrgica', desc: 'Layouts perfeitamente adaptados em qualquer tela ou dispositivo móvel.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <span className="text-xs font-mono font-bold text-[#a8fbd3] mt-1">{'0' + (i + 1) + '.'}</span>
                    <div>
                      <h4 className="text-base font-bold text-white font-heading">{item.title}</h4>
                      <p className="text-sm text-gray-400 font-light mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Terminal / IDE interativo */}
            <div className="lg:col-span-7 bg-[#0c0d12]/90 rounded-2xl border border-white/10 overflow-hidden shadow-[0_0_50px_rgba(79,183,179,0.05)]">
              {/* Top bar do Terminal */}
              <div className="flex items-center justify-between px-6 py-4 bg-[#06070a] border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/85" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/85" />
                  <div className="w-3 h-3 rounded-full bg-green-500/85" />
                  <span className="text-xs font-mono text-gray-500 ml-4">pinello.dev — workspace</span>
                </div>
                <div className="flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded text-[10px] font-mono text-cyan-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse mr-1" />
                  typescript
                </div>
              </div>

              {/* Seletor de Arquivos / Abas */}
              <div className="flex border-b border-white/5 bg-[#08090d] overflow-x-auto scrollbar-none">
                {[
                  { id: 'landing', label: 'conversao.tsx' },
                  { id: 'seo', label: 'google-seo.ts' },
                  { id: 'performance', label: 'styles.css' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCodeTab(tab.id as 'landing' | 'seo' | 'performance')}
                    className={`px-5 py-3 text-xs font-mono border-r border-white/5 transition-all duration-200 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                      activeCodeTab === tab.id 
                        ? 'bg-[#0c0d12] text-[#a8fbd3] border-b-2 border-b-[#4fb7b3]' 
                        : 'text-gray-500 hover:text-gray-300 hover:bg-white/[0.01]'
                    }`}
                  >
                    <Code className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Área do Código com numeração de linhas */}
              <div className="p-6 overflow-x-auto font-mono text-xs text-gray-300 leading-relaxed bg-[#0c0d12]/95 min-h-[300px]">
                <div className="flex gap-4">
                  {/* Números das linhas */}
                  <div className="text-right text-gray-600 select-none pr-3 border-r border-white/5">
                    {CODE_EXAMPLES[activeCodeTab].split('\n').map((_, index) => (
                      <div key={index} className="h-5">{index + 1}</div>
                    ))}
                  </div>
                  {/* Conteúdo do Código com estilização rica de tokens */}
                  <pre className="flex-1 whitespace-pre select-all text-left">
                    {CODE_EXAMPLES[activeCodeTab].split('\n').map((line, idx) => {
                      const highlightLine = (lineStr: string) => {
                        return lineStr
                          .replace(/(const|let|var|function|export|import|from|default|return|interface|export|default)/g, '<span class="text-[#637ab9] font-bold">$1</span>')
                          .replace(/(true|false)/g, '<span class="text-orange-400 font-bold">$1</span>')
                          .replace(/("[^"\\]*")|('[^'\\]*')/g, '<span class="text-[#a8fbd3] font-light">$1</span>')
                          .replace(/(\/\/.*)/g, '<span class="text-gray-500 italic">$1</span>')
                          .replace(/(&lt;[a-zA-Z0-9_]+\s|&lt;\/[a-zA-Z0-9_]+&gt;|&lt;[a-zA-Z0-9_]+&gt;|&lt;[a-zA-Z0-9_]+\/&gt;)/g, '<span class="text-[#4fb7b3] font-medium">$1</span>');
                      };

                      const escapedLine = line
                        .replace(/&/g, '&amp;')
                        .replace(/</g, '&lt;')
                        .replace(/>/g, '&gt;');

                      return (
                        <div 
                          key={idx} 
                          className="h-5 hover:bg-white/[0.02] px-1 rounded transition-colors"
                          dangerouslySetInnerHTML={{ __html: highlightLine(escapedLine) }}
                        />
                      );
                    })}
                  </pre>
                </div>
              </div>

              {/* Linha de status inferior */}
              <div className="px-6 py-2.5 bg-[#06070a] border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-gray-500">
                <div className="flex items-center gap-4">
                  <span>UTF-8</span>
                  <span>TypeScript React</span>
                </div>
                <span>Linhas: {CODE_EXAMPLES[activeCodeTab].split('\n').length}</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SIMULADOR DE PREÇO — standalone (replaces static plans) */}
      <section id="orcamento" className="relative z-10 py-24 md:py-36 px-4 md:px-6 border-t border-white/10 overflow-hidden" style={{ background: 'linear-gradient(180deg, #06070c 0%, #030305 100%)' }}>
        {/* ambient orbs */}
        <div className="absolute top-0 left-1/4 w-[40vw] h-[40vw] bg-[#4fb7b3]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[30vw] h-[30vw] bg-[#637ab9]/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative">
          <FadeInSection className="text-center mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#4fb7b3] uppercase block mb-3">Simulador Interativo</span>
            <h2 className="text-4xl md:text-7xl font-heading font-bold uppercase leading-none">
              Monte seu
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] to-[#4fb7b3]">Projeto</span>
            </h2>
            <p className="text-gray-300 font-light mt-6 max-w-xl mx-auto text-sm md:text-base">
              Selecione o tipo de site, ative os recursos desejados e veja o investimento em tempo real. Depois é só chamar no Zap.
            </p>
          </FadeInSection>

          <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 items-start">

            {/* ── LEFT: Controls ── */}
            <div className="xl:col-span-3 space-y-6">

              {/* Step 1: Site type cards */}
              <FadeInSection>
                <div className="bg-white/[0.02] border border-white/8 rounded-2xl p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="w-7 h-7 rounded-full bg-[#4fb7b3] text-black text-xs font-black flex items-center justify-center font-heading">1</span>
                    <span className="text-sm font-bold text-white uppercase tracking-widest">Tipo de Site</span>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      { id: 'lp',        icon: MousePointerClick, label: 'Landing Page',            sub: 'Alta conversão — Meta Ads & Google Ads',        price: 197,  prazo: '5-7 dias úteis',     badge: null },
                      { id: 'inst',      icon: Layout,             label: 'Site Institucional',      sub: 'Autoridade e presença digital completa',       price: 397,  prazo: '10-15 dias úteis',   badge: '⭐ Mais Escolhido' },
                      { id: 'ecommerce', icon: ShoppingBag,        label: 'E-commerce',              sub: 'Loja virtual com checkout e pagamentos',       price: 797,  prazo: '15-25 dias úteis',   badge: null },
                      { id: 'agenda',    icon: Clock,              label: 'Sistema de Agendamentos', sub: 'Reservas inteligentes com Google Calendar',    price: 497,  prazo: '7-12 dias úteis',    badge: null },
                      { id: 'sistema',   icon: Code,               label: 'Sistema / SaaS Web',      sub: 'Plataformas customizadas de alta complexidade', price: 0,    prazo: 'Sob briefing',         badge: '🔥 Premium' },
                    ].map((p) => {
                      const isSelected = calcPlan === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setCalcPlan(p.id as any)}
                          className={`w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer group ${
                            isSelected
                              ? 'border-[#4fb7b3]/60 bg-[#4fb7b3]/8 shadow-[0_0_20px_rgba(79,183,179,0.08)]'
                              : 'border-white/8 bg-white/[0.01] hover:border-white/20 hover:bg-white/[0.03]'
                          }`}
                        >
                          <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isSelected ? 'bg-[#4fb7b3]/20 border border-[#4fb7b3]/40' : 'bg-white/5 border border-white/10 group-hover:bg-white/10'
                          }`}>
                            <p.icon className={`w-5 h-5 ${ isSelected ? 'text-[#4fb7b3]' : 'text-gray-400 group-hover:text-white'}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`text-sm font-bold font-heading ${ isSelected ? 'text-white' : 'text-gray-200'}`}>{p.label}</span>
                              {p.badge && (
                                <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-[#4fb7b3]/15 text-[#a8fbd3] border border-[#4fb7b3]/30">{p.badge}</span>
                              )}
                            </div>
                            <span className="text-[11px] text-gray-400 font-light">{p.sub}</span>
                          </div>
                          <div className="text-right shrink-0">
                            <div className={`text-sm font-bold font-mono ${ isSelected ? 'text-[#a8fbd3]' : 'text-gray-500'}`}>
                              {p.price > 0 ? `R$ ${p.price.toLocaleString('pt-BR')}` : 'Sob orçamento'}
                            </div>
                            <div className="text-[10px] text-gray-500 font-mono">{p.prazo}</div>
                          </div>
                          {isSelected && (
                            <div className="w-2 h-2 rounded-full bg-[#4fb7b3] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </FadeInSection>

              {/* Step 2: Add-ons */}
              <FadeInSection delay={0.1}>
                <div className="bg-white/[0.02] border border-white/8 rounded-2xl p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="w-7 h-7 rounded-full bg-[#4fb7b3] text-black text-xs font-black flex items-center justify-center font-heading">2</span>
                    <span className="text-sm font-bold text-white uppercase tracking-widest">Recursos Adicionais</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      { id: 'copy',        icon: Sparkles,      label: 'Copywriting Profissional',   price: 50,  desc: 'Textos persuasivos focados em conversão.' },
                      { id: 'blog',        icon: MessageSquare, label: 'Blog Integrado',              price: 80,  desc: 'Artigos SEO para ranquear no Google.' },
                      { id: 'whatsapp',   icon: PhoneCall,     label: 'Automação de WhatsApp',      price: 30,  desc: 'Botões e formulários diretos para o Zap.' },
                      { id: 'maintenance', icon: Settings,      label: 'Suporte Mensal',              price: 60,  desc: 'Manutenção e atualizações recorrentes.' },
                    ].map((addon) => (
                      <div
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all duration-200 group ${
                          calcAddons[addon.id]
                            ? 'border-[#4fb7b3]/50 bg-[#4fb7b3]/8'
                            : 'border-white/8 bg-white/[0.01] hover:border-white/20'
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                          calcAddons[addon.id] ? 'bg-[#4fb7b3]/20' : 'bg-white/5'
                        }`}>
                          <addon.icon className={`w-4 h-4 ${ calcAddons[addon.id] ? 'text-[#4fb7b3]' : 'text-gray-400'}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <span className="text-xs font-bold text-white">{addon.label}</span>
                            <span className={`text-xs font-mono font-bold shrink-0 ml-2 ${ calcAddons[addon.id] ? 'text-[#a8fbd3]' : 'text-gray-500'}`}>+R$ {addon.price}</span>
                          </div>
                          <p className="text-[10px] text-gray-400 mt-0.5 font-light leading-relaxed">{addon.desc}</p>
                        </div>
                        <div className={`w-4 h-4 rounded border shrink-0 mt-0.5 flex items-center justify-center transition-all ${
                          calcAddons[addon.id] ? 'bg-[#4fb7b3] border-[#4fb7b3]' : 'border-white/20 bg-transparent'
                        }`}>
                          {calcAddons[addon.id] && <CheckCircle2 className="w-3 h-3 text-black" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeInSection>

              {/* Step 3: Contact */}
              <FadeInSection delay={0.2}>
                <div className="bg-white/[0.02] border border-white/8 rounded-2xl p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="w-7 h-7 rounded-full bg-[#4fb7b3] text-black text-xs font-black flex items-center justify-center font-heading">3</span>
                    <span className="text-sm font-bold text-white uppercase tracking-widest">Seus Dados de Contato</span>
                  </div>
                  <form id="briefing-form" onSubmit={triggerWhatsAppBudget} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-mono text-gray-400 block mb-1 uppercase">
                        Seu Nome <span className="text-[#4fb7b3]">*</span>
                      </label>
                      <input 
                        type="text" 
                        required
                        value={briefing.nome}
                        onChange={(e) => setBriefing(prev => ({ ...prev, nome: e.target.value }))}
                        placeholder="Ex: João"
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-[#4fb7b3] transition-colors invalid:border-red-500/50"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-gray-400 block mb-1 uppercase">Nome da Empresa</label>
                      <input 
                        type="text" 
                        value={briefing.empresa}
                        onChange={(e) => setBriefing(prev => ({ ...prev, empresa: e.target.value }))}
                        placeholder="Ex: Clínica Vitalis"
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-[#4fb7b3] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-mono text-gray-400 block mb-1 uppercase">Seu E-mail</label>
                      <input 
                        type="email" 
                        value={briefing.email}
                        onChange={(e) => setBriefing(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="Ex: joao@gmail.com"
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-[#4fb7b3] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-gray-400 block mb-1 uppercase">
                        Seu WhatsApp <span className="text-[#4fb7b3]">*</span>
                      </label>
                      <input 
                        type="tel" 
                        required
                        value={briefing.whatsapp}
                        onChange={(e) => setBriefing(prev => ({ ...prev, whatsapp: e.target.value }))}
                        placeholder="Ex: (11) 99999-9999"
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-[#4fb7b3] transition-colors invalid:border-red-500/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-gray-400 block mb-1 uppercase">
                      Sua Ideia / Briefing <span className="text-[#4fb7b3]">*</span>
                    </label>
                    <textarea 
                      rows={3}
                      required
                      value={briefing.mensagem}
                      onChange={(e) => setBriefing(prev => ({ ...prev, mensagem: e.target.value }))}
                      placeholder="Descreva o que você precisa: tipo de negócio, objetivo do site, referências..."
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-[#4fb7b3] transition-colors resize-none invalid:border-red-500/50"
                    />
                  </div>
                  <p className="text-[10px] text-gray-500 font-mono"><span className="text-[#4fb7b3]">*</span> Campos obrigatórios</p>
                  </form>
                </div>
              </FadeInSection>
            </div>{/* end LEFT col */}

            {/* ── RIGHT: Live Summary Panel ── */}
            <div className="xl:col-span-2">
              <FadeInSection delay={0.15}>
                <div className="sticky top-28 bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 space-y-6">
                  {/* Header */}
                  <div className="border-b border-white/8 pb-5">
                    <span className="text-[10px] font-mono text-[#a8fbd3] uppercase tracking-widest block mb-1">Resumo do Projeto</span>
                    <h3 className="text-2xl font-heading font-black text-white uppercase leading-tight">
                      {calcPlan === 'lp' ? 'Landing Page' :
                       calcPlan === 'inst' ? 'Site Institucional' :
                       calcPlan === 'ecommerce' ? 'E-commerce' :
                       calcPlan === 'agenda' ? 'Agendamentos' : 'Sistema / SaaS'}
                    </h3>
                  </div>

                  {/* Breakdown lines */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-300 font-light">Base do projeto</span>
                      <span className="font-mono font-bold text-white">
                        {basePrices[calcPlan as keyof typeof basePrices] > 0
                          ? `R$ ${basePrices[calcPlan as keyof typeof basePrices].toLocaleString('pt-BR')}`
                          : 'Sob orçamento'}
                      </span>
                    </div>

                    {calcAddons.copy && (
                      <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="flex justify-between items-center text-sm">
                        <span className="text-gray-400 font-light flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-[#4fb7b3]" /> Copywriting</span>
                        <span className="font-mono text-[#a8fbd3]">+ R$ 100</span>
                      </motion.div>
                    )}
                    {calcAddons.blog && (
                      <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="flex justify-between items-center text-sm">
                        <span className="text-gray-400 font-light flex items-center gap-1.5"><MessageSquare className="w-3 h-3 text-[#4fb7b3]" /> Blog Integrado</span>
                        <span className="font-mono text-[#a8fbd3]">+ R$ 150</span>
                      </motion.div>
                    )}
                    {calcAddons.whatsapp && (
                      <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="flex justify-between items-center text-sm">
                        <span className="text-gray-400 font-light flex items-center gap-1.5"><PhoneCall className="w-3 h-3 text-[#4fb7b3]" /> WhatsApp Bot</span>
                        <span className="font-mono text-[#a8fbd3]">+ R$ 50</span>
                      </motion.div>
                    )}
                    {calcAddons.maintenance && (
                      <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="flex justify-between items-center text-sm">
                        <span className="text-gray-400 font-light flex items-center gap-1.5"><Settings className="w-3 h-3 text-[#4fb7b3]" /> Suporte Mensal</span>
                        <span className="font-mono text-[#a8fbd3]">+ R$ 100/mês</span>
                      </motion.div>
                    )}
                  </div>

                  {/* Total */}
                  <div className="border-t border-white/10 pt-5">
                    <div className="flex justify-between items-end mb-1">
                      <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Total estimado</span>
                      <motion.span
                        key={calculateTotal()}
                        initial={{ scale: 1.15, color: '#a8fbd3' }}
                        animate={{ scale: 1, color: '#a8fbd3' }}
                        transition={{ duration: 0.3 }}
                        className="text-3xl font-black font-heading text-[#a8fbd3] tracking-tight"
                      >
                        {basePrices[calcPlan as keyof typeof basePrices] > 0
                          ? `R$ ${calculateTotal().toLocaleString('pt-BR')}`
                          : 'Sob orçamento'}
                      </motion.span>
                    </div>
                    <p className="text-[10px] text-gray-500 font-mono">Negociável direto no WhatsApp</p>
                  </div>

                  {/* Progress bar */}
                  <div>
                    <div className="flex justify-between text-[10px] font-mono text-gray-500 mb-1.5">
                      <span>Investimento</span>
                      <span>{Math.min(Math.round((calculateTotal() / 2500) * 100), 100)}% do máx</span>
                    </div>
                    <div className="h-1.5 bg-white/8 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[#4fb7b3] to-[#a8fbd3]"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((calculateTotal() / 2500) * 100, 100)}%` }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                      />
                    </div>
                  </div>

                  {/* Delivery badge */}
                  <div className="flex items-center gap-2 bg-white/[0.03] border border-white/8 rounded-xl p-3">
                    <Clock className="w-4 h-4 text-[#4fb7b3] shrink-0" />
                    <span className="text-xs text-gray-300 font-light">
                      Prazo estimado: <strong className="text-white">
                        {calcPlan === 'lp' ? '5-7 dias úteis' :
                         calcPlan === 'inst' ? '10-15 dias úteis' :
                         calcPlan === 'ecommerce' ? '15-25 dias úteis' :
                         calcPlan === 'agenda' ? '7-12 dias úteis' : 'A definir no briefing'}
                      </strong>
                    </span>
                  </div>

                  {/* CTA */}
                  <button
                    type="submit"
                    form="briefing-form"
                    className="w-full py-4 bg-[#25D366] text-white font-bold uppercase tracking-wider text-sm rounded-xl flex items-center justify-center gap-3 shadow-[0_0_24px_rgba(37,211,102,0.3)] hover:bg-[#20ba5a] transition-all duration-300 cursor-pointer"
                  >
                    <PhoneCall className="w-5 h-5 fill-current" />
                    Chamar no WhatsApp
                  </button>
                  <p className="text-[10px] text-gray-500 text-center font-mono">Resposta em até 1 hora útil ⚡</p>
                </div>
              </FadeInSection>
            </div>{/* end RIGHT col */}

          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS SECTION (item 1) ── */}
      <section className="relative z-10 py-24 md:py-36 border-t border-white/10 bg-black/30 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60vw] h-[30vw] bg-[#4fb7b3]/4 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <FadeInSection className="text-center mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#4fb7b3] uppercase block mb-3">Prova Social</span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold uppercase leading-tight">
              O que os <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] to-[#4fb7b3]">Clientes</span> Dizem
            </h2>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Rafael Mendes',
                role: 'CEO — Clínica Vitallis',
                avatar: 'RM',
                stars: 5,
                text: 'A pinello.dev entregou nossa landing page em 6 dias, antes do prazo. O resultado foi imediato: 3x mais leads vindos do Meta Ads logo na primeira semana. Qualidade e velocidade impecáveis.'
              },
              {
                name: 'Camila Torres',
                role: 'Fundadora — Ateliê Bloom',
                avatar: 'CT',
                stars: 5,
                text: 'Tinha medo de contratar desenvolvimento web, mas o processo foi completamente transparente. Recebi o e-commerce com tudo integrado — Pix, frete e painel de gestão. Já vendi no primeiro dia!'
              },
              {
                name: 'Bruno Alves',
                role: 'Advogado — Alves & Souza',
                avatar: 'BA',
                stars: 5,
                text: 'Site institucional entregue em 12 dias, com SEO impecável. Em 30 dias já estava na primeira página do Google para minha OAB. Investimento que se pagou sozinho muito rápido.'
              },
            ].map((t, i) => (
              <FadeInSection key={i} delay={i * 0.15}>
                <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/8 backdrop-blur-md hover:border-[#4fb7b3]/30 transition-all duration-300 flex flex-col gap-6 h-full">
                  {/* Stars */}
                  <div className="flex gap-1">
                    {[...Array(t.stars)].map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-[#4fb7b3] text-[#4fb7b3]" />
                    ))}
                  </div>
                  {/* Quote */}
                  <p className="text-sm text-gray-300 font-light leading-relaxed flex-1">"{t.text}"</p>
                  {/* Author */}
                  <div className="flex items-center gap-3 border-t border-white/5 pt-5">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4fb7b3] to-[#637ab9] flex items-center justify-center text-xs font-bold font-heading text-black">
                      {t.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{t.name}</div>
                      <div className="text-[10px] font-mono text-gray-400">{t.role}</div>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ SECTION (item 2) ── */}
      <section className="relative z-10 py-24 md:py-36 border-t border-white/10">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <FadeInSection className="text-center mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#4fb7b3] uppercase block mb-3">Dúvidas Frequentes</span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold uppercase leading-tight">
              FAQ
            </h2>
          </FadeInSection>

          <div className="space-y-3">
            {[
              { q: 'Quanto tempo leva para o meu site ficar pronto?', a: 'Depende do tipo de projeto. Uma Landing Page fica pronta em 5-7 dias úteis. Sites Institucionais levam de 10-15 dias. E-commerces de 15-25 dias. Sistemas complexos são definidos no briefing.' },
              { q: 'Preciso ter algum conhecimento técnico?', a: 'Não. Todo o processo é conduzido por nós. Você cuida do seu negócio enquanto nós cuidamos do seu site. Entregamos tudo pronto, com treinamento para que você possa atualizar os conteúdos básicos.' },
              { q: 'Vocês usam WordPress ou construtores prontos?', a: 'Não. Todo código é escrito do zero usando React, TypeScript e Vite. Isso garante carregamento instantâneo, segurança muito superior e score 100 no Google PageSpeed — algo impossível com WordPress.' },
              { q: 'Como funciona o processo de pagamento?', a: 'Trabalhamos com 50% de entrada para iniciar o projeto e 50% na entrega. Aceitamos Pix, transferência bancária e cartão de crédito. Para projetos maiores, negociamos um parcelamento personalizado.' },
              { q: 'E depois que o site ficar pronto, e o suporte?', a: 'Todo projeto inclui 30 dias de suporte técnico gratuito após a entrega. Após esse período, oferecemos planos de manutenção mensal a partir de R$ 100/mês, cobrindo atualizações de segurança e pequenos ajustes.' },
              { q: 'Posso ver exemplos de sites que vocês já fizeram?', a: 'Sim! Basta entrar em contato pelo WhatsApp e solicitamos o portfólio atualizado com cases reais de landing pages, e-commerces e sistemas entregues.' },
            ].map((item, i) => (
              <FadeInSection key={i} delay={i * 0.05}>
                <div
                  className={`border rounded-xl overflow-hidden transition-all duration-300 cursor-pointer ${
                    openFaq === i ? 'border-[#4fb7b3]/40 bg-[#4fb7b3]/5' : 'border-white/8 bg-white/[0.02] hover:border-white/15'
                  }`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <div className="flex items-center justify-between p-6 gap-4">
                    <h4 className="text-sm font-bold text-white">{item.q}</h4>
                    <motion.div
                      animate={{ rotate: openFaq === i ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="shrink-0 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"
                    >
                      <ChevronDown className="w-4 h-4 text-[#4fb7b3]" />
                    </motion.div>
                  </div>
                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm text-gray-300 font-light leading-relaxed">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER — with fixed links (item 3) */}
      <footer className="relative z-10 border-t border-white/10 py-16 bg-black/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          <div>
             <div className="font-heading text-3xl md:text-4xl font-bold tracking-tighter mb-4 text-white">PINELLO.DEV</div>
             <p className="text-xs font-mono text-gray-400 leading-relaxed max-w-sm">
               © 2026 pinello.dev. Todos os direitos reservados. Atendimento e orçamentos via WhatsApp: <strong>11 943022963</strong>.
             </p>
          </div>
          
          <div className="flex gap-8 flex-wrap">
            <a
              href="https://www.instagram.com/pinello_eu/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-pink-400 font-bold uppercase text-xs tracking-widest transition-colors cursor-pointer group"
              data-hover="true"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/in/nicolas-pinello-009575333/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-blue-400 font-bold uppercase text-xs tracking-widest transition-colors cursor-pointer group"
              data-hover="true"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              LinkedIn
            </a>
            <a
              href={`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20serviços%20da%20pinello.dev.`}
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#25D366] hover:text-white font-bold uppercase text-xs tracking-widest transition-colors cursor-pointer"
              data-hover="true"
            >
              <PhoneCall className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </footer>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md cursor-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#090a10] border border-white/10 overflow-hidden flex flex-col md:flex-row shadow-2xl shadow-[#4fb7b3]/10"
            >
              {/* Close Button — prominent with label */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 z-20 flex items-center gap-2 px-4 py-2 rounded-full bg-black/70 border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-200 text-xs font-bold uppercase tracking-widest backdrop-blur-sm"
                data-hover="true"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:block">Fechar</span>
              </button>

              {/* Back hint on mobile */}
              <div className="absolute top-4 left-4 z-20 text-[10px] font-mono text-white/40 md:hidden flex items-center gap-1">
                <ChevronLeft className="w-3 h-3" />
                Toque fora para fechar
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={(e) => { e.stopPropagation(); navigateService('prev'); }}
                className="absolute left-4 bottom-4 translate-y-0 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-20 p-3 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors border border-white/15 backdrop-blur-sm"
                data-hover="true"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={(e) => { e.stopPropagation(); navigateService('next'); }}
                className="absolute right-4 bottom-4 translate-y-0 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-20 p-3 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors border border-white/15 backdrop-blur-sm"
                data-hover="true"
                aria-label="Próximo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Image Side */}
              <div className="w-full md:w-1/2 h-64 md:h-auto relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={selectedService.id}
                    src={selectedService.image} 
                    alt={selectedService.name} 
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 w-full h-full object-cover grayscale opacity-60"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#090a10] via-transparent to-transparent md:bg-gradient-to-r md:from-[#090a10]/90 md:via-[#090a10]/40 md:to-transparent" />
              </div>

              {/* Content Side */}
              <div className="w-full md:w-1/2 p-8 pb-24 md:p-12 flex flex-col justify-center relative">
                <motion.div
                  key={selectedService.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                >
                  <div className="flex items-center gap-3 text-[#4fb7b3] mb-4">
                     <Clock className="w-4 h-4 animate-pulse" />
                     <span className="font-mono text-xs tracking-widest uppercase">Entrega em: {selectedService.deliveryTime}</span>
                  </div>
                  
                  <h3 className="text-3xl md:text-5xl font-heading font-bold uppercase leading-none mb-2 text-white">
                    {selectedService.name}
                  </h3>
                  
                  <p className="text-sm text-[#a8fbd3] font-mono tracking-widest uppercase mb-6">
                    {selectedService.category}
                  </p>
                  
                  <div className="h-px w-20 bg-white/20 mb-6" />
                  
                  <p className="text-gray-300 leading-relaxed text-base font-light mb-8">
                    {selectedService.description}
                  </p>

                  <h4 className="text-xs font-mono uppercase tracking-widest text-white/50 mb-3">Recursos Incluídos:</h4>
                  <ul className="space-y-2 mb-8">
                    {selectedService.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-200">
                        <CheckCircle2 className="w-4 h-4 text-[#4fb7b3] mt-0.5 shrink-0" />
                        <span className="font-light">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => {
                      setSelectedService(null);
                      if (selectedService.id === '1') setCalcPlan('lp');
                      if (selectedService.id === '2') setCalcPlan('inst');
                      if (selectedService.id === '3') setCalcPlan('ecommerce');
                      scrollToSection('orcamento');
                    }}
                    className="px-6 py-3 border border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors font-bold text-xs uppercase tracking-widest bg-transparent cursor-pointer flex items-center justify-center gap-2"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    Fazer Orçamento no Zap
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
