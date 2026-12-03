'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ShieldCheck, 
  ExternalLink, 
  Handshake, 
  Layers, 
  Cpu, 
  Trees, 
  Building2, 
  GraduationCap, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Lock,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ParceirosPage() {
  const parceiros = [
    {
      id: 'inside-training',
      name: 'Inside Training',
      tagline: 'Transformação de Capital Humano • Luanda, Angola',
      badge: 'Aliança Internacional',
      badgeColor: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10',
      description: 'A Inside Training é uma empresa angolana dedicada à Transformação de Capital Humano, que integra Formação, Consultoria, Tecnologia, Inteligência Artificial e Desenvolvimento Organizacional para responder aos desafios reais das pessoas e das organizações.',
      highlightQuote: '“Não vendemos certificados. Geramos desempenho real.”',
      lead: 'A Inside Training é uma empresa angolana dedicada à Transformação de Capital Humano, que integra Formação, Consultoria, Tecnologia, Inteligência Artificial e Desenvolvimento Organizacional para responder aos desafios reais das pessoas e das organizações. Acreditamos que o crescimento sustentável das organizações começa pela capacidade de desenvolver pessoas, fortalecer equipas e transformar conhecimento em resultados. Por isso, trabalhamos com profissionais, empresas e instituições na identificação de necessidades, desenvolvimento de competências e implementação de soluções que contribuam para a melhoria do desempenho individual e organizacional.',
      features: [
        'Formação: formação profissional, corporativa e executiva.',
        'Consultoria: desenvolvimento organizacional, gestão de pessoas e melhoria do desempenho.',
        'Tecnologia: soluções digitais para optimização de processos e gestão.',
        'Inteligência Artificial: integração e aplicação prática da IA nos contextos profissionais e empresariais.',
        'Desenvolvimento de Capital Humano: liderança, competências, produtividade e transformação organizacional.'
      ],
      closingText: 'Mais do que transmitir conhecimentos, procuramos criar condições para que pessoas e organizações evoluam, inovem e alcancem melhores resultados. Trabalhamos com uma visão clara: desenvolver pessoas, fortalecer organizações e contribuir para um mercado de trabalho mais preparado, competitivo e sustentável.',
      contacts: {
        email: 'geral.insidetraining@gmail.com',
        linkedin: 'https://www.linkedin.com/company/training-inside/',
        location: 'Luanda, Angola'
      },
      url: 'https://insidetraining.lovable.app/',
      buttonText: 'Acessar Inside Training Oficial',
      icon: GraduationCap,
      logo: '/inside-training-brand.jpg',
      logoBg: 'bg-white',
      gradient: 'from-cyan-600/20 via-blue-500/10 to-transparent'
    },
    {
      id: 'brasil-carbono',
      name: 'Brasil Carbono Florestal',
      tagline: 'CPR Verde, Inventários de GEE & Créditos de Carbono • 17 Estados',
      badge: 'Ativos Ambientais',
      badgeColor: 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10',
      description: 'Especializada na emissão e comercialização de CPR Verde e na realização certificada nacionalmente de inventários de estoque de carbono e emissões de GEE.',
      highlightQuote: '“A CPR Verde é o elo entre produtividade, responsabilidade ambiental e novas oportunidades de receita.”',
      lead: 'Liderada pelo CEO Maicon Cenci e presente em 17 estados do Brasil, a Brasil Carbono atua na emissão e comercialização de CPR Verde (Decreto nº 10.828/2021, registrada na B3) e inventários certificados de carbono e GEE (GHG Protocol), conectando produtores rurais e empresas para compensar emissões com transparência do começo ao fim.',
      features: [
        'Projetos e Comercialização de CPR Verde com registro na B3 (consulta ISIN)',
        'Inventário de Emissões de GEE (GHG Protocol) e Estoque de Carbono Florestal',
        'Projetos de Crédito de Carbono (MDL, VCS, SOCIALCARBON® e Gold Standard)',
        'Selo Brasil Carbono, Descarbonização e Compensação alinhada a 5 ODS (1, 2, 6, 13 e 15)'
      ],
      closingText: 'Missão: conscientizar sobre a importância da preservação ambiental e remunerar quem realiza esse serviço ambiental — incluindo pequenos produtores rurais — transformando sustentabilidade em vantagem real.',
      contacts: {
        email: 'contato@brcarbono.com.br',
        whatsapp: '(54) 9 9109-9444',
        platform: 'https://plataforma.brcarbono.com.br'
      },
      url: 'https://brcarbono.com.br/',
      buttonText: 'Acessar Brasil Carbono Oficial',
      icon: Trees,
      logo: '/brasil-carbono-logo.png',
      logoBg: 'bg-white',
      gradient: 'from-emerald-600/20 via-teal-500/10 to-transparent'
    },
    {
      id: 'optimizar',
      name: 'OPTIMIZAR',
      tagline: 'Executivo C-Level Carlos Reimer • Desde 2010',
      badge: 'Eficiência Empresarial',
      badgeColor: 'border-amber-500/40 text-amber-400 bg-amber-500/10',
      description: '"Sua empresa pode valer mais, gerar mais resultados e depender menos de você." A OPTIMIZAR existe para tornar isso realidade!',
      highlightQuote: '“Sua empresa pode valer mais, gerar mais resultados e depender menos de você.”',
      lead: 'A OPTIMIZAR existe para tornar isso realidade! Executivos que já operaram o que hoje aconselham — combinamos experiência de C-Level com método, dados e tecnologia para resultados mensuráveis no caixa e na operação. Com mais de 30 anos de experiências profissionais e fundando a OPTIMIZAR desde 2010, apoiamos a transformação de operações complexas em estruturas sólidas através de Estratégia, Gestão, Governança e Liderança, com integridade e credibilidade.',
      features: [
        '1) OPTIMIZAR DISCOVERY',
        '2) OPTIMIZAR ACCELERATION',
        '3) OPTIMIZAR PARTNERSHIP'
      ],
      methodologyTitle: 'Nossa Metodologia — Simples e Direta - OPTIMIZAR D4:',
      methodologySteps: ['Diagnosticar', 'Desafiar', 'Direcionar', 'Desdobrar'],
      motto: '🔥 CHAMA! Só Depende de NÓS!',
      founderBio: 'Carlos Reimer (Sócio fundador • Executivo C-Level e conselheiro): conduziu P&L em operações portuárias e logísticas, geriu estoques acima de USD 250 milhões e liderou estruturações greenfield industriais e logísticas. Cada projeto conta com sponsor executivo, metas de caixa e indicadores desde o primeiro dia, além de mentoria de lideranças via Lifelong Learning.',
      principles: [
        'Foco em resultado financeiro verificável, não em relatórios de diagnóstico.',
        'Governança com ritos semanais, responsáveis nomeados e painel de indicadores.',
        'Transferência de capacidade: a equipe interna assume a operação ao final.',
        'Uso de IA e automação onde houver ganho de previsibilidade e velocidade.'
      ],
      serviceFronts: [
        '⚙️ Transformação operacional: redesenho de processos, layout e capacidade para ganho de produtividade acima de 30%.',
        '🧭 Governança e previsibilidade: estrutura de decisão, rituais de gestão e indicadores que antecipam desvios de caixa.',
        '🤖 IA e automação: modelos de previsão de demanda, automação de rotinas financeiras e painéis em tempo real.',
        '📊 Gestão de P&L: assunção de responsabilidade por resultado em operações portuárias e logísticas.',
        '🏛️ Conselho consultivo: participação em comitês e conselhos para decisões estratégicas de longo prazo.',
        '🏗️ Estruturação greenfield: planejamento e implantação de novas plantas industriais e centros logísticos.'
      ],
      contacts: {
        email: 'cruzeiroreimer@hotmail.com',
        phone: '(12) 98246-2516',
        portfolio: 'https://linktr.ee/OptimizarSE'
      },
      url: 'https://sa-y537p33zormhm4jtlzt62pennm.goskip.app/2kn4oal46uutlin74l6chopkua/#sobre',
      buttonText: 'Acessar OPTIMIZAR Oficial',
      icon: TrendingUp,
      logo: '/optimizar-logo.jpg',
      gradient: 'from-amber-600/20 via-yellow-500/10 to-transparent'
    }
  ];

  return (
    <div className="min-h-screen bg-[#080b10] text-[#f0f6fc] font-sans selection:bg-blue-500/30 relative">
      {/* Background Image */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Image
          src="/nexus-tech-world-bg.png"
          alt="Nexus Background"
          fill
          priority
          className="object-cover opacity-30"
          style={{ objectPosition: 'center center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080b10]/40 via-[#080b10]/75 to-[#080b10]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.08)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 text-foreground overflow-x-hidden pt-28 md:pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          {/* Breadcrumb / Top badge */}
          {/* Hero Card Chamativo Âmbar / Dourado */}
          <div className="relative rounded-3xl border border-amber-400/45 bg-gradient-to-br from-amber-500/20 via-amber-950/45 to-black/80 backdrop-blur-xl p-8 md:p-12 mb-14 shadow-[0_0_55px_rgba(245,158,11,0.22)] overflow-hidden text-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.18)_0%,transparent_65%)] pointer-events-none" />
            <div className="relative z-10 max-w-4xl mx-auto space-y-5">
              {/* Top badge */}
              <div className="flex items-center justify-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 shadow-[0_0_20px_rgba(245,158,11,0.25)]">
                  <Handshake className="w-4 h-4 text-amber-300" />
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-200">
                    Nexus Holding Group • Rede Soberana de Parcerias
                  </span>
                </div>
              </div>

              {/* Page Title */}
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight font-headline text-white">
                Nossos Parceiros <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 drop-shadow-[0_0_20px_rgba(245,158,11,0.35)]">Homologados</span>
              </h1>
              <p className="text-base md:text-xl font-semibold text-amber-200 tracking-tight max-w-3xl mx-auto">
                Tecnologia soberana, ativos reais e execução C-Level em um só ecossistema.
              </p>
              <p className="text-sm md:text-base text-amber-50/85 leading-relaxed font-light max-w-3xl mx-auto">
                A Nexus Holding Group une Inteligência Artificial de ponta, capital humano, sustentabilidade auditável e liderança estratégica para transformar negócios, governos e mercados no Brasil e no mundo.
              </p>
            </div>
          </div>

          {/* Grid de Parceiros */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {parceiros.map((parceiro) => {
              const IconComponent = parceiro.icon;
              return (
                <div 
                  key={parceiro.id}
                  className="relative group rounded-2xl border border-white/10 bg-black/50 backdrop-blur-xl p-8 flex flex-col justify-between shadow-[0_0_35px_rgba(0,0,0,0.5)] hover:border-blue-500/40 hover:shadow-[0_0_50px_rgba(37,99,235,0.25)] transition-all duration-500 overflow-hidden"
                >
                  {/* Subtle gradient accent top */}
                  <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${parceiro.gradient} pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity`} />
                  
                  {/* Content Top */}
                  <div className="relative z-10 space-y-5">
                    <div className="flex items-start justify-between gap-3 md:min-h-[148px]">
                      <div className="flex items-start gap-3">
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-cyan-400 shadow-inner group-hover:scale-110 group-hover:text-cyan-300 transition-all shrink-0">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div>
                          <h2 className="text-xl md:text-2xl font-bold font-headline text-white group-hover:text-cyan-300 transition-colors leading-tight">
                            {parceiro.name}
                          </h2>
                          <p className="text-xs text-slate-400 font-medium mt-1">
                            {parceiro.tagline}
                          </p>
                        </div>
                      </div>
                      <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full border shrink-0 ${parceiro.badgeColor}`}>
                        {parceiro.badge}
                      </span>
                    </div>

                    {parceiro.logo && (
                      <div className={`relative w-full h-36 rounded-xl overflow-hidden border border-white/10 ${parceiro.logoBg ?? 'bg-[#0b1736]'} flex items-center justify-center p-2`}>
                        <Image
                          src={parceiro.logo}
                          alt={parceiro.name}
                          fill
                          className="object-contain p-2"
                        />
                      </div>
                    )}

                    {parceiro.highlightQuote && (
                      <h3
                        className={`text-base md:text-lg font-extrabold leading-snug tracking-tight border-l-2 pl-3 ${
                          parceiro.id === 'inside-training'
                            ? 'text-cyan-300 border-cyan-400'
                            : parceiro.id === 'brasil-carbono'
                              ? 'text-emerald-300 border-emerald-400'
                              : 'text-amber-300 border-amber-400'
                        }`}
                      >
                        {parceiro.highlightQuote}
                      </h3>
                    )}

                    <p className="text-sm text-slate-300 leading-relaxed md:min-h-[116px]">
                      {parceiro.lead}
                    </p>

                    {/* Features List */}
                    <div className="space-y-2 pt-2 border-t border-white/5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                        {parceiro.id === 'optimizar'
                          ? '🚀 Nossos Produtos (testados e validados):'
                          : parceiro.id === 'inside-training'
                            ? 'As nossas principais áreas de actuação:'
                            : 'Serviços & Soluções Ambientais:'}
                      </span>
                      {parceiro.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                      {parceiro.id === 'inside-training' && (
                        <div className="pt-3 mt-2 border-t border-white/5 space-y-2.5 text-xs text-slate-300 leading-relaxed">
                          <p>{parceiro.closingText}</p>
                          <p className="font-bold text-cyan-300">
                            INSIDE TRAINING — Transformação de Capital Humano.
                          </p>
                          <div className="pt-2 border-t border-white/5 space-y-1 text-[11px] text-slate-300">
                            <span className="font-bold uppercase tracking-wider text-slate-400 block mb-1">
                              Contactos Oficiais
                            </span>
                            <p>📧 E-mail: <a href={`mailto:${parceiro.contacts?.email}`} className="text-cyan-300 hover:underline">{parceiro.contacts?.email}</a></p>
                            <p>🌐 LinkedIn: <a href={parceiro.contacts?.linkedin} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline break-all">{parceiro.contacts?.linkedin}</a></p>
                            <p>📍 Localização: {parceiro.contacts?.location}</p>
                          </div>
                        </div>
                      )}
                      {parceiro.id === 'brasil-carbono' && (
                        <div className="pt-3 mt-2 border-t border-white/5 space-y-2.5 text-xs text-slate-300 leading-relaxed">
                          <p>{parceiro.closingText}</p>
                          <p className="font-bold text-emerald-300">
                            ESG NA PRÁTICA — Transforme sustentabilidade em vantagem real.
                          </p>
                          <div className="pt-2 border-t border-white/5 space-y-1 text-[11px] text-slate-300">
                            <span className="font-bold uppercase tracking-wider text-slate-400 block mb-1">
                              Canais Oficiais
                            </span>
                            <p>📧 E-mail: <a href={`mailto:${parceiro.contacts?.email}`} className="text-emerald-300 hover:underline">{parceiro.contacts?.email}</a></p>
                            <p>📱 WhatsApp: {parceiro.contacts?.whatsapp}</p>
                            <p>🌐 Plataforma: <a href={parceiro.contacts?.platform} target="_blank" rel="noopener noreferrer" className="text-emerald-300 hover:underline break-all">{parceiro.contacts?.platform}</a></p>
                          </div>
                        </div>
                      )}
                      {parceiro.id === 'optimizar' && (
                        <>
                          <p className="text-xs text-amber-300/90 font-medium pt-1">
                            Personalizados, dentro da SUA realidade!
                          </p>
                          <div className="pt-3 mt-2 border-t border-white/5 space-y-1.5">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                              📚 {parceiro.methodologyTitle}
                            </span>
                            <ul className="space-y-1 text-xs text-slate-300 pl-1">
                              {parceiro.methodologySteps?.map((step, idx) => (
                                <li key={idx} className="flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ul>
                            <p className="text-xs font-bold text-amber-300 pt-2">
                              {parceiro.motto}
                            </p>
                          </div>
                          <div className="pt-3 mt-2 border-t border-white/5 space-y-2 text-xs text-slate-300 leading-relaxed">
                            <p>{parceiro.founderBio}</p>
                            <div className="pt-2 border-t border-white/5 space-y-1">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                                Como trabalhamos (Princípios):
                              </span>
                              {parceiro.principles?.map((item, idx) => (
                                <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-300">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                            <div className="pt-2 border-t border-white/5 space-y-1">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                                Seis frentes para transformar a operação:
                              </span>
                              {parceiro.serviceFronts?.map((front, idx) => (
                                <p key={idx} className="text-[11px] text-slate-300 leading-snug">
                                  {front}
                                </p>
                              ))}
                            </div>
                            <div className="pt-2 border-t border-white/5 space-y-1 text-[11px] text-slate-300">
                              <span className="font-bold uppercase tracking-wider text-slate-400 block mb-1">
                                Canais Oficiais
                              </span>
                              <p>📧 E-mail: <a href={`mailto:${parceiro.contacts?.email}`} className="text-amber-300 hover:underline">{parceiro.contacts?.email}</a></p>
                              <p>📱 Celular: {parceiro.contacts?.phone}</p>
                              <p>🌐 Portfólio: <a href={parceiro.contacts?.portfolio} target="_blank" rel="noopener noreferrer" className="text-amber-300 hover:underline break-all">{parceiro.contacts?.portfolio}</a></p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Action Button Bottom */}
                  <div className="relative z-10 mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                      <span>Homologação Nexus</span>
                    </div>
                    <a
                      href={parceiro.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-cyan-500/50 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 hover:text-white text-xs font-bold tracking-wide uppercase shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all duration-300 group-hover:border-cyan-400"
                    >
                      <span>{parceiro.buttonText}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Banner - Critérios de Homologação & Governança */}
          <div className="mt-16 rounded-2xl border border-white/10 bg-gradient-to-r from-blue-950/30 via-black/60 to-slate-900/30 p-8 md:p-14 text-center backdrop-blur-xl relative overflow-hidden">
            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              
              {/* Nome da Nexus como no topo do site */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 leading-none font-headline uppercase relative z-10">
                <span className="font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-300 via-blue-500 to-blue-700 drop-shadow-[0_0_30px_rgba(37,99,235,0.6)] text-4xl sm:text-6xl tracking-[0.15em] leading-none">
                  Nexus
                </span>
                <span className="font-light text-white tracking-[0.15em] text-2xl sm:text-4xl whitespace-nowrap drop-shadow-[0_0_20px_rgba(255,255,255,0.25)] leading-none">
                  Holding Group
                </span>
              </div>

              {/* Abaixo: Critérios de Homologação */}
              <div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold uppercase tracking-[0.15em] text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-200 to-indigo-300 font-headline drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                  Critérios de Homologação
                </h3>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Protocolo Institucional de Governança</span>
              </div>

              <p className="text-sm md:text-base text-slate-300 leading-relaxed font-light">
                O ecossistema oficial da Nexus Holding Group é rigorosamente restrito a tecnologias, plataformas e marcas que atendem aos mais altos padrões de segurança da informação, conformidade legal, soberania de dados e impacto real comprovado.
              </p>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                Empresas, desenvolvedores e soluções corporativas que desejam submeter seus produtos à curadoria técnica e estratégica da Diretoria Executiva devem encaminhar solicitação formal através dos canais institucionais de atendimento do nosso portal.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
