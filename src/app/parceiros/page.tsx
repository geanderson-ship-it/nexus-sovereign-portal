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
      tagline: 'Formação Profissional, Consultoria & I.A. • Angola',
      badge: 'Aliança Internacional',
      badgeColor: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10',
      description: 'Aliança estratégica bilateral Brasil ⇄ Angola focada na transformação de pessoas e organizações através de educação corporativa, tecnologia e inteligência artificial.',
      lead: 'Liderada em Angola por Edvânio Vunge, a Inside Training impulsiona empresas e instituições de ensino com formação prática orientada a resultados e desenvolvimento organizacional.',
      features: [
        'Formação prática em liderança, vendas, atendimento e recursos humanos',
        'Inteligência artificial aplicada ao trabalho, produtividade e educação',
        'Consultoria empresarial e desenvolvimento organizacional de alto impacto',
        'Aliança bilateral Brasil ⇄ Angola conectada ao ecossistema soberano Nexus'
      ],
      url: 'https://insidetraining.lovable.app/',
      buttonText: 'Acessar Inside Training Oficial',
      icon: GraduationCap,
      logo: '/inside-training-logo.jpg',
      gradient: 'from-cyan-600/20 via-blue-500/10 to-transparent'
    },
    {
      id: 'brasil-carbono',
      name: 'Brasil Carbono Florestal',
      tagline: 'Soluções Baseadas na Natureza & CPR Verde',
      badge: 'Ativos Ambientais',
      badgeColor: 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10',
      description: 'Originação e governança de créditos de carbono florestal e títulos verdes soberanos integrados ao ecossistema de tokenização e transparência.',
      lead: 'Liderada pelo CEO Maicon Cenci, a Brasil Carbono é referência nacional na conservação de biomas e estruturação de cédulas de produto rural (CPR Verde).',
      features: [
        'Estruturação de CPRs Verdes com lastro florestal auditável',
        'International Advisory Board com conexão global (The Earthshot Prize / UK)',
        'Mapeamento geoespacial e curadoria de ativos de biodiversidade',
        'Governança fiduciária para fundos de investimento e agro sustentável'
      ],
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
      tagline: 'CRM Comercial, Funil de Vendas & Controles Financeiros',
      badge: 'Eficiência Empresarial',
      badgeColor: 'border-amber-500/40 text-amber-400 bg-amber-500/10',
      description: 'Operações complexas viram caixa, eficiência e previsibilidade através de uma esteira integrada de gestão comercial e financeira.',
      lead: 'Liderada pelo CEO Carlos Reimer, a OPTIMIZAR oferece plataforma executiva completa com dashboard analítico, gestão de funil de vendas, contratos e controle financeiro de alta precisão.',
      features: [
        'Dashboard executivo em tempo real com indicadores-chave de DRE',
        'CRM completo: gestão qualificada de leads, clientes e contatos',
        'Funil de vendas visual e automação de atividades/tarefas da equipe',
        'Módulo financeiro integrado: contratos, faturamento e contas a receber'
      ],
      url: 'https://sa-y537p33zormhm4jtlzt62pennm.goskip.app/2kn4oal46uutlin74l6chopkua/#inicio',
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
          <div className="flex items-center justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
              <Handshake className="w-4 h-4 text-cyan-400" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-300">
                Nexus Holding Group • Rede Soberana de Parcerias
              </span>
            </div>
          </div>

          {/* Page Title */}
          <div className="text-center max-w-4xl mx-auto space-y-4 mb-16">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight font-headline text-white">
              Nossos Parceiros <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300">Homologados</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed font-light max-w-3xl mx-auto">
              A Nexus Holding Group conecta inteligência artificial soberana às mais avançadas tecnologias, infraestruturas de dados e projetos de impacto no mercado. Apresentamos com orgulho as soluções e marcas que integram o nosso ecossistema oficial.
            </p>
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

                    <p className="text-sm text-slate-300 leading-relaxed md:min-h-[96px]">
                      {parceiro.lead}
                    </p>

                    {/* Features List */}
                    <div className="space-y-2 pt-2 border-t border-white/5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                        Diferenciais & Capacidades:
                      </span>
                      {parceiro.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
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
