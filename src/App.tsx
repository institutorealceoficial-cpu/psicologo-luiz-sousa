import { useEffect, useMemo, useState } from 'react';
import { BookOpen, CalendarDays, CheckCircle2, ChevronDown, ChevronRight, CirclePlay, Globe2, HeartHandshake, Instagram, MapPin, Menu, MessageCircle, Mic2, MoonStar, MoveRight, ShieldCheck, Star, Sunrise, Users, X } from 'lucide-react';
import clsx from 'clsx';

const WHATSAPP = 'https://wa.me/5591986235466';
const IG = 'https://instagram.com/psiluizsousa';
const YOUTUBE = 'https://youtube.com';
const HERO_IMAGE = '/luiz_foto.jpg';
const OFFICE_IMAGE = '/workspace_fenix.jpg';

const navItems = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'depoimentos', label: 'Depoimentos' },
  { id: 'videos', label: 'TCCine' },
  { id: 'ferramentas', label: 'Recursos' },
  { id: 'autoavaliacao', label: 'Autoavaliação' },
  { id: 'artigos', label: 'Artigos' },
] as const;

const specialties = [
  { icon: HeartHandshake, title: 'Ansiedade, Pânico e Estresse', description: 'Intervenções para regulação emocional, pensamentos automáticos e redução de sobrecarga.' },
  { icon: Users, title: 'Relacionamentos & Conflitos', description: 'Apoio em vínculos afetivos, comunicação e padrões de convivência dolorosos.' },
  { icon: Sunrise, title: 'Autoconhecimento & Identidade', description: 'Processo terapêutico para compreender valores, limites e escolhas com mais clareza.' },
  { icon: Globe2, title: 'Burnout, Carreira e Propósito', description: 'Estratégias para cansaço, equilíbrio de rotina e reorganização da vida profissional.' },
] as const;

const articles = [
  { category: 'Saúde Mental', title: 'Como lidar com pensamentos intrusivos sem entrar em luta com eles', excerpt: 'Entenda como reconhecer, nomear e reduzir o impacto dos pensamentos recorrentes no dia a dia.' },
  { category: 'Terapia', title: 'O que esperar da primeira sessão de psicoterapia', excerpt: 'Veja como funciona o acolhimento inicial, objetivos e construção do vínculo terapêutico.' },
  { category: 'Autocuidado', title: 'Quando o cansaço vira sinal de alerta', excerpt: 'Aprenda a diferenciar uma rotina intensa de um quadro de esgotamento emocional.' },
] as const;

const faqs = [
  ['A terapia é online?', 'Sim. O atendimento online é seguro, ético e realizado por videochamada.'],
  ['Como agendar?', 'Basta tocar no botão de WhatsApp e enviar sua mensagem.'],
  ['Atende presencialmente?', 'Sim, com referência visual de coworking profissional em Belém.'],
] as const;

function waLink(message: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center space-y-3">
      <span className="inline-flex rounded-full border border-[color:var(--gold)]/20 bg-[color:var(--gold)]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-[color:var(--gold)]">{eyebrow}</span>
      <h2 className="font-serif text-3xl font-bold tracking-tight text-[color:var(--gold2)] md:text-5xl">{title}</h2>
      <p className="text-sm leading-relaxed text-[color:var(--muted)] md:text-base">{description}</p>
    </div>
  );
}

function CTAButton({ children, href, onClick, subtle = false }: { children: React.ReactNode; href?: string; onClick?: () => void; subtle?: boolean }) {
  const className = subtle
    ? 'inline-flex items-center justify-center gap-2 rounded-xl border border-[color:var(--gold)]/25 bg-[#161616] px-6 py-3 font-semibold text-[color:var(--gold2)] transition hover:border-[color:var(--gold)] hover:bg-[#1f1f1f]'
    : 'inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#9A7B1C] to-[color:var(--gold)] px-6 py-3 font-bold text-black shadow-[0_4px_20px_rgba(212,183,55,0.25)] transition hover:from-[color:var(--gold)] hover:to-[color:var(--gold2)]';
  const Comp: any = href ? 'a' : 'button';
  return <Comp href={href} onClick={onClick} className={className}>{children}</Comp>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('inicio');
  const [mobileWaOpen, setMobileWaOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [sent, setSent] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [assessment, setAssessment] = useState({ ansiedade: 0, humor: 0, sono: 0, energia: 0 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = navItems.map(i => i.id);
      const y = window.scrollY + 140;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) setActive(id);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const score = useMemo(() => Object.values(assessment).reduce((a, b) => a + b, 0), [assessment]);

  const navigate = (id: string) => {
    setMenuOpen(false);
    if (id === 'agendamento') return window.open(waLink('Olá Dr. Luiz, gostaria de saber mais sobre consultas e agendamentos.'), '_blank', 'noopener,noreferrer');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const submitQuickContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setSent(true);
    window.open(waLink(question.trim()), '_blank', 'noopener,noreferrer');
    setTimeout(() => { setQuestion(''); setSent(false); setMobileWaOpen(false); }, 1800);
  };

  return (
    <div className="min-h-screen bg-[color:var(--bg)] text-[color:var(--text)] antialiased selection:bg-[color:var(--gold)]/30 selection:text-[color:var(--gold2)]">
      <header className={clsx('fixed left-1/2 top-5 z-50 w-[94%] max-w-6xl -translate-x-1/2 rounded-2xl border backdrop-blur-xl transition-all duration-300', scrolled ? 'border-[color:var(--gold)]/35 bg-[#0d0d0d]/70 shadow-[0_12px_40px_rgba(0,0,0,0.65)] py-3' : 'border-white/10 bg-[#0d0d0d]/45 shadow-[0_8px_32px_rgba(0,0,0,0.4)] py-4')}>
        <div className="flex items-center justify-between gap-3 px-4 md:px-6">
          <button onClick={() => navigate('inicio')} className="flex items-center gap-2 text-left">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#9A7B1C] to-[color:var(--gold)] font-serif text-sm font-bold text-black">L</div>
            <div>
              <div className="font-serif text-sm font-bold text-[color:var(--gold2)] md:text-base">Luiz Sousa</div>
              <div className="text-[9px] uppercase tracking-[0.25em] text-[color:var(--muted)]">Psicólogo Clínico • CRP ativo</div>
            </div>
          </button>
          <nav className="hidden items-center gap-1 rounded-full border border-white/5 bg-black/20 p-1 lg:flex">
            {navItems.map(item => (
              <button key={item.id} onClick={() => navigate(item.id)} className={clsx('relative rounded-full px-3.5 py-1.5 text-xs font-medium transition', active === item.id ? 'text-[color:var(--gold2)]' : 'text-[color:var(--muted)] hover:text-[color:var(--gold2)]')}>
                {active === item.id && <span className="absolute inset-0 -z-10 rounded-full border border-[color:var(--gold)]/35 bg-[color:var(--gold)]/15" />}
                {item.label}
              </button>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <CTAButton onClick={() => navigate('agendamento')}>Agendar Consulta</CTAButton>
            <a href={IG} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[color:var(--gold)]">
              <Instagram size={14} /> @psiluizsousa
            </a>
          </div>
          <button className="rounded-full p-2 text-[color:var(--gold)] lg:hidden" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
        {menuOpen && (
          <div className="mt-3 rounded-2xl border border-[color:var(--gold)]/30 bg-[#0d0d0d]/95 p-4 lg:hidden">
            <div className="flex flex-col gap-2">
              {navItems.map(item => <button key={item.id} onClick={() => navigate(item.id)} className="rounded-xl px-3.5 py-2 text-left text-sm text-[color:var(--text)] hover:bg-white/5">{item.label}</button>)}
              <CTAButton onClick={() => navigate('agendamento')}>Agendar Consulta</CTAButton>
            </div>
          </div>
        )}
      </header>

      <main className="pt-[88px] md:pt-[100px]">
        <section id="inicio" className="relative overflow-hidden border-b border-[color:var(--gold)]/10 bg-gradient-to-b from-[#0d0d0d] via-[#121212] to-[#0a0a0a] px-4 py-16 md:py-24">
          <div className="absolute right-[-10%] top-[-10%] h-[40vw] w-[40vw] rounded-full bg-[#9A7B1C]/15 blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-10%] h-[35vw] w-[35vw] rounded-full bg-[color:var(--gold)]/10 blur-3xl" />
          <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--gold)]/30 bg-[color:var(--gold)]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--gold2)]">Acolhimento Profissional • CRP ativo</div>
              <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[color:var(--gold2)] md:text-5xl lg:text-6xl">
                Em tempos caóticos, resgate sua <span className="text-[color:var(--gold)]">clareza mental</span> e construa o seu modo próprio de ser.
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-[color:var(--text)]/90">
                Reconecte-se com sua essência e liberte-se do esgotamento emocional com suporte especializado em TCC.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <CTAButton href={waLink('Olá Dr. Luiz, gostaria de saber mais sobre consultas e agendamentos.')}><MessageCircle size={16} /> Agende Sua Consulta via WhatsApp</CTAButton>
                <CTAButton subtle onClick={() => navigate('ferramentas')}><MoonStar size={16} /> Exercícios Antiestresse</CTAButton>
              </div>
              <div className="grid max-w-md grid-cols-2 gap-6 border-t border-[color:var(--gold)]/20 pt-6">
                <div><div className="font-serif text-2xl font-bold text-[color:var(--gold)]">100%</div><div className="text-xs text-[color:var(--muted)]">Sigiloso & ético (CFP)</div></div>
                <div><div className="font-serif text-2xl font-bold text-[color:var(--gold)]">Online</div><div className="text-xs text-[color:var(--muted)]">Ou presencial em Belém</div></div>
              </div>
            </div>
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm rounded-3xl border border-[color:var(--gold)]/20 bg-[#121212]/90 p-8 shadow-2xl">
                <div className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--gold)]/20 bg-[#1a1a1a] text-[color:var(--gold)]">
                  <ShieldCheck size={18} />
                </div>
                <div className="flex flex-col items-center text-center">
                  <img src={HERO_IMAGE} alt="Psicólogo Luiz Sousa" className="h-28 w-28 rounded-full border-2 border-[color:var(--gold)] object-cover shadow-[0_0_20px_rgba(212,183,55,0.35)]" width={112} height={112} loading="eager" />
                  <h3 className="mt-4 font-serif text-xl font-bold text-[color:var(--gold2)]">Luiz Sousa</h3>
                  <p className="text-sm text-[color:var(--muted)]">Psicólogo Clínico</p>
                  <div className="mt-4 w-full rounded-2xl border border-[color:var(--gold)]/10 bg-[#0d0d0d] p-4 text-left">
                    <div className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--muted)]">Abordagem Principal</div>
                    <div className="text-sm font-medium text-[color:var(--text)]">Terapia Cognitivo-Comportamental com atendimento humano, ético e objetivo.</div>
                  </div>
                  <div className="mt-4 w-full rounded-xl border border-[color:var(--gold)]/10 bg-[#1a1a1a] px-4 py-2.5 text-[11px] text-[color:var(--muted)]">Registro ativo no Conselho Federal de Psicologia</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="sobre" className="border-b border-[color:var(--gold)]/10 bg-[#0a0a0a] px-4 py-20">
          <div className="mx-auto max-w-6xl space-y-10">
            <SectionTitle eyebrow="Conheça o Psicólogo" title="Sobre Mim & Prática Clínica" description="Descubra a história, formação ética, abordagem científica de atendimento e a presença digital voltada à psicoeducação." />
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div className="rounded-3xl border border-[color:var(--gold)]/15 bg-[#121212] p-6 md:p-8">
                  <div className="flex items-center gap-4 border-b border-[color:var(--gold)]/10 pb-4">
                    <img src={HERO_IMAGE} alt="Luiz Sousa" className="h-14 w-14 rounded-full border border-[color:var(--gold)] object-cover" width={56} height={56} loading="lazy" />
                    <div>
                      <div className="font-serif text-lg font-bold text-[color:var(--gold2)]">Luiz Sousa</div>
                      <div className="text-xs text-[color:var(--muted)]">Psicólogo Clínico • CRP ativo</div>
                    </div>
                  </div>
                  <p className="mt-5 leading-relaxed text-[color:var(--text)]/90">Psicólogo com atuação clínica voltada ao acolhimento emocional, psicoeducação e processos terapêuticos baseados em evidências. O objetivo do atendimento é oferecer um espaço seguro, humano e prático para atravessar ansiedade, esgotamento, conflitos e mudanças pessoais.</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[color:var(--gold)]/10 bg-[#0d0d0d] p-4">
                      <div className="mb-1 text-sm font-semibold text-[color:var(--gold2)]">Atendimento humano</div>
                      <p className="text-xs leading-relaxed text-[color:var(--muted)]">Escuta real, presença e respeito ao ritmo da pessoa.</p>
                    </div>
                    <div className="rounded-xl border border-[color:var(--gold)]/10 bg-[#0d0d0d] p-4">
                      <div className="mb-1 text-sm font-semibold text-[color:var(--gold2)]">Prática baseada em evidências</div>
                      <p className="text-xs leading-relaxed text-[color:var(--muted)]">Técnicas organizadas para ajudar com clareza e direção.</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-3xl border border-[color:var(--gold)]/15 bg-[#121212] p-6 md:p-8">
                  <div className="flex flex-wrap gap-2">
                    {specialties.map(({ icon: Icon, title, description }) => (
                      <div key={title} className="min-h-36 flex-1 basis-[240px] rounded-2xl border border-[color:var(--gold)]/10 bg-[#0d0d0d] p-5">
                        <Icon className="text-[color:var(--gold)]" size={18} />
                        <h3 className="mt-4 font-serif text-xl font-bold text-[color:var(--gold2)]">{title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-[color:var(--text)]/80">{description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
                <div className="overflow-hidden rounded-3xl border border-[color:var(--gold)]/20 bg-[#121212]">
                  <img src={OFFICE_IMAGE} alt="Consultório" className="h-48 w-full object-cover" width={900} height={600} loading="lazy" />
                </div>
                <div className="rounded-3xl border border-[color:var(--gold)]/20 bg-[#121212] p-6">
                  <h3 className="font-serif text-xl font-bold text-[color:var(--gold2)]">Modalidades de Atendimento</h3>
                  <div className="mt-4 space-y-3">
                    <div className="rounded-2xl border border-[color:var(--gold)]/10 bg-[#0a0a0a] p-4">
                      <div className="flex items-start gap-3"><CirclePlay className="mt-0.5 text-[color:var(--gold)]" size={18} /><div><div className="font-semibold text-[color:var(--gold2)]">Psicoterapia Online</div><p className="text-xs leading-relaxed text-[color:var(--muted)]">Sessões por videochamada segura para qualquer lugar do Brasil.</p></div></div>
                    </div>
                    <div className="rounded-2xl border border-[color:var(--gold)]/10 bg-[#0a0a0a] p-4">
                      <div className="flex items-start gap-3"><MapPin className="mt-0.5 text-[color:var(--gold)]" size={18} /><div><div className="font-semibold text-[color:var(--gold2)]">Atendimento Presencial</div><p className="text-xs leading-relaxed text-[color:var(--muted)]">Realizado em coworking profissional e acolhedor em Belém, PA.</p></div></div>
                    </div>
                  </div>
                  <div className="mt-5 text-center">
                    <button onClick={() => navigate('agendamento')} className="text-sm font-semibold text-[color:var(--gold)] underline underline-offset-4">Falar com Luiz no WhatsApp</button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="depoimentos" className="border-b border-[color:var(--gold)]/10 bg-[#0a0a0a] px-4 py-24">
          <div className="mx-auto max-w-6xl space-y-8 text-center">
            <SectionTitle eyebrow="Depoimentos" title="Acolhimento que faz diferença" description="Os relatos abaixo representam a experiência de pacientes que passaram pelo processo terapêutico." />
            <div className="grid gap-4 md:grid-cols-3">
              {[
                '“Me senti respeitada, ouvida e compreendida desde a primeira sessão.”',
                '“As orientações foram claras e me ajudaram a organizar a rotina e a ansiedade.”',
                '“O atendimento é humano, sério e muito atento aos detalhes do meu processo.”',
              ].map((text, i) => (
                <div key={i} className="rounded-2xl border border-[color:var(--gold)]/15 bg-[#121212] p-6 text-left">
                  <div className="flex gap-1 text-[color:var(--gold)]"><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /></div>
                  <p className="mt-4 text-sm leading-relaxed text-[color:var(--text)]/90">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="videos" className="border-b border-[color:var(--gold)]/10 bg-[#0a0a0a] px-4 py-24">
          <div className="mx-auto max-w-6xl space-y-8">
            <SectionTitle eyebrow="TCCine" title="TCC aplicada à cultura pop" description="Um espaço de psicoeducação que usa cinema para falar de emoções, pensamentos e padrões de comportamento." />
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-3xl border border-[color:var(--gold)]/15 bg-[#121212] p-6 lg:col-span-7">
                <div className="inline-flex rounded-full bg-[color:var(--gold)]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-[color:var(--gold)]">Vídeo em destaque</div>
                <h3 className="mt-4 font-serif text-3xl font-bold text-[color:var(--gold2)]">TCC: Reescrevendo seu roteiro mental</h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[color:var(--text)]/85">Uma explicação acessível sobre distorções cognitivas, regulação emocional e como pequenas mudanças de perspectiva podem transformar a experiência diária.</p>
                <div className="mt-6 flex gap-3">
                  <CTAButton href={YOUTUBE}><CirclePlay size={16} /> Assistir</CTAButton>
                  <CTAButton subtle onClick={() => navigate('agendamento')}><MessageCircle size={16} /> Queria conversar</CTAButton>
                </div>
              </div>
              <div className="rounded-3xl border border-[color:var(--gold)]/15 bg-[#0d0d0d] p-6 lg:col-span-5">
                <div className="flex h-full min-h-64 items-center justify-center rounded-2xl border border-dashed border-[color:var(--gold)]/20 text-center text-[color:var(--muted)]">Área de vídeo incorporado</div>
              </div>
            </div>
          </div>
        </section>

        <section id="ferramentas" className="border-b border-[color:var(--gold)]/10 bg-[#0a0a0a] px-4 py-24">
          <div className="mx-auto max-w-6xl space-y-8">
            <SectionTitle eyebrow="Ferramentas" title="Recursos de suporte diário" description="Pequenos exercícios para organizar pensamentos, respirar melhor e ganhar presença no cotidiano." />
            <div className="mx-auto max-w-3xl rounded-3xl border border-[color:var(--gold)]/15 bg-[#121212] p-6 md:p-8">
              <div className="grid gap-3 md:grid-cols-3">
                {['Respiração 4x4', 'Diário mental', 'Técnica grounding'].map((item) => <div key={item} className="rounded-2xl border border-[color:var(--gold)]/10 bg-[#0d0d0d] p-4 text-center text-sm font-medium text-[color:var(--gold2)]">{item}</div>)}
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-[color:var(--gold)]/10 bg-[#0d0d0d] p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--muted)]">Passo 1</div>
                  <p className="mt-2 text-sm leading-relaxed">Observe a respiração por 1 minuto e conte inspirações e expirações sem forçar.</p>
                </div>
                <div className="rounded-2xl border border-[color:var(--gold)]/10 bg-[#0d0d0d] p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--muted)]">Passo 2</div>
                  <p className="mt-2 text-sm leading-relaxed">Escreva o pensamento mais pesado do dia e crie uma versão mais equilibrada.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="autoavaliacao" className="border-b border-[color:var(--gold)]/10 bg-[#0a0a0a] px-4 py-24">
          <div className="mx-auto max-w-6xl">
            <SectionTitle eyebrow="Autoavaliação" title="Medindo ansiedade e estresse" description="Use este bloco como triagem leve para entender sinais de sobrecarga. Não substitui avaliação profissional." />
            <div className="mx-auto mt-8 max-w-3xl rounded-3xl border border-[color:var(--gold)]/15 bg-[#121212] p-6 md:p-8">
              <div className="grid gap-4 md:grid-cols-2">
                {(['ansiedade', 'humor', 'sono', 'energia'] as const).map((key) => (
                  <label key={key} className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--muted)]">{key}</span>
                    <input type="range" min="0" max="3" value={assessment[key]} onChange={e => setAssessment(v => ({ ...v, [key]: Number(e.target.value) }))} className="w-full accent-[color:var(--gold)]" />
                  </label>
                ))}
              </div>
              <div className="mt-6 rounded-2xl border border-[color:var(--gold)]/10 bg-[#0d0d0d] p-4 text-sm leading-relaxed text-[color:var(--text)]/90">
                Resultado indicativo: <strong className="text-[color:var(--gold2)]">{score <= 3 ? 'leve' : score <= 7 ? 'moderado' : 'alto'}</strong>. Se quiser, posso te ajudar a transformar isso em uma mensagem para o WhatsApp.
              </div>
              <div className="mt-5 text-right">
                <CTAButton onClick={() => navigate('agendamento')}>Enviar para o WhatsApp</CTAButton>
              </div>
            </div>
          </div>
        </section>

        <section id="artigos" className="bg-[#0a0a0a] px-4 py-24">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <SectionTitle eyebrow="Artigos" title="Leituras e reflexões clínicas" description="Resumo de temas frequentes para aprofundar o entendimento sobre saúde mental." />
              <div className="space-y-4 pt-4">
                {articles.map((a) => (
                  <article key={a.title} className="rounded-2xl border border-[color:var(--gold)]/15 bg-[#121212] p-5">
                    <div className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--gold)]">{a.category}</div>
                    <h3 className="mt-2 font-serif text-2xl font-bold text-[color:var(--gold2)]">{a.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[color:var(--text)]/85">{a.excerpt}</p>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[color:var(--gold)]">Continuar lendo <MoveRight size={14} /></div>
                  </article>
                ))}
              </div>
            </div>
            <aside className="space-y-4 lg:col-span-5">
              <SectionTitle eyebrow="FAQ" title="Dúvidas comuns" description="Respostas rápidas sobre consultas, agendamento, convênios e funcionamento." />
              <div className="space-y-3 pt-4">
                {faqs.map(([q, a], idx) => (
                  <button key={q} onClick={() => setFaqOpen(idx === faqOpen ? -1 : idx)} className="w-full overflow-hidden rounded-xl border border-[color:var(--gold)]/15 bg-[#121212] text-left">
                    <div className="flex items-center justify-between gap-3 p-4">
                      <span className="font-serif text-sm font-semibold text-[color:var(--gold2)]">{q}</span>
                      <ChevronDown size={16} className={clsx('text-[color:var(--gold)] transition-transform', faqOpen === idx && 'rotate-180')} />
                    </div>
                    {faqOpen === idx && <div className="border-t border-[color:var(--gold)]/15 bg-[#0d0d0d] p-4 text-xs leading-relaxed text-[color:var(--text)]/85">{a}</div>}
                  </button>
                ))}
              </div>
              <div className="rounded-2xl border border-[color:var(--gold)]/20 bg-[#121212] p-6 text-center">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--gold)]/10 text-[color:var(--gold)]"><BookOpen size={18} /></div>
                <p className="text-xs italic leading-relaxed text-[color:var(--text)]/85">"Fazer terapia é colocar em palavras aquilo que o corpo e o cansaço vêm expressando silenciosamente há tempos."</p>
              </div>
            </aside>
          </div>
        </section>

        <section id="agendamento" className="px-4 pb-16 pt-4">
          <div className="mx-auto max-w-6xl rounded-3xl border border-[color:var(--gold)]/15 bg-[#121212] p-6 md:p-8">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="font-serif text-3xl font-bold text-[color:var(--gold2)]">Pronto para conversar?</h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[color:var(--muted)]">Envie sua mensagem para o WhatsApp profissional. Você também pode usar um atalho pronto ou escrever sua própria dúvida.</p>
                <form onSubmit={submitQuickContact} className="mt-6 space-y-3">
                  <textarea value={question} onChange={e => setQuestion(e.target.value)} rows={4} placeholder="Digite sua mensagem..." className="w-full rounded-2xl border border-[color:var(--gold)]/20 bg-[#0d0d0d] p-4 text-sm text-[color:var(--text)] outline-none ring-0 placeholder:text-[#8a7a5f]" />
                  <div className="flex flex-wrap gap-3">
                    <CTAButton>Enviar no WhatsApp</CTAButton>
                    <CTAButton subtle href={IG}>Instagram</CTAButton>
                  </div>
                  {sent && <div className="text-sm text-[color:var(--gold)]">Redirecionando para o WhatsApp...</div>}
                </form>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[color:var(--gold)]/10 bg-[#0d0d0d] p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--muted)]">Atalhos</div>
                  <div className="mt-4 space-y-2">
                    {['Gostaria de agendar uma terapia individual.', 'Como funciona o reembolso?', 'Quais horários estão disponíveis?'].map((m) => (
                      <button key={m} type="button" onClick={() => setQuestion(m)} className="w-full rounded-xl border border-[color:var(--gold)]/10 bg-[#1f1f1f] px-3 py-2 text-left text-xs text-[color:var(--text)] hover:border-[color:var(--gold)]/40">{m}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[color:var(--gold)]/20 bg-black px-4 py-16 text-[color:var(--text)]">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="space-y-4 md:col-span-5">
              <div className="font-serif text-2xl font-bold text-[color:var(--gold2)]">Luiz Sousa</div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--gold)]">Psicólogo Clínico • CRP ativo</p>
              <p className="max-w-sm text-sm leading-relaxed text-[color:var(--muted)]">Um ambiente ético, amparado por diretrizes científicas, voltado à escuta empática, ao acolhimento e ao desenvolvimento humano.</p>
            </div>
            <div className="space-y-4 md:col-span-3">
              <div className="font-serif text-base font-bold text-[color:var(--gold2)]">Atalhos do Portal</div>
              <div className="space-y-2 text-sm text-[color:var(--muted)]">
                {navItems.map(item => <button key={item.id} onClick={() => navigate(item.id)} className="block hover:text-[color:var(--gold2)]">{item.label}</button>)}
              </div>
            </div>
            <div className="space-y-4 md:col-span-4">
              <div className="font-serif text-base font-bold text-[color:var(--gold2)]">Contatos Clínicos</div>
              <div className="space-y-2 text-sm text-[color:var(--muted)]">
                <a href={IG} target="_blank" rel="noreferrer" className="block underline underline-offset-2 hover:text-[color:var(--gold2)]">@psiluizsousa</a>
                <a href={waLink('Olá Dr. Luiz, gostaria de saber mais sobre consultas e agendamentos.')} target="_blank" rel="noreferrer" className="block underline underline-offset-2 hover:text-[color:var(--gold2)]">WhatsApp profissional</a>
                <div className="break-all">contato@psicologoluizsousa.com</div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-[color:var(--gold)]/15 bg-[#121212] p-5 text-xs leading-relaxed text-[color:var(--muted)]">
            Este canal não atende urgências. Em crise, procure o CVV 188 ou o SAMU 192.
          </div>
        </div>
      </footer>

      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {mobileWaOpen && (
          <div className="w-[320px] overflow-hidden rounded-2xl border border-[color:var(--gold)]/30 bg-[#121212] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[color:var(--gold)]/20 bg-gradient-to-r from-[#1f1f1f] to-[#0d0d0d] p-4">
              <div>
                <div className="text-xs font-bold text-[color:var(--gold2)]">Luiz Sousa</div>
                <div className="text-[10px] text-[color:var(--muted)]">Fale Comigo no WhatsApp</div>
              </div>
              <button onClick={() => setMobileWaOpen(false)}><X size={16} /></button>
            </div>
            <div className="space-y-3 bg-[#161616] p-4">
              <div className="rounded-lg border border-[color:var(--gold)]/10 bg-[#0d0d0d] p-2.5 text-center text-[11px] leading-relaxed">Olá! Escolha uma dúvida comum ou envie sua mensagem personalizada direto para o meu WhatsApp profissional.</div>
              <div className="space-y-2">
                {['Gostaria de agendar uma terapia individual.', 'Como funciona o reembolso do convênio?', 'Olá Luiz, gostaria de saber os horários disponíveis.'].map((m) => <button key={m} onClick={() => setQuestion(m)} className="w-full rounded-lg border border-[color:var(--gold)]/10 bg-[#1f1f1f] px-2.5 py-1.5 text-left text-[11px]">{m}</button>)}
              </div>
              <form onSubmit={submitQuickContact} className="flex gap-2">
                <input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Digite sua mensagem..." className="min-w-0 flex-1 rounded-xl border border-[color:var(--gold)]/20 bg-[#0d0d0d] px-3 py-2 text-xs outline-none" />
                <button className="rounded-xl bg-gradient-to-r from-[#9A7B1C] to-[color:var(--gold)] px-3 py-2 text-black"><MessageCircle size={14} /></button>
              </form>
              {sent && <div className="text-center text-xs text-[color:var(--gold)]">Redirecionando para o WhatsApp...</div>}
            </div>
          </div>
        )}
        <a href={IG} target="_blank" rel="noreferrer" className="flex h-14 w-14 items-center justify-center rounded-full border border-[color:var(--gold)]/30 bg-[#121212] text-[color:var(--gold)] shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
          <Instagram size={20} />
        </a>
        <button onClick={() => setMobileWaOpen(v => !v)} className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#9A7B1C] to-[color:var(--gold)] text-black shadow-[0_4px_20px_rgba(212,183,55,0.4)]">
          <span className="absolute inset-0 rounded-full bg-[color:var(--gold)] opacity-25 animate-pingSoft" />
          <MessageCircle size={22} />
        </button>
      </div>
    </div>
  );
}
